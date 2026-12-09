// Solo demo: reconstrucción de estadísticas desde los partidos registrados.
import {validarEventos,partidosTodos} from './motor-fases-demo.mjs?v=54';
import {autorizadoPublico} from './equipos-demo-v66-modelo.mjs';
export function resumenFases(d,t,record,leerEventos,publica=false){
 const s=record.estado;if(!s)return {estado:s,estadisticas:[],estadisticasAviso:''};
 const acumulado=new Map(),liga=new Set(s.liga.partidos.map(p=>p.id)),vistos=new Set();let il=0,ip=0,sinVinculo=0,invalidos=0;
 for(const p of partidosTodos(s)){
  if(!p.jugado)continue;
  const inicial=liga.has(p.id);if(vistos.has(p.id)){invalidos++;continue;}vistos.add(p.id);
  const raw=inicial?leerEventos(p.id):record.eventos?.[p.id]??[];
  let eventos,completo=false;
  try{eventos=raw.map(({equipo,jugador,goles,amarillas,roja})=>({equipo,jugador,goles,amarillas,roja}));completo=validarEventos(p,eventos);}catch{invalidos++;if(inicial)il++;else ip++;continue;}
  if(!completo){if(inicial)il++;else ip++;}
  for(const e of eventos){
   if(!e.goles&&!e.amarillas&&!e.roja)continue;
   if(publica&&!autorizadoPublico(d,t,e.equipo,e.jugador))continue;
   const ref=t+'/equipos/'+e.equipo+'/jugadores/'+e.jugador,j=d[ref],codigo=d[ref+'/vinculo/padron']?.codigo;
   if(!j||typeof j.alias!=='string'||!j.alias.trim()||typeof codigo!=='string'||!/^[a-f0-9]{32}$/.test(codigo)){sinVinculo++;continue;}
   const a=acumulado.get(codigo)||{alias:j.alias,goles:0,amarillas:0,rojas:0};a.goles+=e.goles;a.amarillas+=e.amarillas;a.rojas+=Number(e.roja);acumulado.set(codigo,a);
  }
 }
 const avisos=[];if(sinVinculo)avisos.push(`${sinVinculo} eventos sin ficha vinculada no incluidos.`);if(invalidos)avisos.push(`${invalidos} actas inválidas o repetidas excluidas.`);
 return {estado:{...s,incompletosLiga:il,incompletosPosteriores:ip},estadisticas:[...acumulado.values()].sort((a,b)=>b.goles-a.goles||a.alias.localeCompare(b.alias,'es')),estadisticasAviso:avisos.join(' ')};
}
