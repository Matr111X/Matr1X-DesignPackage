import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtemp, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { axeDisposition, collectDiagnostics, requireReady } from './guard.mjs';

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const shell = body => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ops fixture</title><style>
  body{margin:0;font:16px system-ui} main{max-width:72rem;margin:auto;padding:1rem} ul{display:grid;gap:.5rem;grid-template-columns:1fr;padding:0;list-style:none} li{background:#eee;padding:.5rem;overflow-wrap:anywhere} :focus-visible{outline:2px solid #17498a;outline-offset:2px} @media(min-width:640px){ul{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style><main>${body}</main></html>`;
const dashboard = `<section data-ready><h1>Service status</h1><fieldset><legend>Status</legend><label><input type="radio" name="status" value="all" checked> All</label> <label><input type="radio" name="status" value="normal"> Normal</label> <label><input type="radio" name="status" value="offline"> Offline</label></fieldset><p role="status">2 results</p><ul><li data-state="normal">Gateway</li><li data-state="offline">Reports</li></ul></section><script>
document.querySelector('fieldset').addEventListener('change',event=>{let count=0; for(const li of document.querySelectorAll('li')){li.hidden=event.target.value!=='all'&&li.dataset.state!==event.target.value; count+=!li.hidden}document.querySelector('[role=status]').textContent=count===1?'1 result':count+' results';});
</script>`;
const server = createServer((req, res) => {
  res.setHeader('content-type', 'text/html; charset=utf-8');
  const send = body => res.end(shell(body));
  switch (req.url) {
    case '/': return send(dashboard);
    case '/delayed': return send(`<p>Loading</p><script>setTimeout(()=>{document.querySelector('p').outerHTML='<h1 data-ready>Ready</h1>'},250);</script>`);
    case '/late-redirect': return send(`<p>Loading</p><script>setTimeout(()=>location.assign('/'),250);</script>`);
    case '/view?tab=healthy': return send('<h1 data-ready>Healthy services</h1>');
    case '/view?tab=all': return send('<h1 data-ready>All services</h1>');
    case '/view?tab=alerts': res.writeHead(302, {location:'/view?tab=all'}); return res.end();
    case '/hash-view': return send(`<p>Loading</p><script>setTimeout(()=>{location.hash='all';document.querySelector('p').outerHTML='<h1 data-ready>All services</h1>'},250);</script>`);
    case '/error': return send('<h1>Sorry, try again</h1>');
    case '/redirect': res.writeHead(302, {location:'/error'}); return res.end();
    case '/assets': return send(`<h1 data-ready>Assets</h1><script>console.error('fixture console');throw new Error('fixture exception');</script><img src="/missing" alt="Fixture">`);
    case '/offline': return send(`<h1 data-ready>Offline resource</h1><img src="/abort-me" alt="Fixture">`);
    case '/untitled-button': return send('<h1 data-ready>Accessibility negative test</h1><button></button>');
    default: res.statusCode=404; return send('<h1>Missing</h1>');
  }
});
let browser, base, evidence;
before(async () => {
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  base = `http://127.0.0.1:${server.address().port}`;
  evidence = await mkdtemp(join(tmpdir(), 'matr1x-design-qa-'));
  browser = await chromium.launch();
  console.log('Fixture evidence:', evidence);
});
after(async () => {
  try { await browser?.close(); }
  finally { if (server.listening) await new Promise(resolve => server.close(resolve)); }
});
async function onPage(fn, width=390) {
  const page=await browser.newPage({viewport:{width,height:850}});
  try { return await fn(page); } finally { await page.close(); }
}
const ready = page => page.locator('[data-ready]');
const visit = (page, path='/', options) => requireReady(page, base+path, ready(page), options);

for (const width of [320,390,639,640,641,768,1024,1440]) test(`layout, filter and screenshot at ${width}px`, () => onPage(async page => {
  await visit(page);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),0);
  const columns = await page.locator('ul').evaluate(element => getComputedStyle(element).gridTemplateColumns.split(' ').length);
  assert.equal(columns,width<640?1:2);
  await page.keyboard.press('Tab');
  assert.ok(await page.getByRole('radio',{name:'All'}).evaluate(element => element.matches(':focus-visible')));
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  assert.ok(await page.getByRole('radio',{name:'Offline'}).isChecked());
  assert.equal(await page.getByRole('status').textContent(),'1 result');
  assert.deepEqual(await page.locator('li:visible').allTextContents(),['Reports']);
  await page.screenshot({path:join(evidence,`${width}.png`)});
  assert.ok((await stat(join(evidence,`${width}.png`))).size>0);
},width));

test('waits for delayed application readiness', () => onPage(async page => { await visit(page,'/delayed'); assert.equal(await ready(page).textContent(),'Ready'); }));
test('rejects HTTP 200 error shell with no ready marker', () => onPage(async page => { await assert.rejects(visit(page,'/error',{timeout:400}),/not ready/); }));
test('rejects unexpected same-origin redirect', () => onPage(async page => { await assert.rejects(visit(page,'/redirect'),/Unexpected route/); }));
test('rejects a redirect during readiness even if the destination has a ready marker', () => onPage(async page => {
  await assert.rejects(visit(page,'/late-redirect'),/Unexpected route/);
}));
test('rejects a redirect to a different query on the same path', () => onPage(async page => {
  await assert.rejects(visit(page,'/view?tab=alerts'),/Unexpected route/);
}));
test('rejects a hash transition that changes the requested view during readiness', () => onPage(async page => {
  await assert.rejects(visit(page,'/hash-view#alerts'),/Unexpected route/);
}));
test('accepts a ready view on the exact requested query and hash', () => onPage(async page => {
  await visit(page,'/view?tab=healthy#details');
  assert.equal(await ready(page).textContent(),'Healthy services');
}));
test('captures uncaught, console, and HTTP asset errors', () => onPage(async page => {
  const monitor=collectDiagnostics(page);
  await visit(page,'/assets'); await page.waitForLoadState('load');
  const {consoleErrors,pageErrors,httpErrors}=monitor.result;
  assert.ok(consoleErrors.includes('fixture console'));
  assert.ok(pageErrors.includes('fixture exception'));
  assert.deepEqual(httpErrors,[[404,base+'/missing']]);
  monitor.stop();
}));
test('captures failed browser requests separately from HTTP status', () => onPage(async page => {
  await page.route('**/abort-me', route => route.abort());
  const monitor=collectDiagnostics(page);
  await visit(page,'/offline'); await page.waitForLoadState('load');
  assert.deepEqual(monitor.result.failedRequests,[base+'/abort-me']);
  assert.deepEqual(monitor.result.httpErrors,[]);
  monitor.stop();
}));
test('axe detects the inaccessible negative fixture', () => onPage(async page => {
  await visit(page,'/untitled-button'); await page.addScriptTag({path:axe});
  const results=await page.evaluate(() => window.axe.run());
  assert.ok(results.violations.some(rule=>rule.id==='button-name'));
  assert.equal(axeDisposition(results),'fail');
}));
test('clean automated snapshot is scoped, and an axe incomplete result requires manual review', () => onPage(async page => {
  await visit(page); await page.addScriptTag({path:axe});
  const results=await page.evaluate(() => window.axe.run());
  assert.equal(axeDisposition(results),'no-automated-findings');
  // Engine-result-shaped deterministic fixture for decision logic only.
  assert.equal(axeDisposition({violations:[],incomplete:[{id:'color-contrast'}]}),'needs-review');
}));
