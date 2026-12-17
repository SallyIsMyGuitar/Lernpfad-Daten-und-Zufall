// Stationen 1 und 2: glaubwürdige Daten, Vergleich Tim/Mia, erwartete Anzahl, kumulative Messreihen (Testfall 2), Simulation
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser,page;
test.before(async()=>{browser=await launch();({page}=await open(browser,{seed:99}));});
test.after(async()=>{await browser.close();});

const reihe=vals=>page.evaluate(vals=>{app.innerHTML='';const body=h('div');app.append(body);ownData(body,()=>{});
  const ins=body.querySelectorAll('table.t input');vals.forEach((v,i)=>ins[i].value=v);
  const go=()=>{[...body.querySelectorAll('button')].find(b=>/berechnen/.test(b.textContent)).click();return {chart:!!body.querySelector('svg.fig'),fb:body.querySelector('.fb').textContent};};
  window.__od={body,ins,go};return go();},vals);

test('Fall 2: kumulative Reihen mit Lücken (10 → 25 → 50 Würfe)',async()=>{
  assert.equal((await reihe(['0','25'])).chart,false,'0 nach 10, 25 nach 25 unmöglich');
  assert.equal((await reihe(['0','15'])).chart,true,'0 nach 10, 15 nach 25 möglich');
  assert.equal((await reihe(['3','','43'])).chart,true,'3 nach 10, 43 nach 50 möglich');
  const r=await reihe(['3','','44']);assert.equal(r.chart,false,'44 nach 50 unmöglich');assert.match(r.fb,/höchstens 40/);
});

test('Eigene Reihe: veraltete Auswertung verschwindet bei Fehler und bei Änderung',async()=>{
  assert.equal((await reihe(['3','','43'])).chart,true);
  const r=await page.evaluate(()=>{const {ins,go,body}=window.__od;ins[2].value='44';const a=go();
    ins[2].value='43';const b=go();ins[0].value='4';ins[0].dispatchEvent(new Event('input'));return [a.chart,b.chart,!!body.querySelector('svg.fig')];});
  assert.deepEqual(r,[false,true,false]);
});

test('Station 1: Häufigkeiten passen zum Gerät (Binomialmodell)',async()=>{
  const bad=await page.evaluate(()=>{const out=[];
    for(let i=0;i<3000;i++){const t=withSeed(i,s1standard);if(t.kind!=='num')continue;
      const m=t.question.match(/(\d+)-mal (?:geworfen|gedreht|mit)/)||t.question.match(/(\d+)-mal/);const n=+m[1];
      const p=/Münze/.test(t.question)?.5:/Sechs/.test(t.question)?1/6:/Reißnagel/.test(t.question)?.6:/Kronkorken/.test(t.question)?.62:.3;
      const sd=Math.sqrt(p*(1-p)/n);if(Math.abs(t.answer/n-p)>4.5*sd+1/n)out.push(t.question);}
    for(let i=0;i<1000;i++){const t=withSeed(i,s1leicht);const n=+t.question.match(/(\d+)-mal/)[1];if(t.answer<=0||t.answer>=1)out.push('Grenzwert '+t.question);}
    return out.slice(0,5);});
  assert.deepEqual(bad,[]);
});

test('Station 1: Tim/Mia – Sieger hat den größeren Anteil, der andere mehr Sechsen',async()=>{
  const bad=await page.evaluate(()=>{const out=[];
    for(let i=0;i<1500;i++){const t=withSeed(i,()=>s1plus(1));const [,n1,k1,n2,k2]=t.question.match(/Tim würfelt (\d+)-mal und erhält (\d+)-mal.*Mia würfelt (\d+)-mal und erhält (\d+)-mal/).map(Number);
      const tim=k1/n1,mia=k2/n2,sieger=tim>mia?'Tim':'Mia';
      if(t.options[0]!==sieger)out.push('falscher Sieger '+t.question);
      if((sieger==='Tim'?k2<=k1:k1<=k2))out.push('Verlierer hat nicht mehr Sechsen '+t.question);
      if(Math.abs(tim-mia)<.012)out.push('zu knapp');}
    return out.slice(0,5);});
  assert.deepEqual(bad,[]);
  const txt=await page.evaluate(()=>{let a='';for(let i=0;i<300;i++)a+=withSeed(i,()=>s1plus(0)).question;return a;});
  assert.doesNotMatch(txt,/höchstens eine Zwei/);
});

