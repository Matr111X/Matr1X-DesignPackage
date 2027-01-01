import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { parseArgs, summarize } from './core.mjs';
const usage = 'node audit.mjs --url http://localhost:3000 [--routes /,/settings] [--widths 320,390,768,1024,1440] [--height 900] [--out ui-qa-results] [--allow-remote]';
if (process.argv.includes('--help')) { console.log(usage); process.exit(0); }
let opts;
try { opts = parseArgs(process.argv.slice(2)); } catch(e) { console.error(e.message+'\n'+usage); process.exit(2); }
const require = createRequire(import.meta.url);
let browser;
const cases = [];
try {
  const { chromium } = await import('playwright');
  const axePath = require.resolve('axe-core/axe.min.js');
  const output = path.resolve(opts.out);
  await mkdir(output,{recursive:true});
  // Fresh directory per execution to avoid overwriting previous evidence.
  const runDir=await import('node:fs/promises').then(fs=>fs.mkdtemp(path.join(output,'run-')));
  browser = await chromium.launch({headless: true, ...(process.env.QA_CHROMIUM_EXECUTABLE ? {executablePath: process.env.QA_CHROMIUM_EXECUTABLE} : {})});
  for (const [index,route] of opts.routes.entries()) {
    for (const width of opts.widths) {
      const c={route,width,height:opts.height,errors:[],pageErrors:[],overflowPx:0,violations:[],incomplete:[],screenshot:null};
      let ctx;
      try {
        ctx=await browser.newContext({viewport:{width,height:opts.height},reducedMotion:'reduce'});
        const page=await ctx.newPage();
        page.on('pageerror', e=>c.pageErrors.push(e.message));
        // Do not navigate to another origin, even after an HTTP redirect.
        await ctx.route('**/*', async request=>{
          const req=request.request();
          if (req.isNavigationRequest() && req.frame()===page.mainFrame() && new URL(req.url()).origin!==opts.url) return request.abort();
          return request.continue();
        });
        const resp=await page.goto(new URL(route,opts.url).href,{waitUntil:'domcontentloaded',timeout:25000});
        if (!resp || resp.status()>=400) throw Error('HTTP '+(resp?.status()??'no response'));
        await page.evaluate(()=>Promise.race([document.fonts?.ready??Promise.resolve(),new Promise(r=>setTimeout(r,3000))]));
        await page.waitForTimeout(300);
        c.overflowPx=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-document.documentElement.clientWidth));
        const screenshot='route-'+index+'-'+width+'.png';
        await page.screenshot({path:path.join(runDir,screenshot),fullPage:true,animations:'disabled',timeout:15000});
        c.screenshot=screenshot;
        await page.addScriptTag({path:axePath});
        const results=await page.evaluate(async()=>await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
        const clean=r=>({id:r.id,impact:r.impact,description:r.description,helpUrl:r.helpUrl,nodes:r.nodes.map(n=>({target:n.target,failureSummary:n.failureSummary}))});
        c.violations=results.violations.map(clean);
        c.incomplete=results.incomplete.map(clean);
        c.axeVersion=results.testEngine.version;
      } catch(e) { c.errors.push(String(e.message??e)); }
      finally { if(ctx) await ctx.close(); }
      cases.push(c);
    }
  }
  const summary=summarize(cases);
  const report={scope:'Chromium static route snapshots; manual/functional checks still required',summary,cases};
  await writeFile(path.join(runDir,'report.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({runDir,...summary},null,2));
  process.exitCode=summary.failed?1:0;
} catch(e) { console.error('QA could not run:',e.message);process.exitCode=2; }
finally { if(browser) await browser.close(); }
