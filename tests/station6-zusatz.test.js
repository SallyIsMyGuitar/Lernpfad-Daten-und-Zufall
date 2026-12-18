// Station 6 und Zusatzstation: Schätzen vor Winkeln, Rückmeldungen aus Daten (Testfälle 4 und 5), Baumdiagramm (Testfall 6)
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser,page;
test.before(async()=>{browser=await launch();({page}=await open(browser,{seed:8}));});
test.after(async()=>{await browser.close();});
const strip=s=>s.replace(/<[^>]+>/g,'');

test('Fall 4: Urnen 3/6 und 4/8 → Gleichstand mit eigenem Lösungssatz',async()=>{
  const u=await page.evaluate(()=>urnVergleich(3,6,4,8));
  assert.equal(u.eq,true);assert.equal(u.opts[0],'bei beiden gleich');assert.match(strip(u.solution),/beiden Urnen.*gleich groß/);assert.doesNotMatch(strip(u.solution),/größer, weil/);
  const v=await page.evaluate(()=>urnVergleich(2,5,3,8));assert.equal(v.opts[0],'bei Urne A');
});

test('Fall 4: Schnurreihe 99 zu 101, Gleichstand und typischer Verlauf; Modellwert bleibt 2/3',async()=>{
  const f=await page.evaluate(()=>[schnurFeedback(99,200,0),schnurFeedback(100,200,2),schnurFeedback(134,200,0),schnurFeedback(134,200,1)].map(s=>s.replace(/<[^>]+>/g,'')));
  assert.match(f[0],/häufiger zwei kleine Kreise.*101-mal/);assert.match(f[0],/passt nicht zu deinen Daten/);
  assert.match(f[1],/beide gleich oft \(je 100-mal\)/);assert.match(f[1],/Sie passt zu deinen Daten/);
  assert.match(f[2],/häufiger ein großer Kreis \(134-mal, 67 %\)/);assert.match(f[2],/Sie passt zu deinen Daten/);
  assert.match(f[3],/passt nicht/);
  const p=await page.evaluate(()=>withSeed(1,()=>{let b=0;for(let i=0;i<30000;i++)b+=schnurWurf();return b/30000;}));
  assert.ok(Math.abs(p-2/3)<.015,'ausgeloste Partnerenden: etwa 2/3 große Kreise');
  // Im Experiment: Rückmeldung entsteht aus der Tabelle, Modell bleibt 2/3
  const r=await page.evaluate(async()=>{app.innerHTML='';const body=h('div');app.append(body);schnurExp(body,()=>{});const wait=ms=>new Promise(r=>setTimeout(r,ms));
    body.querySelector('button.opt').click();const sim=[...body.querySelectorAll('button')].find(b=>/verknoten/.test(b.textContent));for(let i=0;i<4;i++)sim.click();
    const tb=body.querySelector('table.t').textContent,info=body.querySelector('.info:last-of-type')?.textContent||'';
    const q=()=>[...body.querySelectorAll('.q')].pop();
    const klick=t=>{[...q().querySelectorAll('button.opt')].find(b=>b.textContent===t).click();};
    const zahl=v=>{q().querySelector('input.num').value=v;[...q().querySelectorAll('button')].find(b=>b.textContent==='Prüfen').click();};
    zahl('12');await wait(300);zahl('8');await wait(300);
    klick('1');await wait(300);klick('zwei kleine Kreise');await wait(300);q().querySelector('input.num').value='2/3';[...q().querySelectorAll('button')].find(b=>b.textContent==='Prüfen').click();await wait(300);
    sim.click();return {tb,txt:body.textContent};});
  assert.match(r.txt,/In deinen 250 Versuchen/,'Rückmeldung folgt weiteren Versuchen');
  assert.match(r.txt,/Modell: P\(großer Kreis\) = 23 ≈ 66,7 %/);
});

