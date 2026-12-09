// Borrador auxiliar: no constituye una inscripción ni una autorización.
export const MAX_BORRADOR=32000;
const equipo=['nombre','delegado','contacto','refEscudo','refGrupo','permisoEscudo','permisoGrupo'];
const jugador=['posicion','alias','dni','nacimiento','posicionCancha','constancia','dorsal','referencia','autorizacion','refFoto','permisoFoto'];
const checks=new Set(['permisoEscudo','permisoGrupo','autorizacion','permisoFoto']);
function campos(obj,keys){const out={};for(const k of keys){const v=obj?.[k];if(checks.has(k))out[k]=v===true;else out[k]=typeof v==='string'?v.slice(0,100):'';}return out;}
export function normalizar(d){if(!d||typeof d!=='object'||!Array.isArray(d.filas)||d.filas.length>30)throw Error('Borrador inválido.');return {paso:Number.isInteger(d.paso)&&d.paso>=0&&d.paso<=3?d.paso:0,continuar:d.continuar===true,completo:d.completo===true,equipo:campos(d.equipo,equipo),adjuntos:d.adjuntos===true,filas:d.filas.map(r=>r.enviado===true?{enviado:true,posicion:String(r.posicion||'').slice(0,2)}:{...campos(r,jugador),adjunto:r.adjunto===true})};}
export function serializar(d){const s=JSON.stringify(normalizar(d));if(s.length>MAX_BORRADOR)throw Error('El borrador supera el límite.');return s;}
export function recuperar(s){if(typeof s!=='string'||s.length>MAX_BORRADOR)throw Error('Borrador inválido.');return normalizar(JSON.parse(s));}
export function trasEnvio(d,{ficha=false,posicion=null,completo=false}={}){const x=normalizar(d);if(ficha){x.continuar=true;x.equipo=campos({},equipo);x.adjuntos=false;}if(posicion!==null)x.filas=x.filas.map(r=>!r.enviado&&Number(r.posicion)===Number(posicion)?{enviado:true,posicion:String(Number(posicion))}:r);if(completo){x.completo=true;x.equipo=campos({},equipo);x.adjuntos=false;}return x;}
export function revisionActual(data,uid,esperada){if(data&&(data.uid!==uid||!Number.isInteger(data.revision)))throw Error('Borrador de otra cuenta o inválido.');const actual=data?.revision??0;if(actual!==esperada)throw Error('El borrador cambió en otra pestaña. No se sobrescribió. Recargá para recuperar la versión guardada.');return actual+1;}
