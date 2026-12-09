// Ensayo local: CSV de Excel separado por punto y coma, sin persistencia de archivos.
import {invitacion,inscripcion,invitacionId} from './ampliacion.mjs';
import {referenciaEnsayo} from './autorizacion-ensayo.mjs';
export const MAX_BYTES=32768;
export function leerLote(texto,tipo,contexto={}){
 if(typeof texto!=='string'||texto.length>MAX_BYTES)throw Error('Archivo demasiado grande.');
 const lineas=texto.replace(/^\uFEFF/,'').split(/\r?\n/);while(lineas.at(-1)==='')lineas.pop();
 const encabezado=tipo==='invitaciones'?'invitacion;jugador':tipo==='solicitudes'?'invitacion;alias;dorsal;dni;referencia':null;
 if(!encabezado||lineas.shift()!==encabezado||lineas.length<1||lineas.length>30)throw Error('Encabezado incorrecto o cantidad fuera de 1 a 30 filas.');
 const vistos=new Set(),destinos=new Set(),dnis=new Set(),referencias=new Set();
 return lineas.map((linea,i)=>{
  try{
   const c=linea.split(';').map(s=>s.trim());if(c.length!==(tipo==='invitaciones'?2:5)||c.some(s=>!s||/["\r\n]/.test(s)))throw Error('Columnas inválidas.');
   const id=invitacionId(c[0]);if(vistos.has(id))throw Error('Invitación repetida.');vistos.add(id);
   if(tipo==='invitaciones'){const v=invitacion({uid:contexto.uid,equipo:contexto.equipo,jugador:c[1]});if(destinos.has(v.jugador))throw Error('Posición de jugador repetida.');destinos.add(v.jugador);return {id,v};}
   const v={...inscripcion({alias:c[1],dorsal:c[2],dni:c[3],consentimiento:contexto.consentimiento}),referencia:referenciaEnsayo(c[4],contexto.autorizacion)};if(referencias.has(v.referencia))throw Error('Referencia repetida en archivo.');referencias.add(v.referencia);if(dnis.has(v.dni))throw Error('DNI repetido en archivo.');dnis.add(v.dni);return {id,v};
  }catch{throw Error(`Fila ${i+2} inválida o duplicada. No se envió ningún registro.`);}
 });
}
// Cada registro utiliza la misma operación autorizada de un envío individual.
// Si el resultado de una escritura es incierto, no se reintenta automáticamente.
export async function ejecutarLote(filas,guardar,sigue,informar){
 let confirmadas=0;
 for(const fila of filas){
  if(!sigue())break;
  try{await guardar(fila);}catch{if(sigue())informar(fila.id,'No confirmada');break;}
  confirmadas++;if(sigue())informar(fila.id,'Confirmada');
 }
 return {confirmadas,total:filas.length};
}
