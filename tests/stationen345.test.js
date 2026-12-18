// Stationen 3–5: Materialien aus dem Unterricht (Wettkönig-Würfel, Säckchen, Gummibärchen), inklusives Oder, Arten von Ereignissen, „1 zu 5“ gegen „1 unter 5“
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open,URL_BASE}=require('./helpers');
let browser,page;
test.before(async()=>{browser=await launch();({page}=await open(browser,{seed:3}));});
test.after(async()=>{await browser.close();});

// Rendert einen Schritt und gibt nacheinander Antworten ein (Text für Eingaben, Mengen als Array, Auswahl über options[0])
const schritt=(n,titel,antworten)=>page.evaluate(async([n,titel,antworten])=>{
  app.innerHTML='';const body=h('div');app.append(body);let fertig=false;const st=STATIONS[n].steps.find(x=>x.title===titel);
  st.render(body,()=>{fertig=true;});const wait=ms=>new Promise(r=>setTimeout(r,ms));const log=[];
  for(const a of antworten){const q=[...body.querySelectorAll('.q')].pop();
    if(a==='MC'){const items=window.__items;const b=[...q.querySelectorAll('button.opt')];b.find(x=>!x.disabled&&x.dataset.ok==='1')?.click();}
    else if(Array.isArray(a)){for(const u of a)[...q.querySelectorAll('button.chip')].find(b=>b.textContent===String(u)).click();if(!a.length)q.querySelector('button.chip-leer').click();[...q.querySelectorAll('button.btn')].find(b=>b.textContent==='Prüfen').click();}
    else if(a.startsWith('OPT:')){[...q.querySelectorAll('button.opt')].find(b=>b.textContent.startsWith(a.slice(4))).click();}
    else{q.querySelector('input.num').value=a;[...q.querySelectorAll('button.btn')].find(b=>b.textContent==='Prüfen').click();}
    log.push(q.querySelector('.fb').className.includes('ok')?'ok':q.querySelector('.fb').textContent);await wait(320);}
  return {log,fertig,txt:body.textContent};},[n,titel,antworten]);

test('Fall 3 (neu): Wettkönig-Würfel 7, 5, 5, 3 – erst wetten und beobachten, dann P(rot) = 7/20, P(blau) = 3/20; Glücksrad gestalten',async()=>{
  const lauf=antworten=>page.evaluate(async antworten=>{app.innerHTML='';const body=h('div');app.append(body);let fertig=false;
    STATIONS[5].steps.find(x=>x.title==='Wettkönig: Flächen, Farben und Wetten').render(body,()=>{fertig=true;});const wait=ms=>new Promise(r=>setTimeout(r,ms));
    body.querySelector('.opts button.opt').click();
    const vorher=body.textContent.includes('Wie viele Flächen sind rot');
    for(const k of [/^5 Würfe$/,/^20 Würfe$/,/^1\s000\s000 Würfe$/])[...body.querySelectorAll('button')].find(b=>k.test(b.textContent)).click();
    const stand=[...body.querySelectorAll('table.t')].pop().textContent;
    const log=[];for(const a of antworten){const q=[...body.querySelectorAll('.q')].pop();
      if(a.startsWith('OPT:'))[...q.querySelectorAll('button.opt')].find(b=>b.textContent.startsWith(a.slice(4))).click();
      else{q.querySelector('input.num').value=a;[...q.querySelectorAll('button.btn')].find(b=>b.textContent==='Prüfen').click();}
      log.push(q.querySelector('.fb').className.includes('ok')?'ok':q.querySelector('.fb').textContent);await wait(320);}
    const weiter=[...body.querySelectorAll('button')].find(b=>b.textContent==='Weiter →');if(weiter)weiter.click();
    return {vorher,stand,log,fertig,txt:body.textContent};},antworten);
  const r=await lauf(['OPT:Bei wenigen Würfen','7','3','7/20','15 %','OPT:Auf die Ameise','3','4','2','3','1/4']);
  assert.equal(r.vorher,false,'Flächen werden erst nach dem Beobachten gezählt');assert.match(r.stand,/1\s000\s000/);
  assert.deepEqual(r.log,Array(11).fill('ok'));assert.ok(r.fertig);
  const f=await lauf(['OPT:Bei wenigen Würfen','7','3','1/4']);assert.notEqual(f.log[3],'ok','P(rot) ist nicht ¼');
  const g=await lauf(['OPT:Bei wenigen Würfen','7','3','35 %','3/20','OPT:Es ist egal']);assert.match(g.log[5],/7, 5, 5 und 3 Flächen/);
});

