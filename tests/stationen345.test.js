// Stationen 3–5: Glücksrad 1, 1, 2, 3, 3, 3 als roter Faden, inklusives Oder, Gegenereignis begründen, „1 zu 5“ gegen „1 unter 5“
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

test('Fall 3: Glücksrad 1, 1, 2, 3, 3, 3 – P(1) = 2/6, P(2) = 1/6, P(3) = 3/6; Übertrag auf Kugeln',async()=>{
  const r=await schritt(5,'Felder, Kugeln und Ergebnisse',['2/6','1/6','3/6','1/2']);
  assert.deepEqual(r.log,['ok','ok','ok','ok']);assert.ok(r.fertig);
  const f=await schritt(5,'Felder, Kugeln und Ergebnisse',['1/3']);assert.equal(f.log[0],'ok','P(1) = 1/3 ist richtig (= 2/6)');
  const g=await schritt(5,'Felder, Kugeln und Ergebnisse',['0,33']);assert.equal(g.log[0],'ok');
  const w=await schritt(5,'Felder, Kugeln und Ergebnisse',['2/6','1/3']);assert.notEqual(w.log[1],'ok','P(2) ist nicht ⅓');
});

test('Station 3: Ergebnis festlegen, Ω des Rads = {1; 2; 3}',async()=>{
  const r=await schritt(3,'Einstieg',[[1,2,3,4,5,6],'OPT:die angezeigte Zahl',[1,2,3]]);
  assert.deepEqual(r.log,['ok','ok','ok']);
  const f=await schritt(3,'Einstieg',[[1,2,3,4,5,6],'OPT:das Feld']);assert.match(f.log[1],/nicht das Feld/);
});

test('Station 4: inklusives Oder und sprachlich begründetes Gegenereignis',async()=>{
  const ok=await schritt(4,'Entdecken: Ereignisse beim Würfeln',[[2,4,6],[1,3,5],'OPT:„Die Augenzahl ist ungerade.“',[],[1,2,3,4,5,6],[2,4,5,6],'OPT:Nein. Die 4',[2]]);
  assert.deepEqual(ok.log,Array(8).fill('ok'));assert.ok(ok.fertig);
  const f=await schritt(4,'Entdecken: Ereignisse beim Würfeln',[[2,4,6],[1,3,5],'OPT:„Die Augenzahl ist ungerade.“',[],[1,2,3,4,5,6],[2,4,6]]);
  assert.notEqual(f.log[5],'ok','{2; 4; 6} ist nicht „gerade oder größer als 4“');
  const l=await schritt(4,'Entdecken: Ereignisse beim Würfeln',[[2,4,6],[1,3,5],'OPT:„Die Augenzahl ist ungerade.“',[],[1,2,3,4,5,6],[2,4,5,6],'OPT:Ja.']);
  assert.match(l.log[6],/Prüfe die 4/);
});

test('Station 5: Rad ist kein Laplace-Experiment für die Zahlen; „1 unter 5“ gegen „1 zu 5“',async()=>{
  const r=await schritt(5,'Laplace-Experiment oder nicht?',['OPT:Ja, Wappen','OPT:Nein, „Rücken“','OPT:Nein, Rot','OPT:Ja, jedes Los','OPT:Ja, es gibt drei Zahlen']);
  assert.match(r.log[4],/Zähle die Felder je Zahl/);
  const c=await schritt(5,'Chance oder Wahrscheinlichkeit?',['OPT:P(6) = 16','OPT:P = ½','1/5','OPT:A: P = 15','OPT:¼']);
  assert.deepEqual(c.log,['ok','ok','ok','ok','ok']);
  const m=await page.evaluate(()=>MERK[5].html);assert.match(m,/1 Gewinn unter 5 Losen/);assert.match(m,/1, 1, 2, 3, 3, 3/);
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
  assert.equal(st.v,2);assert.equal(st.prog[5],3,'alter Schritt 3 (Gegenereignis) ist jetzt Schritt 4');assert.equal(st.prog[4],1);
  await p.reload();assert.equal((await p.evaluate(()=>JSON.parse(localStorage.getItem(KEY)))).prog[5],3,'nur einmal migriert');
  const txt=await p.evaluate(()=>{station(5);return [...document.querySelectorAll('section.step h3')].pop().textContent;});
  assert.match(txt,/Gegenereignis, sicher und unmöglich/);
  await ctx.close();
});
