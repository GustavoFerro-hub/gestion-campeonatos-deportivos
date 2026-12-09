// Motor deportivo de ensayo, sin datos privados ni acceso a Firebase.
import {fixture,tabla,slotIds,nombre,clavePartido} from './modelo.mjs';
const fail=s=>{throw Error(s);};
export function equiposFicticios(n){if(!Number.isInteger(n)||n<2||n>24)fail('Se requieren 2 a 24 equipos.');return slotIds(n).map((id,i)=>({id,nombre:`Equipo ${i+1}`}));}
export function configurar(equipos,c){
 if(!Array.isArray(equipos)||equipos.length<2||equipos.length>24||new Set(equipos.map(x=>x.id)).size!==equipos.length)fail('Equipos inválidos.');
 const eq=equipos.map(x=>({id:x.id,nombre:nombre(x.nombre,60)}));fixture(eq,'liga24');
 if(!['liga','grupos','copa'].includes(c.inicio)||!['fin','grupos','copa'].includes(c.siguiente)||!['cero','todos','mitad'].includes(c.arrastre)||typeof c.doble!=='boolean'||typeof c.copaDoble!=='boolean'||typeof c.finalCopa!=='boolean')fail('Configuración inválida.');
 if(c.inicio==='copa'&&c.siguiente!=='fin'||c.inicio==='grupos'&&c.siguiente!=='fin'||c.siguiente!=='grupos'&&c.inicio!=='grupos'&&c.finalCopa)fail('Combinación inválida.');
 const N=eq.length, C=c.inicio==='liga'&&c.siguiente!=='fin'?c.clasificados:N;
 if(!Number.isInteger(C)||C<2||C>N)fail('Cantidad de clasificados inválida.');
 if(c.inicio==='grupos'||c.siguiente==='grupos'){
  if(!Number.isInteger(c.grupos)||c.grupos<2||C%c.grupos||C/c.grupos<2)fail('Los grupos deben tener igual cantidad de al menos dos equipos.');
  if(c.finalCopa&&(!Number.isInteger(c.pasan)||c.pasan<1||c.pasan>C/c.grupos))fail('Clasificados por grupo inválidos.');
 }
 if(c.dobleGrupos!==undefined&&typeof c.dobleGrupos!=='boolean'||c.tercerPuesto!==undefined&&typeof c.tercerPuesto!=='boolean')fail('Opciones inválidas.');
 const config={...c,clasificados:C,dobleGrupos:c.dobleGrupos??c.doble,tercerPuesto:c.tercerPuesto??false};
 const estado={config,equipos:eq,fases:[],campeon:null};
 estado.fases.push(c.inicio==='liga'?liga(eq,c.doble):c.inicio==='grupos'?grupos(eq,config):copa(eq,config));return estado;
}
function liga(eq,doble){return {tipo:'liga',equipos:eq,partidos:fixture(eq,doble?'doble24':'liga24'),cerrada:false};}
// Calendario compacto del laboratorio: fechas consecutivas aun con IDs salteados.
function fixtureGrupo(es,doble){
 const ids=es.map(e=>e.id);if(ids.length%2)ids.push(null);const ps=[],n=ids.length;
 for(let f=1;f<n;f++){for(let j=0;j<n/2;j++){let a=ids[j],b=ids[n-1-j];if(!a||!b)continue;if((f+j)%2===0)[a,b]=[b,a];const p={id:clavePartido(a,b),local:a,visitante:b,fecha:f,jugado:false,gl:0,gv:0,revision:1};ps.push(p);if(doble)ps.push({...p,id:clavePartido(b,a),local:b,visitante:a,fecha:f+n-1});}ids.splice(1,0,ids.pop());}return ps.sort((a,b)=>a.fecha-b.fecha||a.id.localeCompare(b.id));
}
function grupos(orden,c){
 const g=Array.from({length:c.grupos},()=>[]);
 orden.forEach((e,i)=>{const k=Math.floor(i/g.length)%2?g.length-1-i%g.length:i%g.length;g[k].push(e);});
 return {tipo:'grupos',cerrada:false,grupos:g.map((es,i)=>({nombre:String.fromCharCode(65+i),equipos:es,partidos:fixtureGrupo(es,c.dobleGrupos)}))};
}
function copa(eq,c){return {tipo:'copa',cerrada:false,rondas:[ronda(eq,c.copaDoble,true)]};}
function ronda(eq,doble,primera){
 const n=eq.length,cap=2**Math.ceil(Math.log2(n)),libres=primera?cap-n:0,bye=eq.slice(0,libres),juegan=eq.slice(libres),llaves=[];
 for(let i=0;i<juegan.length/2;i++){
  const local=juegan[i],visitante=juegan[juegan.length-1-i];
  llaves.push({local,visitante,ida:null,vuelta:null,penales:null,doble});
 }
 return {nombre:n===2?'Final':cap===4?'Semifinal':cap===8?'Cuartos de final':cap===16?'Octavos de final':'Ronda de '+cap,libres:bye,llaves};
}
const ordenTabla=(a,b)=>b.pts-a.pts||b.dg-a.dg||b.gf-a.gf||a.nombre.localeCompare(b.nombre,'es',{numeric:true})||a.id.localeCompare(b.id);
export function posiciones(f){if(f.tipo==='liga')return tabla(f.equipos,f.partidos).sort(ordenTabla);if(f.tipo!=='grupos')fail('La copa no tiene tabla.');return f.grupos.map(g=>({nombre:g.nombre,filas:tabla(g.equipos,g.partidos).map(e=>({...e,arrastre:g.equipos.find(x=>x.id===e.id).arrastre||0})).map(e=>({...e,pts:e.pts+e.arrastre})).sort(ordenTabla)}));}
function empate(a,b){return a&&b&&a.pts===b.pts&&a.dg===b.dg&&a.gf===b.gf;}
function clasificar(filas,n,confirmar){if(n<filas.length&&empate(filas[n-1],filas[n])&&!confirmar)fail('Empate en el corte: confirmá el orden provisional de la tabla o resolvelo antes de avanzar.');return filas.slice(0,n);}
function terminado(ps){return ps.every(p=>p.jugado);}
function marcador(v){if(!Array.isArray(v)||v.length!==2||!v.every(x=>Number.isInteger(x)&&x>=0&&x<=99))fail('Marcador inválido.');return v;}
export function resultado(f,id,gl,gv,grupo){if(f.cerrada||f.tipo==='copa')fail('Fase cerrada o no válida.');marcador([gl,gv]);const ps=f.tipo==='liga'?f.partidos:f.grupos.find(g=>g.nombre===grupo)?.partidos;const p=ps?.find(x=>x.id===id);if(!p)fail('Partido inexistente.');Object.assign(p,{jugado:true,gl,gv});}
export function resultadoCopa(f,i,ida,vuelta=null,penales=null){if(f.tipo!=='copa'||f.cerrada)fail('Copa cerrada.');const r=f.rondas.at(-1),l=i==='tercero'?r.tercerPuesto:r.llaves[i];if(!l)fail('Llave inexistente.');marcador(ida);if(l.doble)marcador(vuelta);else if(vuelta!==null)fail('Esta llave es de partido único.');const a=ida[0]+(vuelta?.[1]||0),b=ida[1]+(vuelta?.[0]||0);if(a===b){marcador(penales);if(penales[0]===penales[1])fail('Los penales deben definir un ganador.');}else if(penales!==null)fail('No corresponden penales.');Object.assign(l,{ida,vuelta,penales});}
function ganador(l){if(!l.ida||l.doble&&!l.vuelta)fail('Hay llaves pendientes.');const a=l.ida[0]+(l.vuelta?.[1]||0),b=l.ida[1]+(l.vuelta?.[0]||0);return (a===b?l.penales[0]>l.penales[1]:a>b)?l.local:l.visitante;}
export function avanzar(s,confirmar=false){
 const f=s.fases.at(-1),c=s.config;if(f.cerrada||s.campeon)fail('Campeonato cerrado.');
 if(f.tipo==='copa'){
  const r=f.rondas.at(-1),orden=[...r.libres,...r.llaves.map(ganador)];if(orden.length===1){const tercero=r.tercerPuesto?ganador(r.tercerPuesto):null;s.campeon=orden[0];if(tercero)s.tercero=tercero;f.cerrada=true;}else{const nueva=ronda(orden,c.copaDoble,false);if(c.tercerPuesto&&r.llaves.length===2&&orden.length===2){const perdedores=r.llaves.map((l,i)=>orden[i].id===l.local.id?l.visitante:l.local);nueva.tercerPuesto={local:perdedores[0],visitante:perdedores[1],ida:null,vuelta:null,penales:null,doble:false};}f.rondas.push(nueva);}return s;
 }
 if(f.tipo==='liga'){
  if(!terminado(f.partidos))fail('Hay partidos pendientes.');const filas=posiciones(f);
  const orden=clasificar(filas,c.siguiente==='fin'?1:c.clasificados,confirmar);
  if(c.siguiente==='fin')s.campeon=orden[0];else if(c.siguiente==='copa')s.fases.push(copa(orden,c));else s.fases.push(grupos(orden.map(e=>({id:e.id,nombre:e.nombre,arrastre:c.arrastre==='todos'?e.pts:c.arrastre==='mitad'?Math.floor(e.pts/2):0})),c));f.cerrada=true;return s;
 }
 if(f.grupos.some(g=>!terminado(g.partidos)))fail('Hay partidos pendientes en grupos.');
 const tablas=posiciones(f);if(!c.finalCopa){f.cerrada=true;return s;}
 const orden=[];for(let p=0;p<c.pasan;p++)for(const g of tablas){const z=clasificar(g.filas,c.pasan,confirmar);orden.push(z[p]);}
 s.fases.push(copa(orden,c));f.cerrada=true;return s;
}
