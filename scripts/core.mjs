export function parseArgs(argv) {
  const options = {url: null, routes: ['/'], widths: [320,390,768,1024,1440], height: 900, out: 'ui-qa-results', allowRemote: false};
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key === '--allow-remote') {options.allowRemote = true; continue;}
    if (!['--url','--routes','--widths','--height','--out'].includes(key)) throw new Error('Unknown argument: '+key);
    const value = argv[++i];
    if (!value || value.startsWith('--')) throw new Error('Missing value: '+key);
    if (key === '--url') options.url = value;
    if (key === '--routes') options.routes = value.split(',').map(x=>x.trim());
    if (key === '--widths') options.widths = [...new Set(value.split(',').map(Number))];
    if (key === '--height') options.height = Number(value);
    if (key === '--out') options.out = value;
  }
  if (!options.url) throw new Error('--url is required');
  const base = new URL(options.url);
  if (!['http:','https:'].includes(base.protocol) || base.username || base.password) throw new Error('Use HTTP(S), without embedded credentials');
  if (!options.allowRemote && !['localhost','127.0.0.1','[::1]'].includes(base.hostname)) throw new Error('Remote URLs require --allow-remote and authorization');
  if (!Number.isInteger(options.height) || options.height < 200 || options.height > 3000 || options.widths.some(w=>!Number.isInteger(w)||w<200||w>4000) || options.widths.length>20) throw new Error('Invalid viewport dimensions');
  if (options.routes.length > 30 || options.routes.some(r=> !r.startsWith('/') || r.startsWith('//') || new URL(r,base).origin!==base.origin)) throw new Error('Routes must be same-origin absolute paths');
  options.url = base.origin;
  return options;
}
export function summarize(cases) {
  return {total: cases.length, failed: cases.filter(c=>c.errors.length || c.pageErrors.length || c.overflowPx>2 || c.violations.length).length,
    needsManualReview: cases.filter(c=>c.incomplete?.length).length};
}
