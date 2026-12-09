// Proyección de lectura; las resoluciones siguen pasando por el tribunal existente.
import {proponer,progreso,calendarioEquipo} from './tribunal-modelo.mjs';
export const claveFicha=(e,j)=>`${e}-${j}`;
export function indexarTarjetas(partidos,eventos){
 const porFicha=new Map();
 for(const p of partidos.filter(p=>p.jugado))for(const e of eventos[p.id]||[]){
  if(!e.amarillas&&!e.roja)continue;
  const k=claveFicha(e.equipo,e.jugador);if(e.id!==k||![p.local,p.visitante].includes(e.equipo)||!Number.isInteger(e.amarillas)||e.amarillas<0||e.amarillas>2||typeof e.roja!=='boolean')throw Error('Evento disciplinario inválido; revisar acta.');
  if(!porFicha.has(k))porFicha.set(k,{});if(porFicha.get(k)[p.id])throw Error('Evento duplicado');porFicha.get(k)[p.id]=e;
 }return porFicha;
}
export function filaDisciplina({regla,partidos,equipo,eventos,historial,actual}){
 if(historial.length!==(actual?.revision||0)||historial.some((h,i)=>h.revision!==i+1))throw Error('Historial disciplinario incompleto.');
 const z=proponer(regla,partidos,equipo,eventos,historial,actual?.fechas||[]),prog=progreso(actual?.fechas||[],partidos,equipo);
 const vigentes=prog.filter(x=>x.estado==='Pendiente'),registradas=prog.filter(x=>x.estado==='Partido registrado'),revisar=prog.filter(x=>x.estado!=='Pendiente'&&x.estado!=='Partido registrado');
 return {...z,vigentes,registradas,revisar,alerta:z.amarillas>0&&z.restan<=2};
}
export function fechasDisponibles(partidos,equipo,fecha,asignadas=[]){return [...new Set(calendarioEquipo(partidos,equipo).filter(p=>p.fecha>fecha&&!p.jugado&&!asignadas.includes(p.fecha)).map(p=>p.fecha))].sort((a,b)=>a-b);}
export function verificarSeleccion(fechas,disponibles){if(!Array.isArray(fechas)||!fechas.length||fechas.length>10||new Set(fechas).size!==fechas.length||fechas.some(x=>!disponibles.includes(x)))throw Error('Las jornadas seleccionadas ya no están disponibles. Actualizá la propuesta.');return [...fechas].sort((a,b)=>a-b);}
