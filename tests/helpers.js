// Gemeinsame Helfer für die Browser-Tests (Playwright + node:test)
const path=require('path');
const {chromium}=require('playwright');
const URL_BASE='file://'+path.resolve(__dirname,'..','index.html');

// Reproduzierbarer Zufall: Math.random wird vor dem Laden der Seite durch einen Generator mit Startwert ersetzt.
const seedScript=seed=>`(()=>{let a=${seed}>>>0;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})();`;

async function launch(){
  const opts=process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{};
  return chromium.launch(opts);
}
// Öffnet den Lernpfad. query z. B. '?wpfg=23'; seed setzt Math.random reproduzierbar.
async function open(browser,{query='?wpfg=23',seed=null,context=null,viewport=null}={}){
  const ctx=context||await browser.newContext(viewport?{viewport}:{});
  const page=await ctx.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  if(seed!=null)await page.addInitScript(seedScript(seed));
  await page.goto(URL_BASE+query);
  page.errors=errors;
  return {ctx,page};
}
module.exports={launch,open,URL_BASE,seedScript};
