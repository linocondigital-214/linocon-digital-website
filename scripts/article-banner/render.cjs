// node render.cjs page.html out.png  (needs playwright; run from any dir)
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForTimeout(700);
const fit=await p.evaluate(()=>window.__fit);console.log('headline size',fit);
await p.screenshot({path:process.argv[3]});await b.close();})();
