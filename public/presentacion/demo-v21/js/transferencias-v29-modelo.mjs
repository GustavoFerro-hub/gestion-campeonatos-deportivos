import {trasladoPlan,codigoInterno} from './padron.mjs';
export const posiciones=Array.from({length:30},(_,i)=>String(i+1).padStart(2,'0'));
export function idSolicitud(k,r){codigoInterno(k);if(!Number.isSafeInteger(r)||r<1)throw Error('Revisión inválida');return k+'-'+r;}
export function solicitudNueva({uid,k,registro,grant,x,destino,dorsal}){
 if(!grant?.activo||grant.uid!==uid||registro?.torneo!==x.torneo||registro.equipo!==x.equipo||registro.retirado||registro.suspendido)throw Error('Jugador o acceso no disponible.');
 destino=String(destino||'').trim();if(!destino||destino.length>60||/[\r\n@]|\d{7}/.test(destino))throw Error('Indicá solo el nombre exacto del equipo de destino.');
 if(String(dorsal).trim()===''||!Number.isInteger(Number(dorsal))||Number(dorsal)<0||Number(dorsal)>99)throw Error('Dorsal inválido.');
 return {uid,codigo:codigoInterno(k),jugador:registro.jugador,revisionPadron:registro.revision,revisionAcceso:grant.revision,destino,dorsal:Number(dorsal),acuerdo:true,estado:'pendiente'};
}
export function planAprobacion({x,a,reg,origen,grant,liga,torneo,finalizado,sancion,destinos,ocupados,ahora=Date.now()}){
 if(a?.estado!=='pendiente'||!reg||reg.revision!==a.revisionPadron||reg.torneo!==x.torneo||reg.equipo!==x.equipo||reg.jugador!==a.jugador||reg.suspendido||reg.retirado||!origen)throw Error('Solicitud desactualizada o jugador suspendido.');
 if(!grant?.activo||grant.uid!==a.uid||grant.revision!==a.revisionAcceso||grant.titular!==liga?.uid||!liga?.activo||liga.vence?.toMillis()<=ahora||Number(x.torneo)>liga.cupo||!torneo||torneo.pausado||finalizado||sancion?.activa)throw Error('Acceso vencido, campeonato inactivo/cerrado o sanción pendiente de revisión.');
 const equipos=destinos.filter(e=>e.nombre===a.destino&&e.id!==x.equipo);if(equipos.length!==1)throw Error('El nombre de destino no identifica un único equipo distinto. Pedí al delegado que corrija la solicitud.');
 const e=equipos[0].id,j=posiciones.find(p=>!ocupados.includes(p));if(!j)throw Error('El equipo de destino no tiene fichas libres.');
 const dest={torneo:x.torneo,equipo:e,jugador:j};return {dest,...trasladoPlan(reg,dest,origen,a.dorsal)};
}