test('Station 3: Ergebnis festlegen – Gummibärchen, Wettkönig (Farbe statt Fläche), Säckchen 4 · 3 = 12',async()=>{
  const r=await schritt(3,'Einstieg',[[1,2,3,4,5,6],['DR','R','O','Gr','G','W'],'OPT:die Farbe',['rot','grün','gelb','blau'],'12','OPT:(G|G)']);
  assert.deepEqual(r.log,Array(6).fill('ok'));assert.ok(r.fertig);
  const f=await schritt(3,'Einstieg',[[1,2,3,4,5,6],['DR','R','O','Gr','G','W'],'OPT:die Fläche']);assert.match(f.log[2],/nicht die Fläche/);
  const g=await schritt(3,'Einstieg',[[1,2,3,4,5,6],['DR','R','O','Gr','G','W','B']]);assert.notEqual(g.log[1],'ok','blaue Gummibärchen gibt es nicht');
});

test('Station 4: inklusives Oder und sprachlich begründetes Gegenereignis',async()=>{
  const ok=await schritt(4,'Entdecken: Ereignisse beim Würfeln',[[2,4,6],[1,3,5],'OPT:„Die Augenzahl ist ungerade.“',[],[1,2,3,4,5,6],[2,4,5,6],'OPT:Nein. Die 4',
    ['(R|G)','(B|G)','(S|G)'],'OPT:„Die zweite Kugel ist nicht gelb.“','OPT:unmögliches','OPT:sicheres',['(R|G)'],['gelb','blau']]);
  assert.deepEqual(ok.log,Array(13).fill('ok'));assert.ok(ok.fertig);
  const k=await schritt(4,'Entdecken: Ereignisse beim Würfeln',[[2,4,6],[1,3,5],'OPT:„Die Augenzahl ist ungerade.“',[],[1,2,3,4,5,6],[2,4,5,6],'OPT:Nein. Die 4',['(R|G)','(B|G)','(S|G)'],'OPT:„Keine Kugel ist gelb.“']);
  assert.match(k.log[8],/\(G\|R\) gehört zu Ē/);
  const f=await schritt(4,'Entdecken: Ereignisse beim Würfeln',[[2,4,6],[1,3,5],'OPT:„Die Augenzahl ist ungerade.“',[],[1,2,3,4,5,6],[2,4,6]]);
  assert.notEqual(f.log[5],'ok','{2; 4; 6} ist nicht „gerade oder größer als 4“');
  const l=await schritt(4,'Entdecken: Ereignisse beim Würfeln',[[2,4,6],[1,3,5],'OPT:„Die Augenzahl ist ungerade.“',[],[1,2,3,4,5,6],[2,4,5,6],'OPT:Ja.']);
  assert.match(l.log[6],/Prüfe die 4/);
});

test('Station 5: Wettkönig ist für die Farben kein Laplace-Experiment, Kronkorken und Schwein auch nicht; „1 unter 5“ gegen „1 zu 5“',async()=>{
  const r=await schritt(5,'Laplace-Experiment oder nicht?',['OPT:Ja, Wappen','OPT:Nein, Rückenlage','OPT:Nein, die Lagen','OPT:Nein, Rot','OPT:Ja, jedes Los','OPT:Ja, es gibt vier Farben']);
  assert.deepEqual(r.log.slice(0,5),Array(5).fill('ok'));assert.match(r.log[5],/Zähle die Flächen je Farbe/);
  const c=await schritt(5,'Chance oder Wahrscheinlichkeit?',['OPT:P(6) = 16','OPT:P = ½','1/5','OPT:A: P = 15','OPT:¼']);
  assert.deepEqual(c.log,['ok','ok','ok','ok','ok']);
  const m=await page.evaluate(()=>MERK[5].html);assert.match(m,/1 Gewinn unter 5 Losen/);assert.match(m,/Wettkönig-Würfel/);
});

