// Agrupa solo por vínculo estable del padrón, nunca por nombre ni DNI.
export function agruparEstadisticas(filas, historicas, actuales, equipos, torneo) {
 const names=new Map(equipos.map(e=>[e.id,e.nombre]));const current=new Map(actuales.map(a=>[a.codigo,a]));const groups=new Map();
 for(const r of filas){if(!r.goles&&!r.amarillas&&!r.rojas)continue;const h=historicas.get(r.id);const codigo=h?.codigo||null;const k=codigo?'p:'+codigo:'h:'+r.id;const a=current.get(codigo);const vigente=a&&!a.reg?.retirado&&a.reg?.torneo===torneo&&a.reg.equipo===a.equipo&&a.reg.jugador===a.id;
 const ficha=vigente?a:h;let g=groups.get(k);if(!g){g={codigo,nombre:ficha?.alias||'Jugador histórico sin ficha consultable',dorsal:ficha?.dorsal,equipo:names.get(ficha?.equipo||r.id.split('-')[0])||'Equipo histórico',vigente:!!vigente,goles:0,amarillas:0,rojas:0,historial:[]};groups.set(k,g);}
 g.goles+=r.goles;g.amarillas+=r.amarillas;g.rojas+=r.rojas;g.historial.push({equipo:names.get(h?.equipo||r.id.split('-')[0])||'Equipo histórico',dorsal:h?.dorsal,goles:r.goles,amarillas:r.amarillas,rojas:r.rojas});}
 return [...groups.values()].sort((a,b)=>b.goles-a.goles||a.nombre.localeCompare(b.nombre,'es')||a.equipo.localeCompare(b.equipo,'es'));
}
export function destinosValidos(equipos,origen){const counts=new Map();for(const e of equipos)if(typeof e.nombre==='string'&&e.nombre.trim())counts.set(e.nombre,(counts.get(e.nombre)||0)+1);return equipos.filter(e=>e.id!==origen&&counts.get(e.nombre)===1).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));}
