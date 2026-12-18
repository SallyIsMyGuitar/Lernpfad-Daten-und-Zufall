// Darstellung auf Smartphone, Tablet und Desktop: kein seitenweites horizontales Scrollen
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

const BREITEN=[320,375,390,507,768,1024,1440];
// Rendert alle Schritte einer Station untereinander und löst typische dynamische Inhalte aus
async function alleSchritte(page,n){
  await page.evaluate(n=>{station(n);const st=STATIONS[n];app.querySelectorAll('section.step').forEach(x=>x.remove());
    st.steps.forEach((s,k)=>{const body=h('div');app.append(h('section',{class:'step'},h('h3',{},`${k+1}. ${s.title}`),body));s.render(body,()=>{});});
    // Diagramme und Tabellen füllen
    app.querySelectorAll('button').forEach(b=>{if(/^\+1000$|10-mal würfeln|50-mal verknoten|100-mal werfen/.test(b.textContent.trim()))for(let i=0;i<5;i++)b.click();});
    const od=[...app.querySelectorAll('table.t input')];if(n===2&&od.length>=5){['4','10','21','40','82'].forEach((v,i)=>{od[i].value=v;});const name=app.querySelector('input.num');if(name)name.value='Kronkorken: Rücken mit sehr langer Beschreibung ohne Leerzeichen_______________';[...app.querySelectorAll('button')].find(b=>/berechnen/.test(b.textContent)).click();}
  },n);
}
const overflow=page=>page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);

for(const w of BREITEN){
  test(`F12: keine Überbreite bei ${w} px`,async()=>{
    const {ctx,page}=await open(browser,{query:'?wpfg=23&lehrer=1',viewport:{width:w,height:800},seed:7});
    const fehler=[];
    const pruef=async name=>{const o=await overflow(page);if(o>0)fehler.push(`${name}: ${o} px zu breit`);};
    await pruef('Übersicht (Lehrkraft)');
    for(const n of [1,2,3,4,5,6,7,8]){await alleSchritte(page,n);await pruef('Station '+n);}
    await page.evaluate(()=>merkheft());await pruef('Merkheft');
    await page.evaluate(()=>extraPage());await pruef('Zusatzaufgaben');
    assert.deepEqual(fehler,[]);assert.deepEqual(page.errors,[]);
    await ctx.close();
  });
}
