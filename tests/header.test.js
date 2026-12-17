// Sticky-Header darf Inhalte nach automatischem Scrollen nicht verdecken (iPhone, iPad, Desktop)
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

const GERAETE=[['iPhone SE',320,568],['iPhone',390,844],['iPad hoch',820,1180],['iPad quer',1180,820],['Desktop',1440,900]];
for(const [name,w,hgt] of GERAETE){
  test(`Header verdeckt nichts: ${name} (${w}×${hgt})`,async()=>{
    const {ctx,page}=await open(browser,{query:'?wpfg=23',viewport:{width:w,height:hgt},seed:3});
    const r=await page.evaluate(async()=>{
      station(2);
      // Platz nach unten, damit das Ziel wirklich an den oberen Rand gescrollt werden kann
      const ziel=h('section',{class:'step'},h('h3',{class:'qt',tabindex:'-1'},'Zielaufgabe'));
      app.prepend(h('div',{style:'height:1500px'}));app.append(ziel,h('div',{style:'height:3000px'}));
      ziel.scrollIntoView({block:'start'});
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const hd=document.querySelector('header.top').getBoundingClientRect();
      const a=ziel.getBoundingClientRect();
      window.scrollTo(0,0);ziel.querySelector('.qt').focus();
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const f=ziel.querySelector('.qt').getBoundingClientRect();
      return {header:hd.bottom,headerHoehe:hd.height,ziel:a.top,fokus:f.top};
    });
    assert.ok(r.ziel>=r.header,`scrollIntoView: Ziel bei ${r.ziel}px, Header endet bei ${r.header}px`);
    assert.ok(r.fokus>=r.header,`Fokus: Ziel bei ${r.fokus}px, Header endet bei ${r.header}px`);
    if(w<=700)assert.ok(r.headerHoehe<=100,`Header auf dem Handy ${r.headerHoehe}px hoch`);
    assert.deepEqual(page.errors,[]);
    await ctx.close();
  });
}
