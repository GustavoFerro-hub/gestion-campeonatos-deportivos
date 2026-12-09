import {entero,nombre} from './modelo.mjs';
export function normalizarDni(v){if(typeof v!=='string'||!/^[0-9]{7,8}$/.test(v)||!/[1-9]/.test(v))throw Error('DNI de 7 u 8 dígitos, sin puntos. Usar solo datos inventados en el ensayo.');return v.padStart(8,'0');}
export function codigoInterno(v){if(typeof v!=='string'||!/^[a-f0-9]{32}$/.test(v))throw Error('Código interno inválido.');return v;}
export function nuevoCodigo(){return codigoInterno(globalThis.crypto.randomUUID().replaceAll('-',''));}
function locVal(v){if(!v||typeof v.torneo!=='string'||!/^(?:[1-9]|[1-4][0-9]|50)$/.test(v.torneo)||typeof v.equipo!=='string'||!/^(?:0[1-9]|1[0-9]|2[0-4])$/.test(v.equipo)||typeof v.jugador!=='string'||!/^(?:0[1-9]|[12][0-9]|30)$/.test(v.jugador))throw Error('Ubicación inválida.');return {torneo:v.torneo,equipo:v.equipo,jugador:v.jugador};}
function dorsalVal(v){if(typeof v==='number'&&Number.isSafeInteger(v))v=String(v);return entero(v,0,99);}
function rev(v){if(!Number.isSafeInteger(v)||v<1||v===Number.MAX_SAFE_INTEGER)throw Error('Revisión inválida.');return v+1;}
export function altaPlan(loc,j,dni,codigo=nuevoCodigo()){loc=locVal(loc);return {loc,codigo:codigoInterno(codigo),jugador:{alias:nombre(j.alias,50),dorsal:dorsalVal(j.dorsal),revision:1},registro:{...loc,suspendido:false,retirado:false,revision:1},identidad:{dni:normalizarDni(dni),revision:1}};}
export function trasladoPlan(reg,dest,j,dorsal){dest=locVal(dest);if(!reg||reg.suspendido!==false||reg.retirado!==false||['torneo','equipo','jugador'].every(k=>reg[k]===dest[k]))throw Error('Traslado no permitido.');locVal(reg);return {registro:{...dest,suspendido:false,retirado:false,revision:rev(reg.revision)},jugador:{alias:nombre(j.alias,50),dorsal:dorsalVal(dorsal),revision:1}};}
export function correccionPlan(i,nuevo){const anterior=normalizarDni(i.dni),dni=normalizarDni(nuevo);if(anterior===dni)throw Error('Sin cambios.');return {anterior,identidad:{dni,revision:rev(i.revision)}};}
export function retiroPlan(reg,i){if(reg.retirado!==false)throw Error('Identidad retirada.');return {dni:normalizarDni(i.dni),registro:{...locVal(reg),suspendido:true,retirado:true,revision:rev(reg.revision)}};}
