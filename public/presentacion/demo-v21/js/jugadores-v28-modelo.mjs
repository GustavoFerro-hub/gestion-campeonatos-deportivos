export const normalizar=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const clave=(e,j)=>`${e}/${j}`;
// Join only current league registry and the tournament's roster. Never copy DNI or contact.
export function armarListado(t,equipos,registros,plantillas){
 const registrosPorLugar=new Map();for(const r of registros){if(r.torneo!==t)continue;const k=clave(r.equipo,r.jugador);if(registrosPorLugar.has(k))throw Error('Padrón con ubicaciones repetidas. Consultá al soporte.');registrosPorLugar.set(k,r);}
 const filas=[];let omitidas=0;for(const e of equipos){for(const j of plantillas.get(e.id)||[]){const r=registrosPorLugar.get(clave(e.id,j.id));if(!r||r.retirado){omitidas++;continue;}filas.push({equipo:e.id,team:e.nombre,jugador:j.id,nombre:j.alias,dorsal:j.dorsal,estado:r.suspendido?'suspendido':'vigente',codigo:r.id});}}
 filas.sort((a,b)=>a.nombre.localeCompare(b.nombre,'es',{sensitivity:'base'})||a.team.localeCompare(b.team,'es')||a.jugador.localeCompare(b.jugador));return {filas,omitidas};
}
export function nombreVisible(p){return p.nombre+(Number.isInteger(p.dorsal)&&p.dorsal>0?` (${p.dorsal})`:'');}
export function filtrar(filas,{equipo='',busqueda='',estado=''}={}){const q=normalizar(busqueda);return filas.filter(p=>(!equipo||equipo===p.equipo)&&(!estado||estado===p.estado)&&(!q||normalizar(p.nombre).includes(q)||String(p.dorsal)===q||normalizar(nombreVisible(p)).includes(q)));}
export function resumen(filas){return {inscritos:filas.length,suspendidos:filas.filter(p=>p.estado==='suspendido').length};}
export function exportar(filas){return [['Jugador','Equipo','Dorsal','Estado general (no acredita habilitación por partido)'],...filas.map(p=>[p.nombre,p.team,p.dorsal,p.estado==='suspendido'?'Suspendido en la liga':'Sin suspensión general'])];}
