import {normalizarDni} from './padron.mjs';
import {nombre,entero} from './modelo.mjs';
// CSV exportado desde Excel. Solo prepara formularios: jamás autoriza ni envía.
export function leerPlantillaCSV(texto){
 if(typeof texto!=='string'||texto.length>32768)throw Error('CSV de hasta 32 KiB.');
 const lineas=texto.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);const head=lineas.shift();const sep=head?.includes(';')?';':',';
 function campos(linea){const result=[];let s='',q=false;for(let i=0;i<linea.length;i++){const c=linea[i];if(c==='"'){if(q&&linea[i+1]==='"'){s+='"';i++;}else if(q){q=false;if(i+1<linea.length&&linea[i+1]!==sep)throw Error('Comillas inválidas.');}else{if(s)throw Error('Comillas inválidas.');q=true;}}else if(c===sep&&!q){result.push(s.trim());s='';}else s+=c;}if(q)throw Error('Comillas sin cerrar.');result.push(s.trim());return result;}
 if(!head||campos(head).map(x=>x.toLowerCase()).join(';')!=='nombre;dni;dorsal'||lineas.length<1||lineas.length>30)throw Error('Encabezado nombre;dni;dorsal y de 1 a 30 filas.');
 const dnis=new Set();return lineas.map((l,i)=>{try{const c=campos(l);if(c.length!==3||!/^\d{1,2}$/.test(c[2]))throw Error();const dni=normalizarDni(c[1]),alias=nombre(c[0],50),dorsal=entero(c[2],0,99);if(dnis.has(dni))throw Error();dnis.add(dni);return {alias,dni,dorsal};}catch{throw Error('Fila '+(i+2)+' inválida o DNI repetido.');}});
}