test('Fall 5: Schwein 319/117/45/9/10 – empirisch Schnauze, im Modell Backe; Gleichstand; Fortsetzung',async()=>{
  const r=await page.evaluate(()=>{const a=schweinFrage([319,117,45,9,10],'selten'),b=schweinFrage([320,117,45,9,9],'selten'),c=schweinFrage([419,140,57,14,13],'selten'),d=schweinFrage([320,320,45,9,9],'haeufig');
    return [a.options[0],b.options[0],c.options[0],d.options[0],new Set(b.options).size===b.options.length,b.why[b.options.indexOf('Schnauze')]];});
  assert.equal(r[0],'Schnauze');assert.equal(r[1],'Schnauze und Backe (gleich oft)');assert.equal(r[2],'Backe');assert.equal(r[3],'Sau und Suhle (gleich oft)');
  assert.ok(r[4]);assert.match(r[5],/Gleichstand/);
  const model=await page.evaluate(()=>SCHWEIN.pos[SCHWEIN.p.indexOf(Math.min(...SCHWEIN.p))]);assert.equal(model,'Backe');
});

test('Station 6: Winkel erst nach der Schätzung; Begründung; Abweichung in Prozentpunkten',async()=>{
  const r=await page.evaluate(async()=>{app.innerHTML='';const body=h('div');app.append(body);const wait=ms=>new Promise(r=>setTimeout(r,ms));
    const orig=inQ;inQ=(b,o,ok,bad)=>{window.__ans=o.answer;return orig(b,o,ok,bad);};
    let fertig=false;withSeed(5,()=>estimateWheel(body,()=>{fertig=true;}));const log=[];
    for(let runde=0;runde<2;runde++){const q=[...body.querySelectorAll('.q')].pop();
      const vorher=q.querySelector('svg').textContent;
      const sl=q.querySelector('input[type=range]');sl.value='40';sl.dispatchEvent(new Event('input'));
      [...q.querySelectorAll('button')].find(b=>b.textContent==='Schätzung festlegen').click();
      const zwischen=q.querySelector('svg').textContent;
      for(const b of [...q.querySelectorAll('button.opt')]){if(q.querySelector('input.num'))break;b.click();await wait(5);}
      const nachher=q.querySelector('svg').textContent;
      q.querySelector('input.num').value=(window.__ans*100).toFixed(4)+' %';[...q.querySelectorAll('button')].find(b=>b.textContent==='Prüfen').click();
      log.push({vorher,zwischen,nachher,vergleich:[...q.querySelectorAll('.info')].pop()?.textContent||''});
      [...q.querySelectorAll('button')].find(b=>/Glücksrad →|Weiter →/.test(b.textContent)).click();}
    inQ=orig;return {log,fertig};});
  assert.ok(r.fertig);
  const [r1,r2]=r.log;
  assert.doesNotMatch(r2.vorher,/°/,'Winkelrad: keine Winkel vor der Schätzung');
  assert.doesNotMatch(r2.zwischen,/°/,'keine Winkel während der Begründung');
  assert.match(r2.nachher,/°/,'Winkel nach der Begründung sichtbar');
  for(const x of r.log)assert.match(x.vergleich,/Deine Schätzung: 40 % · berechnet: .* %\. Abweichung: [\d,]+ Prozentpunkte/);
  const d=await page.evaluate(()=>[estDiff(30,.25).text,estDiff(30,1/3).text,estDiff(50,.5).text]);
  assert.deepEqual(d,['5 Prozentpunkte','3,3 Prozentpunkte','0 Prozentpunkte']);
});

