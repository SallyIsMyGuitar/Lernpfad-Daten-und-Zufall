// Gemeinsame Bausteine: Eingabeprüfung, Mengen, Anzahlen, Auswahlaufgaben (Testfälle 1 und 3 des Projektauftrags)
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser,page;
test.before(async()=>{browser=await launch();({page}=await open(browser,{seed:4711}));});
test.after(async()=>{await browser.close();});

// Gibt eine Eingabe in eine echte Aufgabe (inQ) ein und klickt „Prüfen“. Ergebnis: ok | bad | ungültig (ohne Versuch)
const pruefe=(t,inp)=>page.evaluate(([t,inp])=>{app.innerHTML='';let ok=0,bad=0;inQ(app,{q:'Testaufgabe',...t},()=>ok++,()=>bad++);
  if(t.kind==='set'){for(const u of inp)[...app.querySelectorAll('button.chip')].find(b=>b.textContent===String(u)).click();}
  else app.querySelector('input.num').value=inp;
  [...app.querySelectorAll('button.btn')].find(b=>b.textContent==='Prüfen').click();
  return ok?'ok':bad?'bad':'ungültig';},[t,inp]);

test('Fall 1: 1/200, 1/6 und Grenzwerte; ungültige Eingaben kosten keinen Versuch',async()=>{
  const P=a=>({kind:'prob',answer:a});
  const faelle=[
    [1/200,'0,005','ok'],[1/200,'0,5 %','ok'],[1/200,'1/200','ok'],[1/200,'0','bad'],[1/200,'0 %','bad'],
    [1/6,'1/6','ok'],[1/6,'0,17','ok'],[1/6,'17 %','ok'],[1/6,'0,2','bad'],
    [1/6,'−1 %','ungültig'],[1/6,'-1 %','ungültig'],[1/6,'101 %','ungültig'],[1/6,'1/0','ungültig'],[1/6,'','ungültig'],[1/6,'1,5','ungültig'],
    [0,'0','ok'],[0,'0 %','ok'],[0,'0/6','ok'],[0,'0,01','bad'],[0,'1 %','bad'],
    [1,'1','ok'],[1,'100 %','ok'],[1,'6/6','ok'],[1,'0,99','bad'],[1,'99 %','bad']];
  for(const [a,inp,exp] of faelle)assert.equal(await pruefe(P(a),inp),exp,`Eingabe „${inp}“ bei Sollwert ${a}`);
});

test('Anzahlen: nur ganze, nicht negative Zahlen; Tausenderpunkt; Kommazahl kostet keinen Versuch',async()=>{
  const N=a=>({kind:'num',answer:a});
  assert.equal(await pruefe(N(12),'12'),'ok');
  assert.equal(await pruefe(N(12),'13'),'bad');
  assert.equal(await pruefe(N(12),'12,5'),'ungültig');
  assert.equal(await pruefe(N(12),'-12'),'ungültig');
  assert.equal(await pruefe(N(1000),'1.000'),'ok');
  assert.equal(await pruefe(N(1000),'1000'),'ok');
  assert.equal(await pruefe(N(12),'zwölf'),'ungültig');
  // ungefähr erwartete Anzahl mit Toleranz
  assert.equal(await pruefe({kind:'num',answer:70,tol:.6},'70'),'ok');
});

test('Mengen: leere Menge muss bewusst gewählt werden',async()=>{
  const S=a=>({kind:'set',universe:[1,2,3,4,5,6],answer:a});
  assert.equal(await pruefe(S([]),[]),'ungültig','nichts angetippt ist keine Antwort');
  assert.equal(await pruefe(S([]),['{ } leere Menge']),'ok');
  assert.equal(await pruefe(S([2,4,6]),[2,4,6]),'ok');
  assert.equal(await pruefe(S([2,4,6]),[2,4]),'bad');
  assert.equal(await pruefe(S([2,4,6]),['{ } leere Menge']),'bad');
  // Leere Menge und Ergebnisse schließen sich aus
  const r=await page.evaluate(()=>{app.innerHTML='';inQ(app,{q:'x',kind:'set',universe:[1,2,3],answer:[1]},()=>{},()=>{});
    const c=[...app.querySelectorAll('button.chip')];c[0].click();c[3].click();const a=c[0].getAttribute('aria-pressed');c[1].click();
    return [a,c[3].getAttribute('aria-pressed'),app.querySelector('.setprev').textContent];});
  assert.deepEqual(r,['false','false','E = {2}']);
});

test('Fall 3: jede Auswahlaufgabe hat genau eine fachlich richtige Option',async()=>{
  const r=await page.evaluate(()=>{
    // Normalform einer Option: Mengen sortiert, Brüche und Prozente als Zahlenwert, sonst Text
    const norm=html=>{const d=document.createElement('div');d.innerHTML=html;
      d.querySelectorAll('.fr').forEach(f=>{const [a,b]=[...f.children].map(x=>x.textContent);f.replaceWith(String(+a/+b));});
      let t=d.textContent.replace(/\s+/g,' ').trim();
      const m=t.match(/\{([^}]*)\}/);if(m&&/^(Ω|E|F|G|\S+) =/.test(t))return 'M:'+m[1].split(';').map(x=>x.trim()).filter(Boolean).sort().join(';');
      if(/^-?\d+(,\d+)? ?%$/.test(t))return 'Z:'+(parseFloat(t.replace(',','.'))/100).toFixed(6);
      if(/^-?\d+(\.\d+)?(e-?\d+)?$/.test(t))return 'Z:'+(+t).toFixed(6);
      return 'T:'+t;};
    const gens={s1plus,s2standard,s2plus,s3leicht,s4plus,s5plus,t5chance,s6plus};const fehler=[];let n=0;
    for(const [name,g] of Object.entries(gens))for(let i=0;i<1500;i++){const t=withSeed(i*31+7,g);if(t.kind!=='mc')continue;n++;
      const keys=t.keys||t.options.map(norm);
      if(new Set(keys).size!==keys.length)fehler.push(`${name} #${i}: gleichwertige Optionen ${JSON.stringify(keys)}`);
      if(!(t.correct>=0&&t.correct<t.options.length))fehler.push(`${name} #${i}: keine richtige Option`);}
    return {n,fehler:fehler.slice(0,10)};});
  assert.ok(r.n>3000,'genügend Auswahlaufgaben geprüft');
  assert.deepEqual(r.fehler,[]);
});

test('Auswahlaufgaben: Begründung je Falschoption wird angezeigt',async()=>{
  const fb=await page.evaluate(()=>{app.innerHTML='';withSeed(3,()=>mc(app,{q:'x',options:['A','B'],why:['','B passt nicht, weil …']}));
    [...app.querySelectorAll('button.opt')].find(b=>b.textContent==='B').click();return app.querySelector('.fb').textContent;});
  assert.match(fb,/B passt nicht, weil/);
});
