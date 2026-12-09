// Motor de fases oficiales para ensayo con validador local. Sin SDK ni datos de identidad.
import {fixture,tabla,nombre} from '../public/js/modelo.mjs';
const err=m=>{throw Error(m)}, int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b, bool=x=>typeof x==='boolean';
const id=x=>/^(0[1-9]|1[0-9]|2[0-4])$/.test(x), clone=x=>JSON.parse(JSON.stringify(x));
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
export const COPAS=['Oro','Plata','Bronce'];
const CRIT=['dg','gf','pg'];
export function validarConfig(c,n){
 if(!keys(c,['modo','clasificados','grupos','pasan','terceros','arrastre','sorteo','criterios','cupos','dobleGrupos','dobleCopa','finalUnica','tercerPuesto'])||!['copas','grupos'].includes(c.modo)||!int(c.clasificados,2,n)||!['cero','mitad','todos'].includes(c.arrastre)||!['serpiente','sorteo','manual'].includes(c.sorteo)||!Array.isArray(c.criterios)||c.criterios.length!==3||new Set(c.criterios).size!==3||!c.criterios.every(x=>CRIT.includes(x))||!Array.isArray(c.cupos)||c.cupos.length!==3||!c.cupos.every(x=>x===0||int(x,2,24))||!['dobleGrupos','dobleCopa','finalUnica','tercerPuesto'].every(k=>bool(c[k])))err('Configuración inválida.');
 if(c.modo==='grupos'){
  if(!int(c.grupos,2,12)||c.clasificados%c.grupos||c.clasificados/c.grupos<2||!int(c.pasan,1,c.clasificados/c.grupos)||!int(c.terceros,0,c.grupos)||c.terceros>0&&(c.pasan!==2||c.clasificados/c.grupos<3))err('Grupos o mejores terceros incompatibles.');
  if(c.cupos.reduce((a,b)=>a+b,0)!==c.grupos*c.pasan+c.terceros)err('Los cupos de copa deben sumar los clasificados de grupos.');
 }else if(c.grupos!==0||c.pasan!==0||c.terceros!==0||c.arrastre!=='cero'||c.dobleGrupos||c.cupos.reduce((a,b)=>a+b,0)!==c.clasificados)err('Los cupos deben sumar los clasificados de liga.');
 if(!c.cupos[0])err('Se requiere una Copa de Oro.');return clone(c);
}
// Puntos siempre primero. Ante empate exacto, el administrador debe registrar un orden explícito.
function ordenar(filas,c,orden=[]){
 if(!Array.isArray(orden)||orden.some(x=>!id(x))||new Set(orden).size!==orden.length)err('Orden de desempate inválido.');
 const cmp=(a,b)=>b.pts-a.pts||c.criterios.reduce((r,k)=>r||b[k]-a[k],0), m=new Map(orden.map((v,i)=>[v,i]));
 const f=[...filas].sort((a,b)=>cmp(a,b)||(m.get(a.id)??999)-(m.get(b.id)??999)||a.id.localeCompare(b.id));
 for(let i=1;i<f.length;i++)if(cmp(f[i-1],f[i])===0&&(!m.has(f[i-1].id)||!m.has(f[i].id)))err('Empate deportivo entre '+f[i-1].id+' y '+f[i].id+'. Indicá los IDs en orden de desempate, según el reglamento.');
 return f;
}
export function verificarLiga(eq,ps,cal,compacto=false){
 if(!Array.isArray(eq)||!Array.isArray(ps))err('Liga inválida.');const e=eq.map(x=>({id:x.id,nombre:nombre(x.nombre,60)}));const expected=fixture(e,cal,compacto),m=new Map(ps.map(p=>[p.id,p]));
 if(m.size!==ps.length||m.size!==expected.length||expected.some(p=>{const r=m.get(p.id);return !r||r.local!==p.local||r.visitante!==p.visitante||r.fecha!==p.fecha||r.jugado!==true||!int(r.gl,0,99)||!int(r.gv,0,99);}))err('La liga inicial debe estar completa, sin partidos pendientes o duplicados.');
 return {equipos:e,partidos:expected.map(p=>({...p,gl:m.get(p.id).gl,gv:m.get(p.id).gv,jugado:true})),tabla:tabla(e,ps)};
}
function crearPartido(id,local,visitante,fecha,extra={}){return {id,local,visitante,fecha,jugado:false,gl:0,gv:0,...extra};}
function grupos(s,rank,manual,aleatorio){
 const c=s.config,g=Array.from({length:c.grupos},()=>[]),map=new Map(rank.map(x=>[x.id,x]));
 if(c.sorteo==='manual'){
  if(!Array.isArray(manual)||manual.length!==g.length||manual.some(x=>!Array.isArray(x)||x.length!==rank.length/g.length)||new Set(manual.flat()).size!==rank.length||manual.flat().some(x=>!map.has(x)))err('Cada clasificado debe figurar una sola vez en grupos iguales.');
  manual.forEach((a,i)=>g[i].push(...a.map(x=>map.get(x))));
 }else{
  let r=[...rank];if(c.sorteo==='sorteo'){
   if(!Array.isArray(aleatorio))err('Sorteo no válido.');const a=aleatorio.filter(x=>map.has(x));if(a.length!==r.length||new Set(a).size!==r.length)err('Sorteo no válido.');r=a.map(x=>map.get(x));
  }
  r.forEach((e,i)=>g[Math.floor(i/g.length)%2?g.length-1-i%g.length:i%g.length].push(e));
 }
 s.grupos=g.map((r,i)=>({id:'G'+(i+1),equipos:r.map(x=>({id:x.id,nombre:x.nombre,arrastre:c.arrastre==='todos'?x.pts:c.arrastre==='mitad'?Math.floor(x.pts/2):0})),partidos:[]}));
 let fin=s.fecha;for(const x of s.grupos){const ids=x.equipos.map(e=>e.id);if(ids.length%2)ids.push(null);const n=ids.length;
 for(let f=1;f<n;f++){for(let j=0;j<n/2;j++){let a=ids[j],b=ids[n-1-j];if(!a||!b)continue;if((f+j)%2===0)[a,b]=[b,a];const extra={grupo:x.id};x.partidos.push(crearPartido(`${x.id}-${a}-${b}`,a,b,s.fecha+f,extra));if(c.dobleGrupos)x.partidos.push(crearPartido(`${x.id}-${b}-${a}`,b,a,s.fecha+f+n-1,extra));}ids.splice(1,0,ids.pop());}fin=Math.max(fin,...x.partidos.map(p=>p.fecha));}
 s.fecha=fin;s.etapa='grupos';
}
function ronda(copa,ids,c,fecha){const n=ids.length,cap=2**Math.ceil(Math.log2(n)),libres=ids.slice(0,cap-n),rest=ids.slice(cap-n),num=copa.rondas.length+1,doble=c.dobleCopa&&!(n===2&&c.finalUnica),llaves=[];for(let i=0;i<rest.length/2;i++){
 const a=rest[i],b=rest[rest.length-1-i],k=`C${copa.id}-R${num}-L${i+1}`;llaves.push({id:k,local:a,visitante:b,partidos:[crearPartido(k+'-1',a,b,fecha+1),...(doble?[crearPartido(k+'-2',b,a,fecha+2)]:[])],penales:null});}
 return {numero:num,nombre:n===2?'Final':cap===4?'Semifinales':cap===8?'Cuartos de final':cap===16?'Octavos de final':'Ronda de '+cap,libres,llaves,tercero:null,cerrada:false};}