test('Station 1: Würfelexperiment fragt nach der erwarteten Anzahl und erklärt sie als Richtwert',async()=>{
  const r=await page.evaluate(async()=>{app.innerHTML='';const body=h('div');app.append(body);let fertig=false;wuerfelExp(body,()=>{fertig=true;});
    const b10=[...body.querySelectorAll('button')].find(b=>b.textContent==='10-mal würfeln');for(let i=0;i<3;i++)b10.click();
    [...body.querySelectorAll('button')].find(b=>/auswerten/.test(b.textContent)).click();
    const six=+body.querySelectorAll('table.t tr')[2].children[6].textContent;const wait=ms=>new Promise(r=>setTimeout(r,ms));
    const antw=async v=>{const inp=[...body.querySelectorAll('input.num')].pop();inp.value=v;[...body.querySelectorAll('button.btn')].filter(b=>b.textContent==='Prüfen').pop().click();await wait(320);};
    await antw(String(six));await antw(`${six}/30`);const q=[...body.querySelectorAll('.qt')].pop().textContent;await antw('5');
    return {q,fertig,txt:body.textContent};});
  assert.match(r.q,/erwartet man bei 30 Würfen ungefähr/);
  assert.ok(r.fertig);assert.match(r.txt,/≈ 5/);
});

test('Station 2: Simulation bleibt nach Neuladen erhalten, Reihen lassen sich vergleichen, Obergrenze',async()=>{
  const {ctx,page:p}=await open(browser,{query:'?wpfg=23&lehrer=1',seed:5});
  const sim=()=>p.evaluate(()=>{app.innerHTML='';const body=h('div',{id:'sim'});app.append(body);simExp(body,()=>{window.__simDone=true;});});
  const klick=(t,k=1)=>p.evaluate(([t,k])=>{const b=[...document.querySelectorAll('#sim button')].find(x=>x.textContent===t);for(let i=0;i<k;i++)b.click();},[t,k]);
  await sim();await klick('+1000');
  await p.reload();await sim();
  let r=await p.evaluate(()=>({n:document.querySelector('#sim table.t tr:nth-child(2) td:last-child')&&[...document.querySelectorAll('#sim table.t')][0].textContent,
    weiter:!document.querySelector('#sim button.sec[disabled]')||[...document.querySelectorAll('#sim button')].find(b=>/Fertig/.test(b.textContent)).disabled===false,
    kurve:!!document.querySelector('#sim svg path[stroke-width="2"]'),sv:state.sim.cur.n}));
  assert.equal(r.sv,1000,'Messstand gespeichert');assert.ok(r.kurve,'Kurve wieder da');assert.ok(r.weiter,'Weiter bleibt freigeschaltet');
  await klick('Neue Reihe starten');await klick('+100');
  r=await p.evaluate(()=>({cmp:document.querySelector('#sim').textContent.includes('Reihen vergleichen'),runs:state.sim.runs.length}));
  assert.ok(r.cmp);assert.equal(r.runs,1);
  await klick('+1000',6);
  r=await p.evaluate(()=>({n:state.sim.cur.n,dis:[...document.querySelectorAll('#sim button')].find(b=>b.textContent==='+1').disabled,msg:document.querySelector('#sim').textContent}));
  assert.equal(r.n,5000);assert.ok(r.dis);assert.match(r.msg,/Obergrenze erreicht.*nur noch 900/);
  // Gerätewechsel bewahrt die alte Reihe
  await p.evaluate(()=>{const s=document.querySelector('#sim select');s.value='muenze';s.dispatchEvent(new Event('change'));});
  r=await p.evaluate(()=>({key:state.sim.key,runs:state.sim.runs.map(x=>x.key)}));
  assert.equal(r.key,'muenze');assert.deepEqual(r.runs,['reissnagel','reissnagel']);
  // Auswertungsschritt zeigt den Messstand
  r=await p.evaluate(()=>{state.sim.cur={n:0,cnt:[0,0],rows:[]};const b=h('div');STATIONS[2].steps[3].render(b,()=>{});return b.textContent;});
  assert.match(r,/Dein Messstand: Reißnagel, 5000 Würfe/);
  assert.deepEqual(p.errors,[]);
  await ctx.close();
});
