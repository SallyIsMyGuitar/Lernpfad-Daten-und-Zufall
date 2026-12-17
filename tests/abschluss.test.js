// Abschluss-Check: feste Kompetenzen je Position, Varianten, Punktvergabe, Auswertung
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

test('F09: 12 Aufgaben, 16 Punkte, bestanden ab 8',async()=>{
  const {ctx,page}=await open(browser);
  assert.deepEqual(await page.evaluate(()=>[A7.length,A7MAX,A7PASS]),[12,16,8]);
  await ctx.close();
});

test('F09: jede Position hat in 500 Varianten denselben Aufgabentyp',async()=>{
  const {ctx,page}=await open(browser);
  const r=await page.evaluate(()=>{const typ=t=>t.kind+'|'+(t.kind==='mc'?t.options.length:'')+'|'+t.komp;
    const ref=A7tasks(10000).map(typ),diff=[];
    for(let v=10001;v<10500;v++)A7tasks(v).forEach((t,i)=>{if(typ(t)!==ref[i]&&diff.length<10)diff.push(`Pos. ${i+1}, Variante ${v}: ${typ(t)} statt ${ref[i]}`);});
    return {ref,diff};});
  assert.deepEqual(r.diff,[]);
  assert.equal(r.ref[1].startsWith('prob'),true,'Position 2 ist nie eine Auswahlaufgabe');
  await ctx.close();
});

test('F09: gleiche Variantennummer erzeugt gleiche Aufgaben',async()=>{
  const {ctx,page}=await open(browser);
  const r=await page.evaluate(()=>{const j=v=>JSON.stringify(A7tasks(v).map(t=>[t.question,t.prompt,t.answer,t.options]));return [j(23456)===j(23456),j(23456)===j(23457)];});
  assert.deepEqual(r,[true,false]);
  await ctx.close();
});

// Bearbeitet den Abschluss-Check der Variante v; richtig=true beantwortet alles korrekt, sonst alles falsch
async function durchlauf(page,v,richtig){
  const tasks=await page.evaluate(v=>A7tasks(v).map(t=>({kind:t.kind,opt:t.kind==='mc'?t.options:null,answer:t.answer,universe:t.universe})),v);
  await page.evaluate(()=>station(7));
  for(const t of tasks){
    if(t.kind==='mc'){const ziel=richtig?t.opt[0]:t.opt[1];
      const ok=await page.evaluate(ziel=>{const b=[...document.querySelectorAll('#app .opts button.opt')].find(x=>x.innerHTML===ziel);if(b)b.click();return !!b;},ziel);
      assert.ok(ok,'Auswahlknopf gefunden');}
    else if(t.kind==='set'){const want=richtig?t.answer:t.universe.filter(u=>!t.answer.includes(u));
      for(const u of want)await page.locator('#app button.chip',{hasText:new RegExp('^'+u+'$')}).click();
      await page.click('text=Antwort abgeben');}
    else{const val=richtig?String(t.answer):(t.kind==='prob'?(t.answer>.5?'0,01':'0,99'):String(t.answer+7));
      await page.fill('#app input.num',val);await page.click('text=Antwort abgeben');}
    await page.locator('#app button.btn:has-text("Weiter →"), #app button.btn:has-text("Auswerten")').last().click();
  }
}

test('F09/F10: alles richtig → 16 Punkte, Check-in-Karte, Material in der Auswertung',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1&variante=34567'});
  await durchlauf(page,34567,true);
  assert.match(await page.locator('#app h3:has-text("Ergebnis")').innerText(),/16 von 16/);
  assert.equal(await page.locator('.checkin').count(),1);
  assert.match(await page.locator('#app').innerText(),/Variante 34567/);
  const r=await page.evaluate(()=>{const prompts=A7tasks(34567).filter(t=>t.prompt).length;const rev=[...document.querySelectorAll('#app details')];
    return {prompts,mitMaterial:rev.filter(d=>d.querySelector('svg,table')).length};});
  assert.ok(r.prompts>=4);assert.ok(r.mitMaterial>=r.prompts,'jede Aufgabe mit Material zeigt es in der Auswertung');
  await ctx.close();
});

test('F10: alles falsch → 0 Punkte, Empfehlungen, Fehleranalyse, neue Variante beim Wiederholen',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1&variante=45678'});
  await durchlauf(page,45678,false);
  const txt=await page.locator('#app').innerText();
  assert.match(txt,/0 von 16/);assert.equal(await page.locator('.checkin').count(),0);
  for(let k=1;k<=6;k++)assert.match(txt,new RegExp('Wiederhole Station '+k));
  assert.match(txt,/Gegenereignis angegeben/,'Fehleranalyse bei Mengen');
  await page.click('text=Abschluss-Check wiederholen');
  const v=await page.locator('#app p.muted:has-text("Variante")').first().innerText();
  assert.doesNotMatch(v,/45678/);
  await ctx.close();
});

test('Lehrkraft kann eine Variante mit Lösungen ansehen',async()=>{
  const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1'});
  await page.fill('input[aria-label="Variantennummer"]','34567');await page.click('text=Aufgaben mit Lösungen anzeigen');
  assert.equal(await page.locator('.teacher .q').count(),12);
  assert.match(await page.locator('.teacher').innerText(),/variante=34567/);
  await ctx.close();
});
