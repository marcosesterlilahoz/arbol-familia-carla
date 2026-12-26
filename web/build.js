const fs=require('fs'),R=__dirname+'/';
// El orden está en orden.json: lo que se lee después manda sobre lo anterior.
const ORDEN=JSON.parse(fs.readFileSync(R+'orden.json','utf8'));
(0,eval)(ORDEN.map(f=>{if(!fs.existsSync(R+f))throw new Error('falta '+f+' (está en orden.json)');return fs.readFileSync(R+f,'utf8')}).join('\n'));
const {SRC,P,FAM}=globalThis.X;
const META=JSON.parse(fs.readFileSync(R+'paginas.json','utf8'));
const FECHA=new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric'}).format(new Date());
for(const k in FAM){const F=FAM[k],M=META[k],D=R+'publicado/'+k+'/';fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D+'img',{recursive:true});fs.mkdirSync(D+'src',{recursive:true});
 const ps=new Set(),q=[...Object.keys(F.pos),...(F.linaje?.l.map(x=>x[3]).filter(x=>x[0]!=='=')||[])];
 while(q.length){const i=q.pop();if(ps.has(i))continue;if(!P[i])throw'P '+i;ps.add(i)}
 const Q=Object.fromEntries([...ps].map(i=>[i,{...P[i],r:(P[i].r||[]).filter(x=>ps.has(x[1]))}]));
 const ss=new Set([...F.fuentes,...F.caps.flatMap(c=>c.s),...(F.calle?.s||[]),...(F.linaje?.l.map(x=>x[3]).filter(x=>x[0]==='=').map(x=>x.slice(1))||[])]);ps.forEach(i=>(P[i].s||[]).forEach(x=>ss.add(x)));
 const im=new Set([M.img,F.foto,...F.album.map(a=>a.f),...F.caps.map(c=>c.img),...F.tiempo.map(t=>t.i)]);ps.forEach(i=>[P[i].f,P[i].img,...(P[i].g||[])].forEach(x=>x&&im.add(x)));
 const pick=(o,s)=>Object.fromEntries([...s].map(x=>{if(!o[x])throw k+' falta '+x;return[x,o[x]]}));
 fs.writeFileSync(D+'datos.js','// Contenido de la página: personas, fuentes, historia, tiempo y álbum\nconst P='+JSON.stringify(Q,null,1)+';\nconst SRC='+JSON.stringify(pick(SRC,ss),null,1)+';\nconst F='+JSON.stringify(F,null,1)+';\n');
 [...im].filter(Boolean).forEach(x=>fs.copyFileSync(R+`img/${x}.jpg`,D+`img/${x}.jpg`));
 const mi=new Set([...F.album.map(a=>a.f)]);ps.forEach(i=>[P[i].f,...(P[i].g||[])].forEach(x=>x&&mi.add(x)));fs.mkdirSync(R+'mini',{recursive:true});
 for(const x of mi){const o=R+`mini/${x}.jpg`,g=R+`img/${x}.jpg`;if(!fs.existsSync(o)||fs.statSync(o).mtimeMs<fs.statSync(g).mtimeMs)require('child_process').execFileSync('convert',[g,'-resize','520x520>','-strip','-quality','78',o]);fs.copyFileSync(o,D+`img/${x}.m.jpg`)}
[...ss].forEach(x=>SRC[x].img&&fs.copyFileSync(R+`src/${SRC[x].img}.jpg`,D+`src/${SRC[x].img}.jpg`));
 fs.copyFileSync(R+'estilo.css',D+'estilo.css');fs.copyFileSync(R+'app.js',D+'app.js');
 fs.writeFileSync(D+'index.html',fs.readFileSync(R+'plantilla.html','utf8').replace(/\{\{(\w+)\}\}/g,(_,x)=>({t:M.t,s:M.s,img:M.img,alt:M.alt,cl:F.clase,p:F.pueblo,fecha:FECHA,otra:M.otra||'../',otrat:M.otrat||'La otra rama'})[x]));
 console.log(k,ps.size,'personas',ss.size,'fuentes',F.album.length,'fotos',fs.readdirSync(D+'img').length+fs.readdirSync(D+'src').length+4,'archivos')}
fs.copyFileSync(__dirname+'/publicado_index.html',__dirname+'/publicado/index.html');
