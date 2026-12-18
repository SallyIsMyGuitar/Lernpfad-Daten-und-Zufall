// Fortschrittsspeicherung, Eingabesicherheit, Lehrkraftansicht und Kontrollcodes
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open,URL_BASE}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

// Klickt im ersten Schritt von Station 1 die vier richtigen Antworten
async function step1(page){
  for(const txt of ['Ja','Nein','Ja','Nein']){await page.locator('.step:last-of-type button.opt:not([disabled])',{hasText:new RegExp('^'+txt+'$')}).first().click();await page.waitForTimeout(300);}
}
const stored=page=>page.evaluate(()=>JSON.parse(localStorage.getItem(KEY)||'{}'));

test('F02: zweiter Tab mit altem Stand überschreibt keinen Fortschritt',async()=>{
  const ctx=await browser.newContext();
  const {page:A}=await open(browser,{query:'',context:ctx});
  await A.evaluate(()=>update(s=>{s.wpfg='23';}));
  const {page:B}=await open(browser,{query:'',context:ctx});
  await A.evaluate(()=>station(1));await step1(A);
  assert.equal((await stored(A)).prog[1],1);
  await B.evaluate(()=>{update(s=>{s.wpfg='1';});}); // Tab B ändert die WPFG
  await A.reload();
  const st=await stored(A);
  assert.equal(st.prog[1],1,'Fortschritt aus Tab A bleibt erhalten');
  assert.equal(st.wpfg,'1','Änderung aus Tab B bleibt erhalten');
  await ctx.close();
});

test('F02: Änderungen aus einem anderen Tab erscheinen auf der Übersicht',async()=>{
  const ctx=await browser.newContext();
  const {page:A}=await open(browser,{query:'?wpfg=23',context:ctx});
  const {page:B}=await open(browser,{query:'?wpfg=23',context:ctx});
  await B.evaluate(()=>update(s=>{s[1]={score:3,date:'1.1.2027',code:'1234',niv:''};}));
  await A.waitForFunction(()=>document.querySelector('.stn.ok'));
  assert.equal(await A.locator('.stn').nth(1).isDisabled(),false,'Station 2 ist im anderen Tab freigeschaltet');
  // Zurücksetzen in Tab B lädt Tab A neu
  await B.evaluate(()=>{resetAll();home();});
  await A.waitForFunction(()=>!document.querySelector('.stn.ok'));
  // Speicher über Tab B lesen: Tab A lädt gerade neu, ein evaluate dort kann ins Leere laufen
  assert.deepEqual(await stored(B),{});
  await ctx.close();
});

test('F02: Speicherfehler werden sichtbar gemeldet, der Fortschritt bleibt im Tab',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23'});
  await page.evaluate(()=>{Storage.prototype.setItem=function(){throw new Error('QuotaExceededError');};update(s=>{s.prog={1:2};});});
  assert.equal(await page.locator('#storeErr').isVisible(),true);
  assert.equal(await page.evaluate(()=>state.prog[1]),2);
  await ctx.close();
});

test('F02: vorhandene Lernstände (alter Speicherstand) werden weiter gelesen',async()=>{
  const ctx=await browser.newContext();
  const {page}=await open(browser,{query:'',context:ctx});
  await page.evaluate(()=>localStorage.setItem(KEY,JSON.stringify({wpfg:'23',1:{score:3,date:'17.12.2026',code:'4711',niv:'4× leicht'},prog:{2:3},niv:{2:{leicht:1,standard:0,plus:0}}})));
  await page.reload();
  assert.equal(await page.locator('.stn.ok').count(),1);
  await page.evaluate(()=>station(1));
  await page.evaluate(()=>home());
  assert.equal((await stored(page))[1].code,'4711','Check-in-Karte bleibt erhalten');
  await ctx.close();
});

test('F04: Benutzereingaben werden nicht als HTML interpretiert',async()=>{
  const {ctx,page}=await open(browser);
  const r=await page.evaluate(()=>{app.innerHTML='';const body=h('div');app.append(body);ownData(body,()=>{});
    body.querySelector('input.num').value='<img src=x onerror="window.__x=1"><b>fett</b>';
    const ins=body.querySelectorAll('table.t input');ins[0].value='3';ins[1].value='9';
    [...body.querySelectorAll('button')].find(b=>/berechnen/.test(b.textContent)).click();
    return {b:!!body.querySelector('.legend b'),img:!!body.querySelector('.legend img'),text:body.querySelector('.legend').textContent};});
  assert.equal(r.b,false);assert.equal(r.img,false);assert.match(r.text,/<b>fett<\/b>/);
  assert.equal(await page.evaluate(()=>esc('<a href="x">&\'')),'&lt;a href=&quot;x&quot;&gt;&amp;&#39;');
  await ctx.close();
});

test('F11: Lehrkraftansicht nur mit lehrer=1',async()=>{
  for(const [q,exp] of [['?wpfg=23&lehrer=0',false],['?wpfg=23&lehrer',false],['?wpfg=23&lehrer=ja',false],['?wpfg=23&lehrer=1',true]]){
    const {ctx,page}=await open(browser,{query:q});
    assert.equal(await page.evaluate(()=>TEACHER),exp,q);
    assert.equal(await page.locator('.stn').nth(2).isDisabled(),!exp,q);
    assert.equal(await page.locator('#tBadge').count(),exp?1:0,q);
    await ctx.close();
  }
});

test('F11: Kontrollcodes berücksichtigen ab 2027 das Jahr, alte Codes bleiben gültig',async()=>{
  const {ctx,page}=await open(browser);
  const r=await page.evaluate(()=>({alt:codeFor(3,3,new Date(2026,4,5)),a27:codeFor(3,3,new Date(2027,4,5)),a28:codeFor(3,3,new Date(2028,4,5)),
    dez:codeFor(3,3,new Date(2026,11,17)),
    verschieden:(()=>{let gleich=0;for(let n=1;n<=8;n++)for(let sc=2;sc<=16;sc++)for(let m=0;m<12;m++)if(codeFor(n,sc,new Date(2027,m,10))===codeFor(n,sc,new Date(2028,m,10)))gleich++;return gleich;})()}));
  assert.equal(r.alt,'8904','Code vor 2027 unverändert (alte Formel)');
  assert.notEqual(r.a27,r.a28);
  assert.equal(r.verschieden,0,'kein Code wiederholt sich im Folgejahr am selben Tag');
  await ctx.close();
});
