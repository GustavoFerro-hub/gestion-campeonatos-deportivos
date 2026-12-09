// Solo las posiciones devueltas por el organizador se reabren.
export function planCorrecciones(filas,ids){
 const out=[];const seen=new Set();let total=filas.length;
 for(const id of ids){if(typeof id!=='string'||!/^(0[1-9]|[12][0-9]|30)$/.test(id))throw Error('Posición de corrección inválida.');if(seen.has(id))continue;seen.add(id);const indices=filas.map((r,i)=>Number(r.posicion)===Number(id)?i:-1).filter(i=>i>=0);if(indices.length>1)throw Error('Hay posiciones repetidas. Corregí las filas duplicadas antes de continuar.');const index=indices[0]??-1;if(index<0&&++total>30)throw Error('No hay lugar en el borrador para la posición '+id+'. Quitá una fila no enviada.');out.push({id,index,reabrir:index<0||filas[index].enviado===true});}
 return out;
}
export function necesitaRenovar(a,datos,coincide){return !!a&&(a.alias!==datos.alias||a.dni!==datos.dni||(a.estado==='aceptada'&&!coincide));}
