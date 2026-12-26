// Web familiar: las páginas, cada una detrás de una dirección secreta. Todo lo demás responde vacío.
// Variables de entorno: UPLOAD_KEY (clave para subir), DATA_DIR, y SITIOS, que es
// "direccionsecreta1:rama1,direccionsecreta2:rama2". Las ramas son las carpetas de web/publicado.
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const ROOT=process.env.DATA_DIR||'/data',KEY=process.env.UPLOAD_KEY||'';
const SITES=Object.fromEntries((process.env.SITIOS||'').split(',').filter(Boolean).map(x=>x.split(':')).filter(([a,b])=>a&&b));
const RAMAS=[...new Set(Object.values(SITES))];
const T={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
const H={'X-Robots-Tag':'noindex, nofollow, noarchive, noimageindex','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'};
const no=(r,c=404)=>{r.writeHead(c,H);r.end()};
const okKey=k=>{const a=crypto.createHash('sha256').update(String(k||'')).digest(),b=crypto.createHash('sha256').update(KEY).digest();return KEY.length>30&&crypto.timingSafeEqual(a,b)};
http.createServer((q,r)=>{
  let p;try{p=decodeURIComponent(new URL(q.url,'http://x').pathname)}catch{return no(r,400)}
  if(p==='/robots.txt'){r.writeHead(200,{...H,'Content-Type':'text/plain'});return r.end('User-agent: *\nDisallow: /\n')}
  const seg=p.split('/').slice(1);
  if(q.method==='PUT'){
    if(!okKey(q.headers['x-upload-key']))return no(r);
    const m=p.match(/^\/_put\/([\w-]+)\/((?:(?:img|src)\/)?[\w.-]+\.(?:html|css|js|jpg|png|svg))$/);if(!m||!RAMAS.includes(m[1]))return no(r,400);
    const f=path.join(ROOT,m[1],m[2]),tmp=f+'.'+crypto.randomUUID();fs.mkdirSync(path.dirname(f),{recursive:true});
    let n=0;const w=fs.createWriteStream(tmp);
    q.on('data',d=>{n+=d.length;if(n>2e7)q.destroy()});q.pipe(w);
    q.on('close',()=>{if(!q.complete)fs.rm(tmp,{force:true},()=>{})});
    w.on('error',()=>no(r,500));w.on('finish',()=>fs.rename(tmp,f,e=>{if(e)return no(r,500);r.writeHead(200,H);r.end(String(n))}));return;
  }
  if(q.method!=='GET'&&q.method!=='HEAD')return no(r,405);
  const site=seg[0].length>12&&Object.hasOwn(SITES,seg[0])?SITES[seg[0]]:null;if(!site)return no(r);
  if(seg.length===1){r.writeHead(301,{...H,Location:p+'/'});return r.end()}
  const rel=seg.slice(1).join('/')||'index.html';
  if(!/^(?:(?:img|src)\/)?[\w.-]+\.\w+$/.test(rel))return no(r);
  const f=path.join(ROOT,site,rel);
  fs.stat(f,(e,s)=>{if(e||!s.isFile())return no(r);
    const tag=`"${s.size.toString(36)}-${Math.round(s.mtimeMs).toString(36)}"`,x=path.extname(f);
    const h={...H,ETag:tag,'Content-Type':T[x]||'application/octet-stream','Cache-Control':x==='.jpg'||x==='.png'?'private, max-age=86400':'no-cache'};
    if(q.headers['if-none-match']===tag){r.writeHead(304,h);return r.end()}
    r.writeHead(200,{...h,'Content-Length':s.size});if(q.method==='HEAD')return r.end();fs.createReadStream(f).on('error',()=>r.destroy()).pipe(r)});
}).listen(process.env.PORT||8080,'0.0.0.0');
