import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {mkdtemp,readdir,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const normal='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Fixture</title></head><body><main><h1>Audit fixture</h1><p>Ready to test.</p><button type="button">Continue</button></main></body></html>';
const bad='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Bad fixture</title></head><body><main><h1>Bad fixture</h1><div style="width:1200px">Oversized</div><button></button></main></body></html>';
const server=createServer((req,res)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(req.url==='/bad'?bad:normal);});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
const origin='http://127.0.0.1:'+server.address().port;
const workspace=await mkdtemp(path.join(tmpdir(),'hermes-ui-qa-smoke-'));
const script=fileURLToPath(new URL('./audit.mjs',import.meta.url));
async function run(route,expected){
 const out=path.join(workspace,expected===0?'positive':'negative');
 const args=[script,'--url',origin,'--routes',route,'--widths','390','--out',out];
 const exit=await new Promise((resolve,reject)=>{const child=spawn(process.execPath,args,{stdio:'inherit'});child.once('error',reject);child.once('exit',resolve);});
 assert.equal(exit,expected,'Unexpected audit result: '+route);
 const folders=await readdir(out);
 const report=JSON.parse(await readFile(path.join(out,folders[0],'report.json'),'utf8'));
 assert.equal(report.cases.length,1);
 assert.ok(report.cases[0].screenshot);
 if(expected===1){assert.ok(report.cases[0].overflowPx>2);assert.ok(report.cases[0].violations.some(v=>v.id==='button-name'));}
}
try{await run('/',0);await run('/bad',1);console.log('Browser smoke tests passed; evidence:',workspace);}
finally{server.close();}
