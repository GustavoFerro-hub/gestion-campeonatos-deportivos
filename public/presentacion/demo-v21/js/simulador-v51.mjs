// LM_SIMULADOR_V51 — modelo puro, exclusivo de la demo local.
import {planActa,cambiosActa} from './acta-v45.mjs';
import {PREDETERMINADO,proponer} from './tribunal-modelo.mjs';
const L='sparkCandidatas/liga-demostracion';
const items=(d,p)=>Object.keys(d).filter(k=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/')).sort().map(k=>({...d[k],id:k.slice(p.length+1)}));
const fail=m=>{throw Error(m)};
const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
const hash=s=>[...s].reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
export function estadoDemo(d,t,fixture){
 if(!/^(?:[1-9]|[1-4][0-9]|50)$/.test(t))fail('Campeonato ficticio inválido.');
 const base=L+'/torneos/'+t,tor=d[base],liga=d[L];
 if(!liga||liga.uid!=='cliente-demo-v21'||liga.activo!==true||!tor||tor.pausado||!tor.cerrado)fail('Seleccioná un campeonato activo de la demo, con equipos cerrados.');
 if(d[base+'/demoFases/actual']?.estado)fail('La fase de liga ya está cerrada. No se modifica.');
 const eq=items(d,base+'/equipos'),ps=items(d,base+'/partidos').sort((a,b)=>a.fecha-b.fecha||a.id.localeCompare(b.id));
 const expected=fixture(eq,tor.calendario||'clasico',true),map=new Map(expected.map(p=>[p.id,p]));
 if(!ps.length||ps.length!==expected.length||ps.some(p=>{const e=map.get(p.id);return !e||e.local!==p.local||e.visitante!==p.visitante||e.fecha!==p.fecha||typeof p.jugado!=='boolean'||!int(p.gl,0,99)||!int(p.gv,0,99)||!int(p.revision,1,Number.MAX_SAFE_INTEGER-1);}))fail('Fixture incompleto o distinto del oficial. Revisalo primero.');
 for(const p of ps){const ev=items(d,base+'/partidos/'+p.id+'/estadisticas');if(p.jugado){let a=0,b=0;for(const e of ev){if(![p.local,p.visitante].includes(e.equipo)||!int(e.goles,0,99)||!int(e.amarillas,0,2)||typeof e.roja!=='boolean')fail('Acta anterior inválida: '+p.id);if(e.equipo===p.local)a+=e.goles;else b+=e.goles;}if(a!==p.gl||b!==p.gv)fail('Hay un acta anterior sin conciliar: fecha '+p.fecha+'. Corregila primero.');}else if(ev.length||p.gl!==0||p.gv!==0)fail('Hay datos previos en un encuentro pendiente. Revisalo manualmente: fecha '+p.fecha+'.');}
 return {base,eq,ps,pend:ps.filter(p=>!p.jugado)};
}
function elegibles(d,base,t,e,fecha){return items(d,base+'/equipos/'+e+'/jugadores').filter(j=>{
 const path=base+'/equipos/'+e+'/jugadores/'+j.id,k=d[path+'/vinculo/padron']?.codigo,r=k&&d[L+'/padron/'+k];
 if(!r||r.torneo!==t||r.equipo!==e||r.jugador!==j.id||r.retirado!==false||r.suspendido!==false)return false;
 const s=d[base+'/tribunalLiga/'+k],old=d[path+'/disciplina/sancion'];
 if(s&&(!Array.isArray(s.fechas)||s.fechas.some(f=>!int(f,1,46))))fail('Resolución disciplinaria ilegible. Consultá el tribunal.');
 if(s?.fechas.includes(fecha))return false;
 if(old?.activa){if(!int(old.desde,1,46)||!int(old.hasta,old.desde,46))fail('Sanción anterior ilegible.');if(fecha>=old.desde&&fecha<=old.hasta)return false;}
 return true;
 });}
export function preparar(d,t,fixture,alcance='todo',fechaRegistro){
 const {base,eq,ps,pend}=estadoDemo(d,t,fixture);if(!['todo','fecha'].includes(alcance))fail('Alcance inválido.');
 const elegidos=alcance==='fecha'?pend.filter(p=>p.fecha===pend[0]?.fecha):pend;
 // No avanzar por encima de una propuesta disciplinaria visible pendiente.
 if(elegidos.length){const regla=d[base+'/reglamentoDisciplina/actual']||PREDETERMINADO;for(const r of items(d,L+'/padron').filter(r=>r.torneo===t&&!r.retirado)){const k=r.id,loc=base+'/equipos/'+r.equipo+'/jugadores/'+r.jugador;if(d[loc+'/vinculo/padron']?.codigo!==k)continue;const actual=d[base+'/tribunalLiga/'+k],h=items(d,base+'/tribunalLiga/'+k+'/historial'),ev={};for(const p of ps.filter(p=>p.jugado&&[p.local,p.visitante].includes(r.equipo))){const e=d[base+'/partidos/'+p.id+'/estadisticas/'+r.equipo+'-'+r.jugador];if(e)ev[p.id]=e;}const z=proponer(regla,ps,r.equipo,ev,h,actual?.fechas||[]);if(z.propuestas.some(p=>p.fechas.length||ps.some(x=>!x.jugado&&x.fecha>p.fecha&&[x.local,x.visitante].includes(r.equipo))))fail('Hay propuestas disciplinarias pendientes. Resolvelas en Sanciones antes de simular.');}}
 const cambios=new Map();let goles=0;
 for(const p of elegidos){const pr=base+'/partidos/'+p.id,rows=[],score={};
  for(const [e,campo] of [[p.local,'gl'],[p.visitante,'gv']]){
   const js=elegibles(d,base,t,e,p.fecha);if(!js.length)fail('Sin jugadores vigentes sin bloqueo registrado: '+eq.find(q=>q.id===e)?.nombre+' · fecha '+p.fecha+'. No se guardó ningún partido.');
   const n=(hash(t+'|'+p.id+'|'+e+'|'+p.fecha)>>>12)%4;score[campo]=n;goles+=n;
   const vals=js.map(j=>({equipo:e,jugador:j.id,goles:0,amarillas:0,roja:false}));for(let i=0;i<n;i++)vals[(hash(p.id+'|'+e)+i)%vals.length].goles++;rows.push(...vals);
  }
  const plan=planActa(p,score,rows,true),delta=cambiosActa(p,[],plan),antes=d[pr],despues={...antes,...plan.score,revision:antes.revision+1};
  const add=(k,v)=>{if(cambios.has(k))fail('Registro duplicado.');cambios.set(k,v)};
  const hist=(tipo,objeto,a,b,tag)=>{const k=pr+'/correccionesEnsayo/v51-'+tag;if(Object.hasOwn(d,k))fail('Ya existe un historial de simulación. No se sobrescribe.');add(k,{tipo,objeto,antes:a,despues:b,actor:'cliente-demo-v21',fecha:fechaRegistro});};
  add(pr,despues);hist('resultado','',antes,despues,'resultado');for(const c of delta.cambios){add(pr+'/estadisticas/'+c.id,c.despues);hist('evento',c.id,null,c.despues,c.id);}
 }
 return {datos:{...d,...Object.fromEntries(cambios)},cantidad:elegidos.length,goles,fechas:[...new Set(elegidos.map(p=>p.fecha))],total:ps.length,restantes:pend.length-elegidos.length};
}
