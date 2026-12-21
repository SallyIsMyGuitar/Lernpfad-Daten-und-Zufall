// Gezielte Rückmeldungen beim Üben: Begründungen zu Falschoptionen und typische Fehler
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

test('Alle Auswahlaufgaben beim Üben haben zu jeder Falschoption eine Begründung, typische Fehlerwerte sind nie richtig',async()=>{
  const {ctx,page}=await open(browser,{seed:11});
  const r=await page.evaluate(()=>{
    const gens={s1leicht,s1standard,s1plus,s2leicht,s2standard,s2plus,s3leicht,s3standard,s3plus,s4leicht,s4standard,s4plus,s5leicht,s5standard,s5plus,s6leicht,s6standard,s6plus,s8leicht,s8standard,s8plus};
    const bad=[];let mc=0,fehler=0;
    for(const [n,g] of Object.entries(gens))for(let i=0;i<400;i++){const t=g();
      if(t.kind==='mc'){mc++;if(!t.why||t.why.length!==t.options.length||t.why.some((w,k)=>(k===0)!==(w==='')))bad.push(`${n}: ${t.question}`);}
      for(const f of t.fehler||[]){if(!Number.isFinite(f.v)||!f.msg)bad.push(`${n}: ungültiger Fehlerwert`);
        if(Math.abs(f.v-t.answer)<1e-9)continue; // fällt mit der Lösung zusammen: wird als richtig gewertet
        fehler++;const p={v:f.v,frac:true,pc:false,dec:0};
        if(f.v>=0&&!fehlerNote(t,t.kind==='prob'?{r:p,v:f.v}:{v:f.v}))bad.push(`${n}: keine Rückmeldung zu ${f.v}`);}}
    return {bad:bad.slice(0,5),mc,fehler};});
  assert.deepEqual(r.bad,[]);assert.ok(r.mc>1000&&r.fehler>1000);
  await ctx.close();
});

test('Üben zeigt die Begründung zur gewählten Falschoption und benennt typische Fehler',async()=>{
  const {ctx,page}=await open(browser,{seed:4});
  const r=await page.evaluate(()=>{
    const start=gen=>{app.innerHTML='';const b=h('div');app.append(b);let t;practice(b,99,{leicht:()=>t=gen(),standard:gen,plus:gen},4,()=>{});return {b,t};};
    const pruefen=b=>{[...b.querySelectorAll('button')].find(x=>x.textContent==='Prüfen').click();return b.querySelector('.q .fb').textContent;};
    const ein=(gen,v)=>{const {b,t}=start(gen);b.querySelector('input.num').value=typeof v==='function'?v(t):v;return pruefen(b);};
    const wahl=(t0,sel)=>{const {b,t}=start(()=>t0);[...b.querySelectorAll('.chip')].filter(c=>sel.includes(c.textContent)).forEach(c=>c.click());return pruefen(b);};
    const P=(answer,x={})=>()=>({kind:'prob',answer,question:'Berechne P(E).',hints:['Tipp'],solution:'',...x});
    const m=start(()=>s1plus(1));[...m.b.querySelectorAll('.opt')].find(x=>x.innerHTML===m.t.options[1]).click();
    const S={kind:'set',universe:[1,2,3,4,5,6],answer:[2,4],setName:'E',question:'E?',hints:['Tipp'],solution:''};
    return {mc:m.b.querySelector('.q .fb').textContent,why:m.t.why[1],
      gegen:ein(P(.25),'3/4'),gegenRel:ein(P(.25,{question:'Berechne die relative Häufigkeit.'}),'75 %'),chance:ein(P(1/6),'1/5'),chanceDez:ein(P(1/6),'0,2'),
      prozent:ein(P(.25),'0,25 %'),runden:ein(P(1/6),'0,16'),bruch:ein(P(1/6),'16/100'),sonst:ein(P(.25),'0,6'),stufen:ein(P(1/3,{stufen:2}),'2/3'),
      farben:ein(()=>({...P(7/20)(),fehler:gleichFehler(4,false,7/20,'Zähle die Flächen.')}),'1/4'),
      num:ein(()=>({kind:'num',answer:9,fehler:[{v:8,msg:'Beide gehören dazu.'}],question:'n?',hints:['Tipp'],solution:''}),'8'),
      sGegen:wahl(S,['1','3','5','6']),sE:wahl({...S,setName:EB},['1','3','5','6']),sFehlt:wahl(S,['2']),sZuviel:wahl(S,['2','4','6']),sBeides:wahl(S,['2','6'])};});
  assert.equal(r.mc,'Noch nicht. '+r.why);
  assert.match(r.gegen,/Wahrscheinlichkeit des Gegenereignisses/);assert.match(r.gegenRel,/Anteil aller übrigen/);
  assert.match(r.chance,/„Chance“/);assert.match(r.chanceDez,/„Chance“/);assert.match(r.prozent,/Prozentzeichen: 0,25 ist nicht dasselbe wie 0,25 %/);
  assert.match(r.runden,/Rundung/);assert.match(r.bruch,/Bruch muss genau stimmen/);
  assert.match(r.sonst,/Lies die Aufgabe noch einmal genau/);assert.match(r.stufen,/Lies die Aufgabe noch einmal genau/);
  assert.match(r.farben,/Zähle die Flächen/);assert.equal(r.num,'Noch nicht. Beide gehören dazu.');
  assert.match(r.sGegen,/Du hast das Gegenereignis/);assert.match(r.sE,/Du hast E angegeben/);
  assert.match(r.sFehlt,/^Alles, was du ausgewählt hast, stimmt/);assert.match(r.sZuviel,/Mindestens eins gehört aber nicht dazu/);assert.match(r.sBeides,/Es fehlt mindestens ein Ergebnis, und/);
  assert.doesNotMatch(r.sFehlt+r.sBeides,/\d/,'die fehlenden Ergebnisse werden nicht verraten');
  await ctx.close();
});
