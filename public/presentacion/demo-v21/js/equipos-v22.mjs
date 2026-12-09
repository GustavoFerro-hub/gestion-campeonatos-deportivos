import {maxEquipos,nombre} from './modelo.mjs';
export function lugaresEquipos(calendario,equipos,reservas=[]){
 const max=maxEquipos(calendario),ids=Array.from({length:max},(_,i)=>String(i+1).padStart(2,'0'));
 const ocupados=new Set(equipos.map(x=>x.id)),apartados=new Set(reservas.map(x=>x.id).filter(id=>!ocupados.has(id)));
 const libres=ids.filter(id=>!ocupados.has(id)&&!apartados.has(id));
 return {max,inscritos:ids.filter(id=>ocupados.has(id)).length,reservados:ids.filter(id=>apartados.has(id)).length,libres,primero:libres[0]??null};
}
export function validarCreacionEquipo({plan,campeonato,torneo,uid,esOwner=false,ahora=Date.now()}){
 if(!uid||!plan||(!esOwner&&plan.uid!==uid))throw Error('Liga no autorizada.');
 if(!esOwner&&(plan.activo!==true||!(plan.vence?.toMillis?.()>ahora)))throw Error('La liga no está activa o el abono venció.');
 if(!Number.isInteger(plan.cupo)||!/^(?:[1-9]|[1-4][0-9]|50)$/.test(String(torneo))||Number(torneo)>plan.cupo)throw Error('Campeonato fuera del cupo.');
 if(!campeonato||campeonato.pausado!==false||campeonato.cerrado!==false)throw Error('El campeonato está pausado o tiene los equipos cerrados.');
 return maxEquipos(campeonato.calendario);
}
export const nombreEquipoV22=v=>nombre(v,60);
export const claveNombreV22=v=>v.trim().replace(/\s+/g,' ').toLocaleLowerCase('es');
// A single transaction reads the current league, tournament, slot and invitation before writing.
export async function guardarEquipoV22({transaccion,refLiga,refTorneo,refEquipo,refReserva,torneo,id,uid,esOwner,n,contexto}){
 n=nombreEquipoV22(n);
 return transaccion(async tx=>{
  const [l,t,e,r]=await Promise.all([tx.get(refLiga),tx.get(refTorneo),tx.get(refEquipo),refReserva?tx.get(refReserva):Promise.resolve(null)]);
  contexto();const max=validarCreacionEquipo({plan:l.data(),campeonato:t.data(),torneo,uid,esOwner});
  if(!/^(0[1-9]|1[0-9]|2[0-4])$/.test(id)||Number(id)>max)throw Error('Cambió el formato del campeonato.');
  if(e.exists()||r?.exists())throw Error('El lugar acaba de ocuparse o reservarse. Actualizá y volvé a intentar.');
  tx.set(refEquipo,{nombre:n,revision:1});
 });
}
