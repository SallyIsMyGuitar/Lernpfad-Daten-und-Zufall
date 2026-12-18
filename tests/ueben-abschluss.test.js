// Üben, Abschluss, Navigation und Bedienbarkeit (Testfälle 7 bis 10 des Projektauftrags)
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});
const wait=ms=>new Promise(r=>setTimeout(r,ms));

test('Fall 7: Zählregeln beim Üben – Tipp, Fehlversuch, Lösungsweg, Niveauwechsel, aktives Niveau',async()=>{
  const {ctx,page}=await open(browser,{seed:2});
  const r=await page.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));
    app.innerHTML='';const body=h('div');app.append(body);let nr=0;
    const gen=niv=>()=>({kind:'num',answer:5,question:`${niv} Aufgabe ${++nr}`,hints:['Tipp'],solution:'5'});
    const mcg=()=>({kind:'mc',question:`Auswahl ${++nr}`,options:['richtig','falsch'],correct:0,hints:['Tipp'],solution:'x'});
    practice(body,99,{leicht:gen('leicht'),standard:mcg,plus:gen('plus')},10,()=>{});
    const cnt=()=>+body.querySelector('.muted:last-child, div.muted').textContent.match(/✓ (\d+)/)?.[1];
    const zaehler=()=>+[...body.querySelectorAll('div.muted')].map(d=>d.textContent).find(t=>/gezählten/.test(t)).match(/✓ (\d+)/)[1];
    const frage=()=>body.querySelector('.q .qt').textContent;
    const eingabe=async v=>{body.querySelector('input.num').value=v;[...body.querySelectorAll('button')].find(b=>b.textContent==='Prüfen').click();await wait(20);};
    const naechste=async()=>{[...body.querySelectorAll('button')].find(b=>/Nächste Aufgabe/.test(b.textContent)).click();await wait(20);};
    const log=[];
    // 1) mit Tipp im ersten Versuch → zählt
    [...body.querySelectorAll('button')].find(b=>/Tipp/.test(b.textContent)).click();await eingabe('5');log.push(zaehler());await naechste();
    // 2) ein Fehlversuch, dann richtig → zählt
    await eingabe('4');await eingabe('5');log.push(zaehler());await naechste();
    // 3) zwei Fehlversuche, dann richtig → zählt nicht
    await eingabe('4');await eingabe('3');await eingabe('5');log.push(zaehler());await naechste();
    // 4) Lösungsweg angezeigt → zählt nicht
    await eingabe('4');await eingabe('3');[...body.querySelectorAll('button')].find(b=>b.textContent==='Lösungsweg anzeigen').click();log.push(zaehler());await naechste();
    // 5) aktives Niveau erneut antippen → Aufgabe bleibt; anderes Niveau → neue Aufgabe
    const f1=frage();body.querySelector('.tab.on').click();await wait(10);const f2=frage();
    [...body.querySelectorAll('.tab')].find(b=>/standard/.test(b.textContent)).click();await wait(10);const f3=frage();
    // 6) Auswahl: falsch im 1. Versuch → zählt nicht; richtig im 1. Versuch → zählt
    [...body.querySelectorAll('button.opt')].find(b=>b.textContent==='falsch').click();[...body.querySelectorAll('button.opt')].find(b=>b.textContent==='richtig').click();await wait(10);log.push(zaehler());await naechste();
    [...body.querySelectorAll('button.opt')].find(b=>b.textContent==='richtig').click();await wait(10);log.push(zaehler());
    return {log,f1,f2,f3,niv:state.niv[99]};});
  assert.deepEqual(r.log,[1,2,2,2,2,3]);
  assert.equal(r.f1,r.f2,'Tippen auf das aktive Niveau tauscht die Aufgabe nicht');
  assert.notEqual(r.f1,r.f3,'Niveauwechsel liefert eine neue Aufgabe');
  assert.deepEqual(r.niv,{leicht:2,standard:1,plus:0});
  await ctx.close();
});

test('Fall 7: Text und Abbildung passen zusammen (Glücksräder, Urnen)',async()=>{
  const {ctx,page}=await open(browser,{seed:2});
  const bad=await page.evaluate(()=>{const out=[];const lab=html=>{const d=document.createElement('div');d.innerHTML=html;return [...d.querySelectorAll('svg[role=img]')].map(s=>s.getAttribute('aria-label'));};
    for(let i=0;i<600;i++){
      const a=withSeed(i,s6leicht),[c]=a.question.match(/P\((\S+)\)/).slice(1),n=+a.question.match(/hat (\d+) gleich/)[1];
      const m=lab(a.prompt)[0].match(new RegExp(c+' (\\d+) Felde?r?'));if(!m||Math.abs(+m[1]/n-a.answer)>1e-12)out.push('s6leicht '+i);
      const b=withSeed(i,()=>s6standard(0)),cb=b.question.match(/P\((\S+)\)/)[1],mb=lab(b.prompt)[0].match(new RegExp(cb+' (\\d+)°'));if(!mb||Math.abs(+mb[1]/360-b.answer)>1e-12)out.push('s6standard '+i);
      const u=withSeed(i,()=>s5standard(0));if(u.prompt&&!lab(u.prompt)[0].includes(u.question.match(/liegen (.*?) Kugeln/)[1]))out.push('Urne '+i);}
    return out.slice(0,5);});
  assert.deepEqual(bad,[]);
  await ctx.close();
});

