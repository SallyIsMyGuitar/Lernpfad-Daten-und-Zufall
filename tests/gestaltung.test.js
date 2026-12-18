// Gestaltung: eingebettete Schrift ohne Fremdanfragen (KDG), aktive Ansicht im Header
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

test('Schrift Lexend ist eingebettet und wird ohne externe Anfragen geladen',async()=>{
  const ctx=await browser.newContext();const fremd=[];
  ctx.on('request',r=>{const u=r.url();if(!u.startsWith('file:')&&!u.startsWith('data:'))fremd.push(u);});
  const {page}=await open(browser,{query:'?wpfg=23',context:ctx});
  const r=await page.evaluate(async()=>{await document.fonts.ready;await document.fonts.load('600 16px Lexend');
    return {normal:document.fonts.check('16px Lexend'),fett:document.fonts.check('600 16px Lexend'),body:getComputedStyle(document.body).fontFamily};});
  assert.ok(r.normal&&r.fett,'Lexend 400 und 600 geladen');
  assert.match(r.body,/^"?Lexend/);
  assert.deepEqual(fremd,[],'keine Anfragen an fremde Server');
  assert.deepEqual(page.errors,[]);
  await ctx.close();
});

test('Header markiert die aktive Ansicht',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23'});
  const aktiv=()=>page.evaluate(()=>[...document.querySelectorAll('header.top button[aria-current="page"]')].map(b=>b.id));
  await page.waitForFunction(()=>document.querySelector('#bHome[aria-current]'));
  assert.deepEqual(await aktiv(),['bHome']);
  await page.click('#bMerk');await page.waitForFunction(()=>document.querySelector('#bMerk[aria-current]'));
  assert.deepEqual(await aktiv(),['bMerk']);
  await page.click('#bExtra');await page.waitForFunction(()=>document.querySelector('#bExtra[aria-current]'));
  assert.deepEqual(await aktiv(),['bExtra']);
  await page.evaluate(()=>station(1));await page.waitForFunction(()=>!document.querySelector('header.top [aria-current]'));
  assert.deepEqual(await aktiv(),[]);
  await ctx.close();
});

test('Bewegung: falsche Wahl wackelt nur ohne „Bewegung reduzieren“',async()=>{
  for(const rm of ['no-preference','reduce']){
    const ctx=await browser.newContext({reducedMotion:rm});
    const {page}=await open(browser,{query:'?wpfg=23',seed:7,context:ctx});
    await page.evaluate(()=>station(1));
    const b=page.locator('.step:last-of-type button.opt',{hasText:/^Nein$/}).first();
    await b.click();
    const anim=await b.evaluate(e=>e.getAnimations().map(a=>a.effect.getKeyframes().some(k=>k.transform&&k.transform!=='none')).filter(Boolean));
    if(rm==='reduce')assert.deepEqual(anim,[],'keine Verschiebung bei reduzierter Bewegung');
    else assert.deepEqual(anim,[true],'Wackeln bei normaler Bewegung');
    assert.ok(await page.locator('.fb.bad').first().isVisible(),'Rückmeldung bleibt sichtbar');
    assert.deepEqual(page.errors,[]);
    await ctx.close();
  }
});
