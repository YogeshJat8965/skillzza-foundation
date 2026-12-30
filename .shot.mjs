import { chromium } from '@playwright/test';
const [sel, out, ...sizes] = process.argv.slice(2);
const b = await chromium.launch();
for (const sz of sizes) { const [w,h]=sz.split('x').map(Number);
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'no-preference' });
  await p.addInitScript(() => sessionStorage.setItem('skz-intro-seen','1'));
  await p.goto('http://localhost:5207/'); await p.waitForTimeout(1500);
  await p.$eval(sel, e=>e.scrollIntoView()); await p.waitForTimeout(4000);
  await p.evaluate((sel)=>document.querySelectorAll('header, [class*=fab], [class*=bar]').forEach(e=>{if(!e.closest(sel))e.style.visibility='hidden'}), sel);
  const el = await p.$(sel); console.log(w, Math.round((await el.boundingBox()).height));
  await el.screenshot({ path: out+'-'+w+'.jpg', quality: 72 });
  await p.close(); }
await b.close();
