import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Lab diagnostic, not Lighthouse TBT: sum(max(long task duration - 50ms, 0))
// over a fixed 6.5-second post-navigation window. Keep foreground apps quiet.
const root = fileURLToPath(new URL('../', import.meta.url));
const runs = Number(process.argv[2] || 3);
if (!Number.isInteger(runs) || runs < 1 || runs > 10) throw new Error('Use 1–10 runs.');
const port = 4192;
const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',String(port),'--strictPort'], { cwd: root, windowsHide: true, stdio: 'pipe' });
let browser;
try {
  let ready = false;
  for (let i=0;i<80;i++) { try { ready = (await fetch(origin)).ok; } catch { /* Wait for preview startup. */ } if (ready) break; await new Promise(r=>setTimeout(r,100)); }
  if (!ready) throw new Error('Preview did not start. Build first and free port 4192.');
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const results = [];
  for (let run=1;run<=runs;run++) for (const route of ['/','/artificial-intelligence','/solutions']) {
    const context = await browser.newContext({ viewport: {width:390,height:844}, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    await page.addInitScript(()=>{
      window.qa={lcp:0,blocking:0,cls:0};
      new PerformanceObserver(list=>{for(const e of list.getEntries())window.qa.lcp=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(list=>{for(const e of list.getEntries())window.qa.blocking+=Math.max(0,e.duration-50);}).observe({type:'longtask',buffered:true});
      new PerformanceObserver(list=>{for(const e of list.getEntries())if(!e.hadRecentInput)window.qa.cls+=e.value;}).observe({type:'layout-shift',buffered:true});
    });
    await page.goto(origin+route);
    await page.waitForTimeout(6500);
    const sample = await page.evaluate(()=>({ ...window.qa,
      fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
      jsBytes:performance.getEntriesByType('resource').filter(e=>/\.js($|\?)/.test(e.name)).reduce((n,e)=>n+e.decodedBodySize,0),
      fontBytes:performance.getEntriesByType('resource').filter(e=>/woff/.test(e.name)).reduce((n,e)=>n+e.decodedBodySize,0),
      canvases:document.querySelectorAll('canvas').length,
      height:document.documentElement.scrollHeight,
    }));
    results.push({run,route,...sample});
    console.log(JSON.stringify(results.at(-1)));
    await context.close();
  }
  fs.mkdirSync(new URL('../test-results/',import.meta.url),{recursive:true});
  fs.writeFileSync(new URL('../test-results/performance.json',import.meta.url),JSON.stringify({date:new Date().toISOString(),browser:browser.version(),cpuSlowdown:4,viewport:'390x844',network:'local preview, no network throttling',results},null,2));
} finally { await browser?.close(); server.kill(); }