// Abschluss-Check mit Antwortmuster je Position: r richtig, f falsch, a (zweiteilig: nur a richtig), folge (a falsch, b passt dazu), eins (Menge: ein Ergebnis fehlt)
async function check(page,v,muster){
  const tasks=await page.evaluate(v=>A7tasks(v).map(t=>({kind:t.kind,opt:t.options||null,correct:t.correct||0,answer:t.answer,universe:t.universe,parts:t.parts?t.parts.map(p=>({kind:p.kind,answer:p.answer})):null})),v);
  await page.evaluate(()=>station(7));await page.click('text=Abschluss-Check starten');
  const pr=(a,ok)=>ok?String(a).replace('.',','):(a>.5?'0,01':'0,99');
  for(let i=0;i<tasks.length;i++){const t=tasks[i],m=muster[i];
    if(t.kind==='mc'){const ziel=m==='r'?t.opt[t.correct]:t.opt[(t.correct+1)%t.opt.length];
      await page.evaluate(ziel=>[...document.querySelectorAll('#app .opts button.opt')].find(x=>x.innerHTML===ziel).click(),ziel);}
    else if(t.kind==='set'){let want=m==='r'?t.answer:m==='eins'?t.answer.slice(1):t.universe.filter(u=>!t.answer.includes(u));
      for(const u of want)await page.locator('#app button.chip',{hasText:new RegExp('^'+u+'$')}).click();if(!want.length)await page.locator('#app button.chip-leer').click();await page.click('text=Antwort abgeben');}
    else if(t.kind==='multi'){const [A,B]=t.parts;const ins=page.locator('#app input.num');
      const aWert=m==='r'||m==='a'?A.answer:A.kind==='num'?A.answer+6:(A.answer>.5?.01:.99);
      await ins.nth(0).fill(A.kind==='num'?String(aWert):String(aWert).replace('.',','));
      const folge=await page.evaluate(([v,i,a])=>{const t=A7tasks(v)[i];return t.parts[1].folge(a);},[v,i,aWert]);
      await ins.nth(1).fill(m==='r'?pr(B.answer,true):m==='folge'?String(folge).replace('.',','):'1/1000');await page.click('text=Antwort abgeben');}
    else{await page.fill('#app input.num',t.kind==='prob'?pr(t.answer,m==='r'):String(m==='r'?t.answer:t.answer+7));await page.click('text=Antwort abgeben');}
    await page.locator('#app button.btn:has-text("Weiter →"), #app button.btn:has-text("Auswerten")').last().click();}
  return page.locator('#app').innerText();
}
// Positionen: 1(1) 2(2) 3(1) 4(1) 5(1) 6(1) 7(1) 8(2) 9(1) 10(2) 11(1) 12(2)
test('Fall 8: 7/16 nicht bestanden, 8/16 bestanden, 16/16; Teilpunkte nachvollziehbar',async()=>{
  const lauf=async muster=>{const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1&variante=23456'});const txt=await check(page,23456,muster);
    const karten=await page.locator('.checkin').count();assert.deepEqual(page.errors,[]);await ctx.close();return {txt,karten};};
  let r=await lauf(['r','f','r','r','r','r','r','f','r','f','f','f']);
  assert.match(r.txt,/Ergebnis: 7 von 16/);assert.equal(r.karten,0);assert.match(r.txt,/Station 1 üben/,'direkter Übungszugang');
  r=await lauf(['r','f','r','r','r','r','r','f','r','f','r','f']);
  assert.match(r.txt,/Bestanden: 8 von 16/);assert.equal(r.karten,1);
  // Teilpunkte: Pos. 2 nur a richtig (1), Pos. 8 ein Ergebnis fehlt (1), Pos. 10 a falsch, b als Folgefehler (1), Pos. 12 nur a (1), Rest falsch → 4
  r=await lauf(['f','a','f','f','f','f','f','eins','f','folge','f','a']);
  assert.match(r.txt,/Ergebnis: 4 von 16/);assert.match(r.txt,/Folgefehler/);assert.match(r.txt,/nur ein Ergebnis falsch/);
  r=await lauf(Array(12).fill('r'));assert.match(r.txt,/Bestanden: 16 von 16/);
});

test('Fall 8: Freischaltungen der Stationen',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23'});
  const r=await page.evaluate(()=>{const res=[];const set=o=>{state=o;};
    set({});res.push([1,2,7,8].map(unlocked));
    set({1:{}, 2:{}, 3:{}, 4:{}});res.push([5,6,7,8].map(unlocked));
    set({1:{},2:{},3:{},4:{},5:{}});res.push([6,7,8].map(unlocked));
    set({1:{},2:{},3:{},4:{},5:{},6:{}});res.push([7,8].map(unlocked));return res;});
  assert.deepEqual(r,[[true,false,false,false],[true,false,false,false],[true,false,true],[true,true]]);
  await ctx.close();
});

