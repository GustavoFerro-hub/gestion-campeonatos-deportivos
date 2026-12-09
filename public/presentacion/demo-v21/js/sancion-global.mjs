// Resolución global por identidad estable. Fecha fin informativa: requiere levantamiento explícito.
export const MOTIVOS_GLOBAL=Object.freeze(['agresion','insultos','reglamento','conducta','otro','revision']);
export function planGlobal({registro,actual,accion,motivo,modalidad,fin,ahora=Date.now()}){
 if(!registro||registro.retirado!==false||typeof registro.suspendido!=='boolean'||!Number.isInteger(registro.revision))throw Error('Ficha no disponible.');
 if(!['aplicar','levantar'].includes(accion)||!MOTIVOS_GLOBAL.includes(motivo))throw Error('Resolución inválida.');
 if(accion==='levantar'&&!registro.suspendido)throw Error('No hay suspensión general vigente.');
 if(accion==='levantar'){modalidad=actual?.modalidad||'indefinida';fin=actual?.hasta?.toMillis?.()??null;}
 else if(modalidad==='hasta'){
  if(typeof fin!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(fin))throw Error('Elegí una fecha de finalización.');
  const fecha=new Date(fin+'T00:00:00Z');if(!Number.isFinite(+fecha)||fecha.toISOString().slice(0,10)!==fin)throw Error('Fecha inválida.');
  fin=Date.parse(fin+'T23:59:59.999-03:00');if(fin<=ahora)throw Error('La fecha de fin debe ser futura.');
 }else if(['indefinida','definitiva'].includes(modalidad))fin=null;else throw Error('Duración inválida.');
 const revision=(actual?.revision||0)+1;if(revision>200)throw Error('Límite de historial alcanzado.');
 return {activa:accion==='aplicar',accion,motivo,modalidad,hasta:fin,revision};
}