function iniciarCopas(s,rank){let k=0;s.copas=[];s.config.cupos.forEach((n,i)=>{if(n){const copa={id:i+1,nombre:COPAS[i],rondas:[],campeon:null,tercero:null};copa.rondas.push(ronda(copa,rank.slice(k,k+n).map(x=>x.id),s.config,s.fecha));s.copas.push(copa);}k+=n;});s.etapa='copas';s.fecha=Math.max(s.fecha,...partidosActivos(s).map(x=>x.fecha));}
export function iniciar(eq,ps,cal,config,{orden=[],manual=[],aleatorio=[],compacto=false}={}){
 const liga=verificarLiga(eq,ps,cal,compacto),c=validarConfig(config,eq.length);if(!Array.isArray(orden)||orden.some(x=>!liga.equipos.some(e=>e.id===x)))err('Desempate con equipo ajeno.');liga.tabla=ordenar(liga.tabla,c,orden);const r=liga.tabla.slice(0,c.clasificados);
 const s={version:1,config:c,liga,grupos:[],copas:[],etapa:'liga',fecha:Math.max(...liga.partidos.map(p=>p.fecha)),desempates:[{etapa:'liga',orden:[...orden]}],sanciones:{},revision:1};
 if(c.modo==='grupos')grupos(s,r,manual,aleatorio);else iniciarCopas(s,r);return s;
}
export function tablaGrupo(g){const m=new Map(g.equipos.map(e=>[e.id,e.arrastre]));return tabla(g.equipos,g.partidos.map(p=>({...p,id:p.local<p.visitante?p.local+'-'+p.visitante:p.visitante+'-'+p.local+'-v'}))).map(x=>({...x,arrastre:m.get(x.id),pts:x.pts+m.get(x.id)}));}
export function partidosTodos(s){return [...s.liga.partidos,...s.grupos.flatMap(g=>g.partidos),...s.copas.flatMap(c=>c.rondas.flatMap(r=>[...r.llaves,...(r.tercero?[r.tercero]:[])].flatMap(l=>l.partidos)))];}
export function partidosActivos(s){if(s.etapa==='grupos')return s.grupos.flatMap(g=>g.partidos);if(s.etapa==='copas')return s.copas.filter(c=>!c.campeon).flatMap(c=>{const r=c.rondas.at(-1);return [...r.llaves,...(r.tercero?[r.tercero]:[])].flatMap(l=>l.partidos);});return [];}
function llaveActiva(s,k){for(const c of s.copas.filter(c=>!c.campeon)){const r=c.rondas.at(-1);for(const l of [...r.llaves,...(r.tercero?[r.tercero]:[])])if(l.id===k)return l;}err('Llave cerrada o inexistente.');}
function global(l){if(l.partidos.some(p=>!p.jugado))err('Faltan partidos en la llave.');const [a,b]=l.partidos;return [a.gl+(b?.gv??0),a.gv+(b?.gl??0)];}
function ganador(l){const [a,b]=global(l);if(a===b&&!l.penales)err('Faltan penales de desempate.');return (a===b?l.penales[0]>l.penales[1]:a>b)?l.local:l.visitante;}
export function registrar(s,pid,gl,gv){const p=partidosActivos(s).find(p=>p.id===pid);if(!p||!int(gl,0,99)||!int(gv,0,99))err('Partido cerrado, inexistente o marcador inválido.');Object.assign(p,{gl,gv,jugado:true});if(s.etapa==='copas')for(const c of s.copas.filter(c=>!c.campeon)){const r=c.rondas.at(-1);for(const l of [...r.llaves,...(r.tercero?[r.tercero]:[])])if(l.partidos.includes(p))l.penales=null;}return p;}
export function penales(s,k,a,b){if(!int(a,0,99)||!int(b,0,99)||a===b)err('Los penales deben definir un ganador.');const l=llaveActiva(s,k),[x,y]=global(l);if(x!==y)err('No corresponden penales.');l.penales=[a,b];}
export function avanzar(s,orden=[]){if(s.etapa==='grupos'){
 if(partidosActivos(s).some(p=>!p.jugado))err('Hay partidos pendientes en grupos.');if(!Array.isArray(orden)||orden.some(x=>!s.grupos.some(g=>g.equipos.some(e=>e.id===x))))err('Desempate con equipo ajeno a los grupos.');const t=s.grupos.map(g=>ordenar(tablaGrupo(g),s.config,orden));let rank=[];for(let i=0;i<s.config.pasan;i++)rank.push(...ordenar(t.map(f=>f[i]),s.config,orden));if(s.config.terceros)rank.push(...ordenar(t.map(f=>f[2]),s.config,orden).slice(0,s.config.terceros));s.grupos.forEach((g,i)=>{g.clasificacion=t[i].map(x=>x.id);});s.clasificadosGrupos=rank.map(x=>x.id);s.desempates.push({etapa:'grupos',orden:[...orden]});iniciarCopas(s,rank);return;
 }if(s.etapa!=='copas')err('Competición cerrada.');const activas=s.copas.filter(c=>!c.campeon);const avances=activas.map(c=>{const r=c.rondas.at(-1);return {c,r,ganadores:r.llaves.map(ganador),tercero:r.tercero?ganador(r.tercero):null};});const fecha=s.fecha;
 for(const {c,r,ganadores,tercero} of avances){r.cerrada=true;const ids=[...r.libres,...ganadores];if(ids.length===1){c.campeon=ids[0];c.tercero=tercero;}else{const next=ronda(c,ids,s.config,fecha);if(s.config.tercerPuesto&&ids.length===2&&r.llaves.length===2){const [a,b]=r.llaves.map((l,i)=>ganadores[i]===l.local?l.visitante:l.local),k=`C${c.id}-TERCERO`;next.tercero={id:k,local:a,visitante:b,partidos:[crearPartido(k+'-1',a,b,fecha+1)],penales:null};}c.rondas.push(next);}}
 if(s.copas.every(c=>c.campeon))s.etapa='finalizado';else s.fecha=Math.max(fecha,...partidosActivos(s).map(p=>p.fecha));
}
export function validarEventos(p,ev){if(!p.jugado||!Array.isArray(ev)||ev.length>60)err('Estadísticas inválidas.');const seen=new Set(),sum={[p.local]:0,[p.visitante]:0};for(const x of ev){if(!keys(x,['equipo','jugador','goles','amarillas','roja'])||![p.local,p.visitante].includes(x.equipo)||! /^(0[1-9]|[12][0-9]|30)$/.test(x.jugador)||!int(x.goles,0,99)||!int(x.amarillas,0,2)||!bool(x.roja)||seen.has(x.equipo+'-'+x.jugador))err('Evento inválido o repetido.');seen.add(x.equipo+'-'+x.jugador);sum[x.equipo]+=x.goles;}if(sum[p.local]>p.gl||sum[p.visitante]>p.gv)err('Los goles individuales superan el marcador.');return sum[p.local]===p.gl&&sum[p.visitante]===p.gv;}
export function sancionado(s,codigo,fecha){return (s.sanciones[codigo]||[]).some(x=>x.desde<=fecha&&fecha<=x.hasta);}
export function sancionar(s,codigo,desde,hasta){if(!/^[a-f0-9]{32}$/.test(codigo)||!int(desde,1,200)||!int(hasta,desde,200)||s.etapa==='finalizado')err('Sanción inválida.');const arr=s.sanciones[codigo]||[];if(arr.length>=30)err('Límite de sanciones por jugador.');s.sanciones[codigo]=[...arr,{desde,hasta}];}
export function acumular(stats,eventos,signo=1){for(const x of eventos){const k=x.codigo;const a=stats[k]||{alias:x.alias,goles:0,amarillas:0,rojas:0};a.goles+=signo*x.goles;a.amarillas+=signo*x.amarillas;a.rojas+=signo*Number(x.roja);if(a.goles<0||a.amarillas<0||a.rojas<0)err('Acumulado inconsistente.');if(a.goles||a.amarillas||a.rojas)stats[k]=a;else delete stats[k];}}
export function vista(s,detalles=true,privada=false){const r=clone(s);delete r.sanciones;delete r.desempates;if(!privada)delete r.historialSanciones;const ocultar=e=>{if(!detalles)e.nombre='Equipo '+e.id;};r.liga.equipos.forEach(ocultar);r.liga.tabla.forEach(ocultar);for(const g of r.grupos)g.equipos.forEach(ocultar);return r;}
export function validarRevision(actual,esperada){if(!int(esperada,1,1000000)||actual!==esperada)err('Los datos cambiaron. Actualizá antes de guardar.');}