test('Fall 9: Lehrkraftansicht speichert getrennt vom Lernfortschritt',async()=>{
  const ctx=await browser.newContext();
  const {page:S}=await open(browser,{query:'?wpfg=23',context:ctx});
  await S.evaluate(()=>update(s=>{s[1]={score:3,date:'1.1.2027',code:'1',niv:''};}));
  const {page:L}=await open(browser,{query:'?wpfg=23&lehrer=1',context:ctx});
  await L.evaluate(()=>{update(s=>{s[1]={score:2,date:'2.2.2027',code:'2',niv:''};s[2]={score:3};});});
  const st=await S.evaluate(()=>JSON.parse(localStorage.getItem(KEY)));
  assert.equal(st[1].score,3,'Lernfortschritt unverändert');assert.equal(st[2],undefined);
  const lk=await L.evaluate(()=>KEY);assert.match(lk,/-lehrkraft$/);
  await ctx.close();
});

test('Fall 9: sichere Rückkehr aus Merkheft und Zusatzaufgaben in die Station',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1'});
  await page.evaluate(()=>station(3));
  await page.click('#bMerk');await page.click('text=← Zurück zu Station 3');
  assert.match(await page.locator('#app h2').first().innerText(),/Station 3/);
  await page.click('#bExtra');await page.click('text=← Zurück zu Station 3');
  assert.match(await page.locator('#app h2').first().innerText(),/Station 3/);
  await page.click('#bHome');await page.click('#bMerk');assert.equal(await page.locator('text=← Zurück').count(),0,'kein Rückweg, wenn man von der Übersicht kommt');
  await ctx.close();
});

test('Fall 9: WPFG-Links setzen die Gruppe ohne Abfrage',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=1'});
  assert.match(await page.locator('#hWpfg').innerText(),/M9 \(I\) · Lernbereich 8/);
  const {page:p2}=await open(browser,{query:'?wpfg=23',context:ctx});
  assert.match(await p2.locator('#hWpfg').innerText(),/M9 \(II\/III\) · Lernbereich 7/);
  const {page:p3}=await open(browser,{query:'',context:await browser.newContext()});
  assert.match(await p3.locator('#app').innerText(),/In welcher Wahlpflichtfächergruppe/);
  await ctx.close();
});

test('Fall 10: Tastatur – Auswahl mit Enter, Eingabe mit Enter prüfen',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23'});
  await page.evaluate(()=>station(1));
  await page.locator('button.opt',{hasText:/^Ja$/}).first().focus();await page.keyboard.press('Enter');
  assert.match(await page.locator('.fb.ok').first().innerText(),/Richtig/);
  await page.evaluate(()=>{app.innerHTML='';inQ(app,{q:'x',kind:'num',answer:3},()=>{window.__ok=1;},()=>{});});
  await page.locator('input.num').focus();await page.keyboard.type('3');await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>window.__ok),1);
  await ctx.close();
});

test('Fall 10: Druck mit und ohne Lösungen',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1'});
  await page.evaluate(()=>{window.print=()=>{window.__druck=document.getElementById('printArea').innerHTML;};});
  await page.click('#bExtra');await page.click('text=Drucken / Als PDF sichern');
  let html=await page.evaluate(()=>window.__druck);assert.ok(html.includes('Aufgabe 1'));assert.ok(!html.includes('class="sol"'),'ohne Lösungen');
  await page.check('#xprSol');await page.click('text=Drucken / Als PDF sichern');
  html=await page.evaluate(()=>window.__druck);assert.ok(html.includes('class="sol"'),'mit Lösungen');assert.ok(html.includes('<svg'),'Musterzeichnungen im Druck');
  await page.click('#bMerk');await page.click('text=Drucken / Als PDF sichern');
  html=await page.evaluate(()=>window.__druck);assert.match(html,/Merkheft-Einträge/);
  await ctx.close();
});

test('Fall 10: verzögerter Fokus zieht keine laufende Eingabe aus Teil b) zurück nach Teil a)',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1&variante=45678'});
  await page.evaluate(()=>station(7));
  await page.click('text=Abschluss-Check starten');
  const r=await page.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));
    const t=A7tasks(45678)[0];
    if(t.kind==='mc')document.querySelector('#app .opts button.opt').click();
    else{if(t.kind==='set')document.querySelector('#app button.chip').click();else document.querySelector('#app input.num').value='1';
      [...document.querySelectorAll('#app button.btn')].find(b=>b.textContent==='Antwort abgeben').click();}
    [...document.querySelectorAll('#app button.btn')].find(b=>b.textContent.startsWith('Weiter')).click();
    const ins=[...document.querySelectorAll('#app input.num')];
    ins[1].focus();await wait(150);
    return {teile:ins.length,fokusB:document.activeElement===ins[1],kind:A7tasks(45678)[1].kind};});
  assert.deepEqual(r,{teile:2,fokusB:true,kind:'multi'});
  await ctx.close();
});
