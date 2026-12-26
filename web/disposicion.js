// Dónde va cada ficha en el lienzo. Si añades gente, dale también su sitio aquí.
{
const {P,FAM}=globalThis.X,A=FAM.arus,G=FAM.gomez;
const AZ='#1d5a78',VE='#4c7638',CI='#7b3f72',OC='#a35c16',PL='#6d2a45',GR='#7d7169';
const W=k=>P[k].abu?320:P[k].viv?172:P[k].f?250:212, H=34, M=150;
// fila(y, [fichas; '~' separa un matrimonio], {i: empieza aquí} o {x: centrado aquí} o {m:[a,b], x})
const hoja=()=>{const pos={},z=k=>[pos[k][0]-W(k)/2,pos[k][0]+W(k)/2];
 const o={pos,izq:ks=>Math.min(...ks.map(k=>z(k)[0])),der:ks=>Math.max(...ks.map(k=>z(k)[1])),cen:ks=>(o.izq(ks)+o.der(ks))/2,med:(a,b)=>(z(a)[1]+z(b)[0])/2,
  fila(y,t,an){let x=0,g=0;const ks=[];for(const q of t){if(q==='~'){g=M;continue}if(typeof q==='number'){g=q;continue}if(ks.length)x+=g||H;g=0;pos[q]=[x+W(q)/2,y];x+=W(q);ks.push(q)}
   const d=an.i!=null?an.i-o.izq(ks):an.x-(an.m?o.med(...an.m):o.cen(an.k||ks));ks.forEach(k=>pos[k][0]=Math.round(pos[k][0]+d));return ks}};return o};

{ // RAMA DEL PADRE: Arús y Castillo
const o=hoja(),r=[480,900,1340,1780];
o.fila(r[0],['bis1','~','bis2',240,'bis3','~','bis4'],{i:60});
o.fila(r[1],['luisA','aurelio','anaMaria','abuelo1','~','abuela1','lina'],{m:['abuelo1','abuela1'],x:(o.med('bis1','bis2')+o.med('bis3','bis4'))/2});
o.fila(r[2],['monica','david','javier','~','anaM'],{k:['monica','david','javier'],x:o.cen(['abuelo1','abuela1'])});
o.fila(r[3],['carla','pablo'],{x:o.med('javier','anaM')});
A.pos=o.pos;A.mundo=[0,r[3]+560];
A.eras=[[r[0]-20,'Los bisabuelos'],[r[1]-20,'Los abuelos'],[r[2]-20,'Los padres'],[r[3]-20,'Carla y Pablo']];
A.grupos=[[o.med('bis1','bis2'),r[0]-96,'Los Arús',PL],[o.med('bis3','bis4'),r[0]-96,'Los Castillo',AZ]];
A.panel=[[['bis1','bis2'],PL,'Los padres de Francisco'],[['bis3','bis4'],AZ,'Los padres de Concepción'],
 [['luisA','aurelio','anaMaria','abuelo1'],PL,'Los hermanos Arús Rodríguez'],[['abuela1','lina'],AZ,'Las hermanas Castillo Cervera'],
 [['monica','david','javier'],PL,'Los hermanos Arús Castillo'],[['carla','pablo'],PL,'']];
A.col={};for(const [ks,q] of A.panel)ks.forEach(k=>A.col[k]??=q);A.col.anaM=VE;
A.lin=[['bis1+bis2','abuelo1',1],['bis1+bis2','aurelio',1],['bis1+bis2','anaMaria',1],['bis3+bis4','abuela1',1],['bis3+bis4','lina',1],
 ['abuelo1+abuela1','javier',1],['abuelo1+abuela1','monica',1],['abuelo1+abuela1','david',1],['javier+anaM','carla',1],['javier+anaM','pablo',1]];
A.bodas=[['bis1','bis2',1],['bis3','bis4',1],['abuelo1','abuela1',1],['javier','anaM',1]];
A.centro=[o.med('javier','anaM'),r[2]+180];
A.ir=[['Los padres',o.med('javier','anaM'),r[2]+180],['Los abuelos',o.med('abuelo1','abuela1'),r[1]+180],['Los Arús',o.med('bis1','bis2'),r[0]+160],['Los Castillo',o.med('bis3','bis4'),r[0]+160],['Carla y Pablo',o.med('carla','pablo'),r[3]+160]];
}
{ // RAMA DE LA MADRE: Gómez y Navarro
const o=hoja(),r=[480,900,1340,1780];
o.fila(r[0],['bis5','~','bis6',240,'bis7','~','bis8'],{i:60});
o.fila(r[1],['dionisio','abuelo2','~','abuela2'],{m:['abuelo2','abuela2'],x:(o.med('bis5','bis6')+o.med('bis7','bis8'))/2});
o.fila(r[2],['mangeles','anaM','~','javier'],{k:['mangeles','anaM'],x:o.cen(['abuelo2','abuela2'])});
o.fila(r[3],['carla','pablo'],{x:o.med('anaM','javier')});
G.pos=o.pos;G.mundo=[0,r[3]+560];
G.eras=[[r[0]-20,'Los bisabuelos'],[r[1]-20,'Los abuelos'],[r[2]-20,'Los padres'],[r[3]-20,'Carla y Pablo']];
G.grupos=[[o.med('bis5','bis6'),r[0]-96,'Los Gómez',OC],[o.med('bis7','bis8'),r[0]-96,'Los Navarro',VE]];
G.panel=[[['bis5','bis6'],OC,'Los padres de Felipe'],[['bis7','bis8'],VE,'Los padres de Ángeles'],
 [['dionisio','abuelo2'],OC,'Los hermanos Gómez Martínez'],[['abuela2'],VE,''],
 [['mangeles','anaM'],OC,'Las hermanas Gómez Navarro'],[['carla','pablo'],OC,'']];
G.col={};for(const [ks,q] of G.panel)ks.forEach(k=>G.col[k]??=q);G.col.javier=PL;
G.lin=[['bis5+bis6','abuelo2',1],['bis5+bis6','dionisio',1],['bis7+bis8','abuela2',1],
 ['abuelo2+abuela2','anaM',1],['abuelo2+abuela2','mangeles',1],['anaM+javier','carla',1],['anaM+javier','pablo',1]];
G.bodas=[['bis5','bis6',1],['bis7','bis8',1],['abuelo2','abuela2',1],['anaM','javier',1]];
G.centro=[o.med('anaM','javier'),r[2]+180];
G.ir=[['Los padres',o.med('anaM','javier'),r[2]+180],['Los abuelos',o.med('abuelo2','abuela2'),r[1]+180],['Los Gómez',o.med('bis5','bis6'),r[0]+160],['Los Navarro',o.med('bis7','bis8'),r[0]+160],['Carla y Pablo',o.med('carla','pablo'),r[3]+160]];
}

// El lienzo se ajusta solo: deja un margen a los lados y nadie se sale.
for(const F of [A,G]){
 const W=k=>P[k].abu?320:P[k].viv?172:P[k].f?250:212, M=200;
 const ks=Object.keys(F.pos), izq=Math.min(...ks.map(k=>F.pos[k][0]-W(k)/2));
 const d=Math.round(M-izq);
 if(d) for(const k of ks)F.pos[k][0]+=d;
 if(d) for(const g of F.grupos)g[0]+=d;
 if(d) for(const x of F.ir)x[1]+=d;
 if(d) F.centro[0]+=d;
 F.mundo[0]=Math.round(Math.max(...ks.map(k=>F.pos[k][0]+W(k)/2))+M);
}
}
