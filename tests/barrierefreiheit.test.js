// Barrierefreiheit und Fortschrittsanzeige
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

test('F13: alle Eingabefelder und Auswahllisten haben eine Beschriftung',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1',seed:3});
  const ohne=await page.evaluate(()=>{const out=[];
    const name=e=>e.getAttribute('aria-label')||(e.getAttribute('aria-labelledby')&&document.getElementById(e.getAttribute('aria-labelledby'))?.textContent)||(e.id&&document.querySelector(`label[for="${e.id}"]`)?.textContent)||e.closest('label')?.textContent||'';
    for(const n of Object.keys(STATIONS)){station(+n);app.querySelectorAll('section.step').forEach(x=>x.remove());
      STATIONS[n].steps.forEach(s=>{const body=h('div');app.append(body);s.render(body,()=>{});});
      app.querySelectorAll('input:not([type=hidden]),select').forEach(e=>{if(!name(e).trim())out.push(`Station ${n}: ${e.outerHTML.slice(0,80)}`);});}
    home();app.querySelectorAll('input,select').forEach(e=>{if(!name(e).trim())out.push('Übersicht: '+e.outerHTML.slice(0,80));});
    return out;});
  assert.deepEqual(ohne,[]);
  await ctx.close();
});

test('F13: Mengenbausteine und Niveau-Wahl melden ihren Zustand (aria-pressed)',async()=>{
  const {ctx,page}=await open(browser);
  await page.evaluate(()=>{app.innerHTML='';const b=h('div');app.append(b);inQ(b,{kind:'set',q:'Test',universe:[1,2,3],answer:[2]},()=>{});const c=h('div');app.append(c);practice(c,1,{leicht:s1leicht,standard:s1standard,plus:s1plus},4,()=>{});});
  const chip=page.locator('button.chip').nth(1);
  assert.equal(await chip.getAttribute('aria-pressed'),'false');await chip.click();assert.equal(await chip.getAttribute('aria-pressed'),'true');
  await page.locator('button.tab').nth(1).click();
  assert.deepEqual(await page.locator('button.tab').evaluateAll(b=>b.map(x=>x.getAttribute('aria-pressed'))),['false','true','false']);
  assert.equal(await page.evaluate(()=>document.activeElement.classList.contains('qt')),true,'Fokus springt zur neuen Aufgabe');
  await ctx.close();
});

test('F13: Glücksräder und Urnen haben Textbeschreibung und Muster für Rot, Grün, Gelb',async()=>{
  const {ctx,page}=await open(browser);
  const r=await page.evaluate(()=>{const d=document.createElement('div');d.innerHTML=wheelSvg([{c:'rot',deg:180},{c:'grün',deg:90},{c:'blau',deg:90}],{deg:true})+urnSvg([['rot',2],['grün',1]]);
    return {w:d.querySelector('svg').getAttribute('aria-label'),u:d.querySelectorAll('svg')[1].getAttribute('aria-label'),pat:d.querySelectorAll('[fill^="url(#pat-"]').length,defs:!!document.getElementById('pat-rot')};});
  assert.match(r.w,/rot 180°.*grün 90°.*blau 90°/);assert.match(r.u,/2 rote und 1 grüne Kugeln/);
  assert.ok(r.pat>=5);assert.ok(r.defs);
  await ctx.close();
});

test('F13: reduzierte Bewegung wird berücksichtigt',async()=>{
  const ctx=await browser.newContext({reducedMotion:'reduce'});
  const {page}=await open(browser,{context:ctx});
  assert.equal(await page.evaluate(()=>SMOOTH),'auto');
  await ctx.close();
});

test('F14: Übersicht zeigt Fortschritt, Exit-Ticket-Punkte, Niveaus und „Fortsetzen“',async()=>{
  const {ctx,page}=await open(browser);
  await page.evaluate(()=>{update(s=>{s[1]={score:3,date:'17.12.2026',code:'1234',niv:'2× leicht, 2× standard'};s.prog={2:4};s.niv={2:{leicht:1,standard:0,plus:0}};s.last=2;});home();});
  const t=await page.locator('#app').innerText();
  assert.match(t,/100 %/);assert.match(t,/Exit-Ticket 3 von 3/);assert.match(t,/2× leicht, 2× standard/);
  assert.match(t,/50 %/);assert.match(t,/fortsetzen bei Schritt 5 von 8/);assert.match(t,/gesperrt/);
  await page.click('.resume button');
  assert.equal(await page.locator('section.step.done').count(),4);
  // Abgeschlossene Station gezielt wiederholen
  await page.evaluate(()=>station(1));await page.click('text=Direkt zu „Üben“');
  assert.match(await page.locator('section.step:not(.done) h3').first().innerText(),/Üben/);
  assert.equal(await page.evaluate(()=>!!(state.niv&&state.niv[1])),false,'Übungszähler für die Wiederholung zurückgesetzt');
  await ctx.close();
});
