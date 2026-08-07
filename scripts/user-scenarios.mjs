#!/usr/bin/env node
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=join(fileURLToPath(new URL('.',import.meta.url)),'..');
const mime={'.html':'text/html','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server=createServer((req,res)=>{try{const path=join(root,(req.url||'/').split('?')[0].replace(/^\//,'')||'index.html');const body=readFileSync(path);res.writeHead(200,{'content-type':mime[extname(path)]||'application/octet-stream'});res.end(body)}catch{res.writeHead(404);res.end('not found')}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));

const checks=[];
async function check(name,fn){try{await fn();checks.push([name,true]);console.log(`✓ ${name}`)}catch(e){checks.push([name,false]);console.error(`✗ ${name}: ${e.message}`)}}
await page.goto(url,{waitUntil:'networkidle'});
await check('boots without runtime errors',async()=>{await page.waitForFunction(()=>window.AstranovWorld);if(errors.length)throw new Error(errors.join('; '))});
await check('renders the interactive canvas',async()=>{const box=await page.locator('#world').boundingBox();if(!box||box.width<1000||box.height<700)throw new Error('canvas does not fill viewport')});
await check('exposes accessible world controls',async()=>{const names=await page.locator('#controls button').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('aria-label')));if(names.length!==4||names.some(n=>!n))throw new Error('missing accessible controls')});
await check('opens and closes circular content',async()=>{await page.getByRole('button',{name:'Explore the world'}).click();await page.locator('#panel.open').waitFor();await page.keyboard.press('Escape');if(await page.locator('#panel').evaluate(e=>e.classList.contains('open')))throw new Error('panel remained open')});
await check('dragging changes globe rotation',async()=>{const before=await page.evaluate(()=>AstranovWorld.state.targetY);await page.mouse.move(900,450);await page.mouse.down();await page.mouse.move(1020,490,{steps:5});await page.mouse.up();const after=await page.evaluate(()=>AstranovWorld.state.targetY);if(after===before)throw new Error('rotation unchanged')});
await check('mobile layout stays within viewport',async()=>{await page.setViewportSize({width:390,height:844});const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(overflow)throw new Error('horizontal overflow')});

await browser.close();server.close();
if(checks.some(([,ok])=>!ok))process.exit(1);
console.log(`\n${checks.length}/${checks.length} scenarios passed`);
