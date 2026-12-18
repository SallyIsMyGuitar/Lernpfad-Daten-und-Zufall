// Mathematische Antwortprüfung und Aufgabengeneratoren
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser,page;
test.before(async()=>{browser=await launch();({page}=await open(browser,{seed:12345}));});
test.after(async()=>{await browser.close();});

const check=(inp,ans,tol)=>page.evaluate(([inp,ans,tol])=>{const w=ansWidget({kind:'prob',answer:ans,tol:tol==null?undefined:tol});w.input.value=inp;const r=w.read();return r.status==='ok'?r.ok:'ungültig';},[inp,ans,tol]);

test('F01: Wahrscheinlichkeitseingaben werden fachlich korrekt bewertet',async()=>{
  const faelle=[
    ['0',1/200,false],['0 %',1/200,false],['0,00',1/200,false],['1/200',1/200,true],['2/400',1/200,true],['0,5 %',1/200,true],['0,005',1/200,true],
    ['100,5 %',1,'ungültig'],['-0,4 %',0,'ungültig'],['−0,1',0.3,'ungültig'],['1,2',1,'ungültig'],['1/0',0.5,'ungültig'],
    ['1/6',1/6,true],['2/12',1/6,true],['0,17',1/6,true],['17 %',1/6,true],['16,7 %',1/6,true],['0,1667',1/6,true],
    ['0,16',1/6,false],['0,166',1/6,false],['0,2',1/6,false],['16 %',1/6,false],['1/5',1/6,false],['17/100',1/6,false],
    ['0,5',1/2,true],['50 %',1/2,true],['1/2',1/2,true],['1',1/2,false],['1',0.999,false],
    ['0,38',0.375,true],['0,37',0.375,false],['37,5 %',0.375,true],
    ['50',1/2,'ungültig'],['',1/2,'ungültig'],['abc',1/2,'ungültig']
  ];
  for(const [inp,ans,exp] of faelle)assert.equal(await check(inp,ans),exp,`Eingabe „${inp}“ bei Lösung ${ans}`);
  // unmögliches und sicheres Ereignis (Aufgaben mit fester Toleranz)
  assert.equal(await check('0',0,.0001),true);assert.equal(await check('0 %',0,.0001),true);
  assert.equal(await check('1',1,.0001),true);assert.equal(await check('100 %',1,.0001),true);
  assert.equal(await check('0,01',0,.0001),false);
});

// Prüft n reproduzierbare Varianten je Generator auf gültige Werte
test('Aufgabengeneratoren: je 1000 Varianten mit gültigen Lösungen',async()=>{
  const res=await page.evaluate(()=>{
    const gens={s1leicht,s1standard,s1plus,s2leicht,s2standard,s2plus,s3leicht,s3standard,s3plus,s4leicht,s4standard,s4plus,s5leicht,s5standard,s5plus,t5chance,s6leicht,s6standard,s6plus,s8leicht,s8standard,s8plus};
    const bad=[];const strip=s=>String(s).replace(/<[^>]+>/g,' ');
    const norm=o=>{const m=strip(o).match(/\{([^}]*)\}/);return m?[...new Set(m[1].split(';').map(x=>x.trim()).filter(Boolean))].sort().join(';'):null;};
    for(const [name,g] of Object.entries(gens))for(let i=0;i<1000;i++){
      const t=g();const all=[t.question,t.solution,t.prompt||'',...(t.options||[]),...(t.hints||[])].join(' ');
      const err=m=>{if(bad.length<20)bad.push(`${name}#${i}: ${m}`);};
      if(/undefined|NaN|Infinity|null/.test(strip(all)))err('ungültiger Text: '+strip(all).slice(0,160));
      if(!t.solution)err('kein Lösungsweg');
      if(!Array.isArray(t.hints)||!t.hints.length)err('keine Tipps');
      if(t.kind==='prob'){if(!(t.answer>=0&&t.answer<=1))err('Wahrscheinlichkeit außerhalb [0,1]: '+t.answer);}
      else if(t.kind==='num'){if(!Number.isFinite(t.answer))err('Zahl ungültig');}
      else if(t.kind==='set'){if(!t.answer.every(x=>t.universe.includes(x)))err('Menge nicht Teilmenge von Ω');}
      else if(t.kind==='mc'){const o=t.options.map(strip);if(o.length<2)err('zu wenige Optionen');if(new Set(o).size!==o.length)err('doppelte Optionen: '+o.join(' | '));
        if((t.correct||0)!==0)err('richtige Antwort nicht an Position 0');
        const sets=t.options.map(norm);if(sets[0]!=null&&sets.slice(1).some(s=>s===sets[0]))err('Auswahl enthält eine mengengleiche Alternative: '+o.join(' | '));}
      else err('unbekannte Art '+t.kind);
    }
    return bad;});
  assert.deepEqual(res,[]);
});

