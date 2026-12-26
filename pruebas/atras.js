// El botón Atrás del móvil cierra lo que hay encima, de una en una, y no se sale de la página
const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:800}});
await p.goto(`file://${__dirname}/../web/publicado/arus/index.html`,{waitUntil:'domcontentloaded'});
await p.waitForTimeout(2200);
const E=()=>p.evaluate(()=>[document.querySelector('#ficha').open,document.querySelector('#foto').open].join());
const r=[];
await p.evaluate(()=>document.querySelector('#mundo .per').click());await p.waitForTimeout(300);
r.push(await E());                                   // ficha abierta
await p.evaluate(()=>{const x=document.querySelector('#ficha [data-s]');if(x)x.click()});await p.waitForTimeout(300);
r.push(await E());                                   // y la fuente encima
while(/true/.test(await E())){await p.goBack();await p.waitForTimeout(300);r.push(await E())}  // cada Atrás cierra una
const sigue=p.url().includes('/arus/');
const ok=r[0]==='true,false'&&r.at(-1)==='false,false'&&r.length>=2&&sigue;
console.log(ok?'BIEN':'MAL','atrás',r.join(' | '),sigue?'':'(se salió de la página)');
await b.close()})()