test('Fall 6: alle 180 zGen-Kombinationen stimmen mit dem Auszählen geordneter Einzelkugeln überein',async()=>{
  const r=await page.evaluate(()=>{const out=[];let anz=0;
    const EVF={RR:(a,b)=>a==='R'&&b==='R',BB:(a,b)=>a==='B'&&b==='B',RB:(a,b)=>a==='R'&&b==='B',vers:(a,b)=>a!==b,mind:(a,b)=>a==='R'||b==='R'};
    for(let r=1;r<=5;r++)for(let b=1;b<=4;b++){const n=r+b;if(n<3||n>8)continue;
      for(const wr of [true,false])for(const ev of Object.keys(EVF)){anz++;
        // zGen mit festen r, b: Zufall so steuern, dass rint die gewünschten Werte liefert
        const seq=[(r-1+.5)/5,(b-1+.5)/4];let k=0;const old=rand;rand=()=>k<seq.length?seq[k++]:.5;let z;try{z=zGen(wr,ev);}finally{rand=old;}
        if(z.r!==r||z.b!==b){out.push(`Steuerung ${r}/${b}`);continue;}
        const kug=[...Array(r).fill('R'),...Array(b).fill('B')];let g=0,m=0;
        for(let i=0;i<n;i++)for(let j=0;j<n;j++){if(!wr&&i===j)continue;m++;if(EVF[ev](kug[i],kug[j]))g++;}
        if(Math.abs(g/m-z.num/z.den)>1e-12)out.push(`${r}R ${b}B ${wr?'mit':'ohne'} ${ev}: ${z.num}/${z.den} statt ${g}/${m}`);
        const sum=x=>x[0]/x[1];if(Math.abs(sum(z.p[0])+sum(z.p[1])-1)>1e-12)out.push('Äste 1. Stufe');
        z.q.forEach(q=>{if(Math.abs(sum(q[0])+sum(q[1])-1)>1e-12)out.push('Äste 2. Stufe');});
        const svg=treeSvg({p:z.p,q:z.q}),nullp=!wr&&(r===1||b===1);
        if(nullp!==/unmöglich/.test(svg))out.push(`Nullpfad-Markierung ${r}R ${b}B ${wr}`);}}
    return {anz,out:out.slice(0,8)};});
  assert.equal(r.anz,180);assert.deepEqual(r.out,[]);
});

test('Zusatzstation: dieselbe Urne mit und ohne Zurücklegen',async()=>{
  const r=await page.evaluate(async()=>{app.innerHTML='';const body=h('div');app.append(body);let fertig=false;
    STATIONS[8].steps.find(s=>s.title==='Mit oder ohne Zurücklegen?').render(body,()=>{fertig=true;});const wait=ms=>new Promise(r=>setTimeout(r,ms));
    const q=()=>[...body.querySelectorAll('.q')].pop();
    const zahl=async v=>{q().querySelector('input.num').value=v;[...q().querySelectorAll('button')].find(b=>b.textContent==='Prüfen').click();await wait(300);};
    await zahl('12');await zahl('16');[...q().querySelectorAll('button.opt')].find(b=>b.textContent.startsWith('Das Paar (G|G)')).click();await wait(300);await zahl('1/4');
    [...q().querySelectorAll('button.opt')].find(b=>b.textContent.startsWith('Die Wahrscheinlichkeiten der 2. Stufe')).click();await wait(300);
    for(const v of ['4/9','0','1/9']){q().querySelector('input.num').value=v;[...q().querySelectorAll('button')].find(b=>b.textContent==='Prüfen').click();await wait(300);}
    return {fertig,svgs:body.querySelectorAll('svg.fig').length,unm:/unmöglich/.test(body.innerHTML)};});
  assert.ok(r.fertig);assert.equal(r.svgs,3,'Säckchen und zwei Baumdiagramme');assert.ok(r.unm,'Nullpfad im Baum ohne Zurücklegen markiert');
  const ex=await page.evaluate(()=>EXTRA[8].every(a=>/<svg/.test(a.sol)));assert.ok(ex,'Musterzeichnungen in allen Zusatzaufgaben der Zusatzstation');
});

test('Zusatzstation: Zählprinzip wie im Unterricht (9, 4, 1000, 10 000, 720, 24)',async()=>{
  const r=await page.evaluate(async()=>{app.innerHTML='';const body=h('div');app.append(body);let fertig=false;
    STATIONS[8].steps[0].render(body,()=>{fertig=true;});const wait=ms=>new Promise(r=>setTimeout(r,ms));const log=[];
    for(const v of ['9','4','1000','10.000','720','24']){const q=[...body.querySelectorAll('.q')].pop();q.querySelector('input.num').value=v;[...q.querySelectorAll('button')].find(b=>b.textContent==='Prüfen').click();log.push(q.querySelector('.fb').className.includes('ok'));await wait(300);}
    return {fertig,log,titel:STATIONS[8].steps[0].title,merk:MERK[8].html};});
  assert.ok(r.fertig);assert.deepEqual(r.log,Array(6).fill(true));assert.equal(r.titel,'Wiederholung: Zählprinzip');assert.match(r.merk,/a · b · c/);
  const ab=await page.evaluate(()=>A7.some(a=>a.st===8));assert.equal(ab,false,'Kombinatorik ist nicht Teil des Abschluss-Checks');
});
