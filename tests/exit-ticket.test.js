// Exit-Tickets: Bestehensgrenze, Wiederholung, Check-in-Karte, Freischaltung
const test=require('node:test');const assert=require('node:assert/strict');
const {launch,open}=require('./helpers');
let browser;
test.before(async()=>{browser=await launch();});
test.after(async()=>{await browser.close();});

// Beantwortet die drei Fragen; richtig[i] = true → richtige Antwort (options[0])
async function ticket(page,richtig){
  for(const r of richtig){
    await page.evaluate(r=>{const q=window.__q;const btns=[...document.querySelectorAll('#et .opts button.opt')];
      const qt=document.querySelector('#et .qt').innerHTML;const item=window.__pools.flat().find(x=>x.q===qt);
      const ziel=r?item.options[0]:item.options[1];btns.find(b=>b.innerHTML===ziel).click();},r);
    await page.locator('#et button.btn').last().click();
  }
}
async function setup(page,n){
  await page.evaluate(n=>{app.innerHTML='';const body=h('div',{id:'et'});app.append(body);
    // Fragen-Pools der Station aus dem Exit-Ticket-Schritt abgreifen
    const orig=exitTicket;window.__done=false;
    const step=STATIONS[n].steps[STATIONS[n].steps.length-1];
    exitTicket=(b,nn,pools,d)=>{window.__pools=pools;return orig(b,nn,pools,d);};
    step.render(body,()=>{window.__done=true;});exitTicket=orig;},n);
}

test('Exit-Ticket: 2 von 3 bestanden → Check-in-Karte mit Kontrollcode, nächste Station frei',async()=>{
  const {ctx,page}=await open(browser);
  await setup(page,1);await ticket(page,[true,true,false]);
  assert.equal(await page.evaluate(()=>window.__done),true);
  const card=await page.locator('.checkin').innerText();
  assert.match(card,/Exit-Ticket: 2 von 3/);
  const code=await page.evaluate(()=>codeFor(1,2,new Date()));
  assert.match(card,new RegExp(code));
  assert.equal(await page.evaluate(()=>state[1].code),code);
  assert.equal(await page.evaluate(()=>unlocked(2)),true);
  await ctx.close();
});

test('Exit-Ticket: 1 von 3 nicht bestanden → Wiederholung mit anderer Fragenauswahl',async()=>{
  const {ctx,page}=await open(browser,{seed:99});
  await setup(page,3);
  const fragen1=[];
  for(let i=0;i<3;i++){fragen1.push(await page.evaluate(()=>document.querySelector('#et .qt').innerHTML));await ticket(page,[i===0]);}
  assert.equal(await page.locator('.checkin').count(),0);
  assert.equal(await page.evaluate(()=>window.__done),false);
  assert.equal(await page.evaluate(()=>!!state[3]),false);
  await page.click('text=Exit-Ticket wiederholen');
  const fragen2=[];
  for(let i=0;i<3;i++){fragen2.push(await page.evaluate(()=>document.querySelector('#et .qt').innerHTML));await ticket(page,[true]);}
  assert.notDeepEqual(fragen2.slice().sort(),fragen1.slice().sort(),'mindestens eine andere Frage');
  assert.equal(await page.locator('.checkin').count(),1);
  await ctx.close();
});
