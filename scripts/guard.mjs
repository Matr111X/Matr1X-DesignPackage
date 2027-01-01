// Optional supplement to visual-qa snapshots. Supply a trusted Playwright page
// and an application-specific, unique ready locator. No launch or network setup.
export function collectDiagnostics(page) {
  const result = { consoleErrors: [], pageErrors: [], failedRequests: [], httpErrors: [] };
  const handlers = {
    console: message => { if (message.type() === 'error') result.consoleErrors.push(message.text()); },
    pageerror: error => result.pageErrors.push(error.message),
    requestfailed: request => result.failedRequests.push(request.url()),
    response: response => { if (response.status() >= 400) result.httpErrors.push([response.status(), response.url()]); },
  };
  for (const [event, handler] of Object.entries(handlers)) page.on(event, handler);
  return { result, stop() { for (const [event, handler] of Object.entries(handlers)) page.off(event, handler); } };
}

export async function requireReady(page, url, ready, { timeout = 3000 } = {}) {
  const wanted = new URL(url);
  const verifyRoute = () => {
    if (page.url() !== wanted.href) throw new Error('Unexpected route after navigation');
  };
  const response = await page.goto(wanted.href, { waitUntil: 'domcontentloaded', timeout });
  if (!response || !response.ok()) throw new Error(`Page HTTP status: ${response?.status() ?? 'missing'}`);
  verifyRoute();
  try { await ready.waitFor({ state: 'visible', timeout }); }
  catch (cause) { throw new Error('Expected application view was not ready', { cause }); }
  verifyRoute();
}

export function axeDisposition({ violations, incomplete }) {
  return violations.length ? 'fail' : incomplete.length ? 'needs-review' : 'no-automated-findings';
}