test('F06: Musterlösung bei gleich großen Wahrscheinlichkeiten ist widerspruchsfrei',async()=>{
  const r=await page.evaluate(()=>{let eq=0,bad=0;for(let i=0;i<3000;i++){const t=s6plus();const s=t.solution;if(t.options[0]==='bei beiden gleich'){eq++;if(!/gleich groß/.test(s)||/größer/.test(s))bad++;}else if(/gleich groß/.test(s))bad++;}return {eq,bad};});
  assert.ok(r.eq>0,'Gleichstand kommt vor');assert.equal(r.bad,0);
});

test('F07: keine absolute Aussage „besserer Schätzwert“',async()=>{
  const html=await page.content();
  assert.doesNotMatch(html,/liefert einen besseren Schätzwert|der beste Schätzwert/);
});

test('F08: Übungskontexte verwenden die zentralen Modellwerte',async()=>{
  const ok=await page.evaluate(()=>S2DEV.every(d=>Object.values(GERAETE).some(g=>g.p.includes(d.p))));
  assert.ok(ok);
});

test('F03: unmögliche kumulative Versuchsreihen werden abgelehnt',async()=>{
  const run=vals=>page.evaluate(vals=>{app.innerHTML='';const body=h('div');app.append(body);ownData(body,()=>{});
    const ins=body.querySelectorAll('table.t input');vals.forEach((v,i)=>ins[i].value=v);
    [...body.querySelectorAll('button')].find(b=>/berechnen/.test(b.textContent)).click();
    return {chart:!!body.querySelector('svg.fig'),fb:body.querySelector('.fb').textContent};},vals);
  let r=await run(['0','15']);assert.equal(r.chart,false);assert.match(r.fb,/höchstens 10 Treffer/); // Zwischenstände 10, 20, 50, 100 wie im Arbeitsheft
  r=await run(['10','','50']);assert.equal(r.chart,true); // 10 → 50 bei 40 weiteren Würfen möglich
  r=await run(['10','','51']);assert.equal(r.chart,false);
  r=await run(['4','12','30','60']);assert.equal(r.chart,true);
  r=await run(['5','3']);assert.equal(r.chart,false);assert.match(r.fb,/nicht kleiner/);
});

test('Baumdiagramme: Astwahrscheinlichkeiten ergeben 1, Pfadregeln stimmen',async()=>{
  const bad=await page.evaluate(()=>{const out=[];
    for(const wr of [true,false])for(const ev of ['RR','BB','RB','vers','mind'])for(let i=0;i<200;i++){const z=zGen(wr,ev);
      const f=([a,b])=>a/b,p=z.p.map(f),q=z.q.map(r=>r.map(f));
      if(Math.abs(p[0]+p[1]-1)>1e-9||q.some(r=>Math.abs(r[0]+r[1]-1)>1e-9))out.push('Äste ≠ 1');
      const path=[p[0]*q[0][0],p[0]*q[0][1],p[1]*q[1][0],p[1]*q[1][1]];
      if(Math.abs(path.reduce((a,b)=>a+b,0)-1)>1e-9)out.push('Pfade ≠ 1');
      const exp=z.EV.idx.reduce((s,k)=>s+path[k],0);if(Math.abs(exp-z.num/z.den)>1e-9)out.push(`${ev}: ${z.num}/${z.den} statt ${exp}`);}
    return out.slice(0,5);});
  assert.deepEqual(bad,[]);
});

test('Mengen: Gegenereignis ergänzt das Ereignis zu Ω, unmögliches und sicheres Ereignis',async()=>{
  const bad=await page.evaluate(()=>{const out=[];
    for(let i=0;i<1000;i++){const t=s4standard(0);const m=t.question.match(/E = \{([^}]*)\}/);const E=m[1].split(';').map(x=>+x.trim()).filter(x=>!isNaN(x)&&m[1].trim());
      const U=t.universe;if(E.length+t.answer.length!==U.length||t.answer.some(x=>E.includes(x)))out.push(t.question);}
    for(const c of NUMCTX)for(const p of preds(c)){const n=c.U.filter(p.f).length;if(n===0||n===c.U.length)out.push('leeres/sicheres Ereignis in preds: '+p.t);}
    return out.slice(0,5);});
  assert.deepEqual(bad,[]);
});
