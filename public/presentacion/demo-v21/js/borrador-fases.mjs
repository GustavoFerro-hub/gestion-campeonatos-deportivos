// Borrador deportivo de ensayo. El diario no certifica resultados oficiales.
import {configurar,avanzar,resultado,resultadoCopa} from './fases.mjs';
import {validarPlan,vistaSiguiente} from './plan-fases.mjs';
import {fixture} from './modelo.mjs';
export const MAX_ACCIONES=1000, MAX_DIARIO=30000;
const fail=m=>{throw Error(m);};
const ord=(a,b)=>a.id.localeCompare(b.id);
export function prepararBase(eq,ps,cal,p){
 const {revision,...plan}=p; if(!Number.isInteger(revision)||revision<1)fail('Revisión del plan inválida.');
 const equipos=eq.map(({id,nombre,revision})=>({id,nombre,revision})).sort(ord);
 const partidos=ps.map(({id,local,visitante,fecha,jugado,gl,gv,revision})=>({id,local,visitante,fecha,jugado,gl,gv,revision})).sort(ord);
 validarPlan(plan,equipos.length);vistaSiguiente(equipos,partidos,cal,plan);
 return {equipos,partidos,cal,plan,revision};
}
export async function huellaBase(b){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(b))))].map(x=>x.toString(16).padStart(2,'0')).join('');}
export function abrirBorrador(b,diario=''){
 if(typeof diario!=='string'||diario.length>MAX_DIARIO||!/^([AGC0-9:;,-])*$/.test(diario)||diario!==''&&!diario.endsWith(';'))fail('Diario inválido.');
 const s=configurar(b.equipos,{...b.plan,inicio:'liga',doble:b.cal==='doble24'}),map=new Map(b.partidos.map(p=>[p.id,p]));
 s.fases[0].partidos=fixture(b.equipos,b.cal).map(p=>({...p,jugado:map.get(p.id).jugado,gl:map.get(p.id).gl,gv:map.get(p.id).gv}));avanzar(s);
 const acciones=diario?diario.slice(0,-1).split(';'):[];if(acciones.length>MAX_ACCIONES)fail('Demasiadas operaciones.');
 for(const a of acciones)aplicar(s,a);return s;
}
const nat=v=>{if(!/^(0|[1-9][0-9]{0,2})$/.test(v))fail('Número inválido.');return +v;};
function aplicar(s,a){
 const f=s.fases.at(-1);if(f.cerrada||s.campeon)fail('Borrador cerrado.');
 if(a==='A'){avanzar(s);return;}
 const z=a.split(':');
 if(z[0]==='G'&&z.length===5&&f.tipo==='grupos'){
  const g=f.grupos[nat(z[1])],p=g?.partidos[nat(z[2])];if(!p)fail('Partido inexistente.');resultado(f,p.id,nat(z[3]),nat(z[4]),g.nombre);return;
 }
 if(z[0]==='C'&&z.length===8&&f.tipo==='copa'){
  const i=z[1]==='-1'?'tercero':nat(z[1]),r=f.rondas.at(-1),l=i==='tercero'?r.tercerPuesto:r.llaves[i];if(!l)fail('Llave inexistente.');
  const par=(a,b)=>a==='-'&&b==='-'?null:[nat(a),nat(b)];resultadoCopa(f,i,[nat(z[2]),nat(z[3])],par(z[4],z[5]),par(z[6],z[7]));return;
 }
 fail('Operación inválida.');
}
export function agregarAccion(b,diario,a){if(typeof a!=='string'||a.includes(';'))fail('Operación inválida.');const nuevo=diario+a+';';abrirBorrador(b,nuevo);return nuevo;}
