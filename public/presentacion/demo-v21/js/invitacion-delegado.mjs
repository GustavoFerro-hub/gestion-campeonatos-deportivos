// Secreto de 256 bits; nunca usar Math.random. Fragmento fuera de la consulta HTTP.
// Solo se consideran libres los cupos que no tienen equipo NI invitación previa.
export function primerCupoLibre(max,equipos,invitaciones){
 if(![16,24].includes(max))throw Error('Formato inválido.');
 const ocupados=new Set([...equipos,...invitaciones].map(e=>e.id));
 for(let n=1;n<=max;n++){const id=String(n).padStart(2,'0');if(!ocupados.has(id))return id;}
 return null;
}
export function nuevoToken(crypto=globalThis.crypto){return Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');}
export function leerCanje(hash){const q=new URLSearchParams(hash.replace(/^#/,''));const token=q.get('invitacion'),raw=q.get('revision');if(!/^[a-f0-9]{64}$/.test(token||'')||!/^\d{1,10}$/.test(raw||''))return null;const revision=Number(raw);if(revision<1||!Number.isSafeInteger(revision))return null;return {token,revision};}
export function fragmentoCanje(token,revision){if(!/^[a-f0-9]{64}$/.test(token)||!Number.isSafeInteger(revision)||revision<1)throw Error('Invitación inválida.');return '#'+new URLSearchParams({invitacion:token,revision:String(revision)});}
export function datosCanje(canje,uid){if(!canje||! /^[A-Za-z0-9_-]{1,128}$/.test(uid))throw Error('Cuenta o enlace inválido.');return {uid,pruebaCanje:canje.token,revision:canje.revision+1};}
