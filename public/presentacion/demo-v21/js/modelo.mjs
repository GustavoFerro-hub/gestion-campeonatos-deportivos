export const slotIds=(n)=>Array.from({length:n},(_,i)=>String(i+1).padStart(2,'0'));
export const EQUIPO_ID=/^(0[1-9]|1[0-9]|2[0-4])$/;
export const CALENDARIOS=['clasico','liga24','doble24'];
export function maxEquipos(m='clasico'){if(!CALENDARIOS.includes(m))throw Error('Formato inválido.');return m==='clasico'?16:24;}
export function maxFechas(m='clasico'){return maxEquipos(m)===16?15:m==='doble24'?46:23;}
export function clavePartido(local,visitante){return local<visitante?local+'-'+visitante:visitante+'-'+local+'-v';}
export function fixture(equipos,modo='clasico',compacto=false){
 if(compacto)return fixtureCompacto(equipos,modo);
 const n=maxEquipos(modo),rondas=n-1;
 const ids=equipos.map(e=>e.id).sort();
 if(ids.length<2||ids.length>n||new Set(ids).size!==ids.length||ids.some(i=>!EQUIPO_ID.test(i)||+i>n))throw Error(`Se necesitan de 2 a ${n} equipos válidos.`);
 const r=[];
 for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
  const local=ids[i],visitante=ids[j];
  const fecha=+visitante===n?+local:((n/2)*(+local + +visitante-2))%rondas+1;
  r.push({id:clavePartido(local,visitante),local,visitante,fecha,jugado:false,gl:0,gv:0,revision:1});
  if(modo==='doble24')r.push({id:clavePartido(visitante,local),local:visitante,visitante:local,fecha:fecha+rondas,jugado:false,gl:0,gv:0,revision:1});
 }
 r.sort((a,b)=>a.fecha-b.fecha||a.id.localeCompare(b.id));
 return r;
}
export function tabla(equipos,partidos){
 const t=new Map(equipos.map(e=>[e.id,{id:e.id,nombre:e.nombre,pj:0,pg:0,pe:0,pp:0,gf:0,gc:0,pts:0,dg:0}]));
 const vistos=new Set();
 for(const p of partidos){
  if(vistos.has(p.id)||p.local===p.visitante||!EQUIPO_ID.test(p.local)||!EQUIPO_ID.test(p.visitante)||p.id!==clavePartido(p.local,p.visitante)||!t.has(p.local)||!t.has(p.visitante)||!Number.isInteger(p.gl)||!Number.isInteger(p.gv)||p.gl<0||p.gv<0||p.gl>99||p.gv>99||typeof p.jugado!=='boolean')throw Error('Partido inválido.');
  vistos.add(p.id);if(!p.jugado)continue;
  const a=t.get(p.local),b=t.get(p.visitante);a.pj++;b.pj++;a.gf+=p.gl;a.gc+=p.gv;b.gf+=p.gv;b.gc+=p.gl;
  if(p.gl===p.gv){a.pe++;b.pe++;a.pts++;b.pts++;}else{const [g,d]=p.gl>p.gv?[a,b]:[b,a];g.pg++;d.pp++;g.pts+=3;}
 }
 return [...t.values()].map(x=>({...x,dg:x.gf-x.gc})).sort((a,b)=>b.pts-a.pts||b.dg-a.dg||b.gf-a.gf||a.nombre.localeCompare(b.nombre,'es')||a.id.localeCompare(b.id));
}
export function entero(v,min,max){if(typeof v!=='string'||!/^\d+$/.test(v)||!Number.isSafeInteger(+v)||+v<min||+v>max)throw Error('Número fuera de rango.');return +v;}
export function nombre(v,max){if(typeof v!=='string'||!v.trim()||v.trim().length>max||/[\r\n]/.test(v)||/\d{7,}|@/.test(v))throw Error('Texto inválido. No incluyas datos personales.');return v.trim();}
// V2: calendario compacto. Conserva el ID canónico de cada partido y el formato de ida/vuelta.
// La versión se decide al cerrar equipos, mediante un documento exclusivo del servidor.
export function fixtureCompacto(equipos,modo='clasico'){
 const n=maxEquipos(modo),ids=equipos.map(e=>e.id).sort();
 if(ids.length<2||ids.length>n||new Set(ids).size!==ids.length||ids.some(i=>!EQUIPO_ID.test(i)||+i>n))throw Error(`Se necesitan de 2 a ${n} equipos válidos.`);
 const rot=[...ids];if(rot.length%2)rot.push(null);const rondas=rot.length-1,r=[];
 for(let fecha=1;fecha<=rondas;fecha++){
  for(let j=0;j<rot.length/2;j++){
   const a=rot[j],b=rot[rot.length-1-j];if(a===null||b===null)continue;
   const [local,visitante]=[a,b].sort();
   const p={id:clavePartido(local,visitante),local,visitante,fecha,jugado:false,gl:0,gv:0,revision:1};r.push(p);
   if(modo==='doble24')r.push({...p,id:clavePartido(visitante,local),local:visitante,visitante:local,fecha:fecha+rondas});
  }
  rot.splice(1,0,rot.pop());
 }
 return r.sort((a,b)=>a.fecha-b.fecha||a.id.localeCompare(b.id));
}
export function calendarioCompacto(equipos,modo){const partidos=fixtureCompacto(equipos,modo);return {version:2,maxFecha:Math.max(...partidos.map(p=>p.fecha)),fechas:Object.fromEntries(partidos.map(p=>[p.id,p.fecha]))};}
