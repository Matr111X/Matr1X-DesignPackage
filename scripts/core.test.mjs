import assert from 'node:assert/strict';
import test from 'node:test';
import {parseArgs,summarize} from './core.mjs';
const local=['--url','http://localhost:3000'];
test('default dimensions and origin',()=>{const x=parseArgs(local);assert.deepEqual(x.widths,[320,390,768,1024,1440]);assert.equal(x.url,'http://localhost:3000')});
test('explicit routes and sizes',()=>{const x=parseArgs([...local,'--routes','/,/settings','--widths','390,768,390']);assert.deepEqual(x.routes,['/','/settings']);assert.deepEqual(x.widths,[390,768]);});
test('reject unknown/missing options',()=>{for(const a of [['--foo'],['--out'],['--widths','NaN'],['--height','0']])assert.throws(()=>parseArgs([...local,...a]));});
test('reject remote default and origin escapes',()=>{assert.throws(()=>parseArgs(['--url','https://example.com']));assert.throws(()=>parseArgs([...local,'--routes','//example.com']));assert.throws(()=>parseArgs([...local,'--routes','/\\example.com']));assert.equal(parseArgs(['--url','https://example.com','--allow-remote']).url,'https://example.com');});
test('summary counts failed checks without conflating incomplete',()=>{const good={errors:[],pageErrors:[],overflowPx:0,violations:[],incomplete:[]};assert.deepEqual(summarize([good,{...good,overflowPx:10},{...good,violations:[{}]},{...good,incomplete:[{}]}]),{total:4,failed:2,needsManualReview:1});});
