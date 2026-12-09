// Plan persistente del formato. No genera ni guarda partidos de fases posteriores.
import {fixture} from './modelo.mjs';
import {configurar,avanzar} from './fases.mjs';
const fail=m=>{throw Error(m);};
export function validarPlan(p,n=24){
 const keys=['siguiente','clasificados','grupos','pasan','arrastre','dobleGrupos','finalCopa','copaDoble','tercerPuesto'];
 if(!p||Object.keys(p).length!==keys.length||keys.some(k=>!Object.hasOwn(p,k)))fail('Campos de configuración inválidos.');
 if(!['grupos','copa'].includes(p.siguiente)||!Number.isInteger(p.clasificados)||p.clasificados<2||p.clasificados>n||!['cero','todos','mitad'].includes(p.arrastre)||['dobleGrupos','finalCopa','copaDoble','tercerPuesto'].some(k=>typeof p[k]!=='boolean'))fail('Configuración inválida.');
 if(p.siguiente==='grupos'){
  if(!Number.isInteger(p.grupos)||p.grupos<2||p.grupos>12||p.clasificados%p.grupos||p.clasificados/p.grupos<2||!Number.isInteger(p.pasan)||p.pasan<1||p.pasan>p.clasificados/p.grupos)fail('Grupos o clasificados por grupo inválidos.');
 }else if(p.grupos!==0||p.pasan!==0||p.arrastre!=='cero'||p.dobleGrupos||p.finalCopa)fail('La copa directa no admite opciones de grupos.');
 if(p.siguiente==='grupos'&&!p.finalCopa&&(p.copaDoble||p.tercerPuesto))fail('No hay copa configurada.');
 return {...p};
}
export function vistaSiguiente(equipos,partidos,calendario,plan){
 if(!['liga24','doble24'].includes(calendario))fail('Calendario no compatible.');
 validarPlan(plan,equipos.length);
 const esperados=fixture(equipos,calendario),map=new Map(partidos.map(p=>[p.id,p]));
 if(map.size!==partidos.length||map.size!==esperados.length||esperados.some(p=>{const r=map.get(p.id);return !r||r.local!==p.local||r.visitante!==p.visitante||r.fecha!==p.fecha;}))fail('Fixture incompleto o incompatible.');
 if(partidos.some(p=>!p.jugado))fail('Todavía hay partidos pendientes.');
 const s=configurar(equipos,{...plan,inicio:'liga',doble:calendario==='doble24'});
 s.fases[0].partidos=esperados.map(p=>({...p,jugado:map.get(p.id).jugado,gl:map.get(p.id).gl,gv:map.get(p.id).gv}));
 avanzar(s); // Si hay empate exacto en el corte, no inventar clasificados.
 return s.fases[1];
}