test('Exit-Tickets: jede Frage hat genau eine fachlich richtige Option',async()=>{
  const fehler=await page.evaluate(()=>{const out=[];
    const norm=html=>{const d=document.createElement('div');d.innerHTML=html;d.querySelectorAll('.fr').forEach(f=>{const [a,b]=[...f.children].map(x=>x.textContent);f.replaceWith(String(+a/+b));});
      const t=d.textContent.replace(/\s+/g,' ').trim();const m=t.match(/^\S+ = \{([^}]*)\}$/);if(m)return 'M:'+[...new Set(m[1].split(';').map(x=>x.trim()).filter(Boolean))].sort().join(';');
      if(/^-?\d+(,\d+)? ?%$/.test(t))return 'Z:'+(parseFloat(t.replace(',','.'))/100).toFixed(6);if(/^[\d.]+$/.test(t))return 'Z:'+(+t).toFixed(6);return 'T:'+t;};
    for(const n of Object.keys(STATIONS)){const st=STATIONS[n],last=st.steps[st.steps.length-1];if(last.title!=='Exit-Ticket')continue;
      const orig=exitTicket;let pools;exitTicket=(b,nn,p)=>{pools=p;};last.render(h('div'),()=>{});exitTicket=orig;
      pools.flat().forEach(q=>{const k=q.options.map(norm);if(new Set(k).size!==k.length)out.push(`St. ${n}: ${q.q.slice(0,60)} ${JSON.stringify(k)}`);});}
    return out;});
  assert.deepEqual(fehler,[]);
});

test('Speicherstand v1 wird migriert: Station 5 springt nicht in einen falschen Schritt',async()=>{
  const {ctx,page:p}=await open(browser,{query:'?wpfg=23'});
  await p.evaluate(()=>{localStorage.setItem(KEY,JSON.stringify({wpfg:'23',1:{score:3},2:{score:3},3:{score:2},4:{score:3},prog:{5:2,4:1},last:5}));});
  await p.reload();
  const st=await p.evaluate(()=>JSON.parse(localStorage.getItem(KEY)));
  assert.equal(st.v,3);assert.equal(st.prog[5],3,'alter Schritt 3 (Gegenereignis) ist jetzt Schritt 4');assert.equal(st.prog[4],1);
  await p.reload();assert.equal((await p.evaluate(()=>JSON.parse(localStorage.getItem(KEY)))).prog[5],3,'nur einmal migriert');
  const txt=await p.evaluate(()=>{station(5);return [...document.querySelectorAll('section.step h3')].pop().textContent;});
  assert.match(txt,/Gegenereignis, sicher und unmöglich/);
  await ctx.close();
});

test('Speicherstand v2 wird migriert: neue Schritte in Station 1 (Gummibärchen) und Zusatzstation (Zählprinzip)',async()=>{
  const {ctx,page:p}=await open(browser,{query:'?wpfg=23'});
  await p.evaluate(()=>{localStorage.setItem(KEY,JSON.stringify({v:2,wpfg:'23',prog:{1:3,2:1,8:2},a7run:{v:12345,a:[]},last:1}));});
  await p.reload();
  const st=await p.evaluate(()=>JSON.parse(localStorage.getItem(KEY)));
  assert.equal(st.v,3);assert.equal(st.prog[1],4,'Station 1: nach dem Würfeln eingefügter Schritt wird übersprungen');assert.equal(st.prog[8],3);assert.equal(st.prog[2],1);
  assert.equal(st.a7run,undefined,'angefangener Abschluss-Check mit alten Kontexten wird verworfen');
  const neu=await p.evaluate(()=>{localStorage.setItem(KEY,JSON.stringify({v:2,prog:{1:1,8:0}}));return true;});await p.reload();
  const st2=await p.evaluate(()=>JSON.parse(localStorage.getItem(KEY)));assert.deepEqual([st2.prog[1],st2.prog[8]],[1,0],'wer vor dem neuen Schritt steht, bekommt ihn');
  await ctx.close();
});
