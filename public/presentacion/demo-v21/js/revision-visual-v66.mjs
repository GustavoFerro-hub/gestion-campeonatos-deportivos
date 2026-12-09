// Consultas exclusivamente locales de la demo. No escribe consentimientos ni datos.
import {participacion,P} from './reuso-local-v66.mjs';
import {autorizadoPublico} from './equipos-demo-v66-modelo.mjs';
import {validarEventos} from './motor-fases-demo.mjs';
import {agruparEstadisticas} from './estadisticas-v43.mjs';
const entries=(d,p)=>Object.entries(d).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/'));
const rows=(d,p)=>entries(d,p).map(([k,v])=>({...v,id:k.split('/').at(-1)}));
export const normal=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
export function participacionesDemo(d,l,k){
 const r=d[l+'/padron/'+k];if(!r)return [];
 const reuso=d[l+'/torneos/2/reusoDemoV66/'+k], locs=[r,...(reuso?[reuso]:[])];
 return locs.map(x=>{const t=l+'/torneos/'+x.torneo, path=t+'/equipos/'+x.equipo+'/jugadores/'+x.jugador,j=d[path],a=d[l+'/autorizacionesEnsayo/'+k];
 const vinculada=!!j&&d[path+'/vinculo/padron']?.codigo===k&&!x.retirado;
 const permiso=x===reuso?x.publico===true:a?.publico===true;
 const visible=vinculada&&autorizadoPublico(d,t,x.equipo,x.jugador);
 return {torneo:x.torneo,campeonato:d[t]?.nombre||'Torneo '+x.torneo,equipo:d[t+'/equipos/'+x.equipo]?.nombre||'Equipo '+x.equipo,alias:j?.alias||'Ficha sin nombre',dorsal:j?.dorsal,registro:x,privado:x===reuso?vinculada:a?.privado===true,publico:permiso,visible,motivo:!vinculada?'Ficha no vigente o vínculo no verificable':!permiso?'Difusión no autorizada en este campeonato':visible?'Difusión deportiva autorizada':'Publicación no disponible',suspendido:participacion(d,k,t)?.suspendido===true};});
}
export function padronDemo(d,l,t,busqueda='',estado=''){
 const terms=normal(busqueda).split(/\s+/).filter(Boolean);
 return entries(d,l+'/padron').map(([path,r])=>{const k=path.split('/').at(-1),ps=participacionesDemo(d,l,k),p=ps.find(x=>x.torneo===t)||ps[0],registro=participacion(d,k,l+'/torneos/'+(p?.torneo||r.torneo))||r;
 const est=r.retirado?'retirado':registro.suspendido?'suspendido':'habilitado';return {k,d:registro,identificado:!!p&&p.alias!=='Ficha sin nombre',n:r.retirado?'Ficha retirada':p?.alias||'Nombre no disponible',e:p?.equipo||'',t:p?.campeonato||'',estado:est,participaciones:ps};})
 .filter(p=>(!estado||p.estado===estado)&&terms.every(q=>normal([p.k,p.n,p.e,p.t,p.estado,p.d.suspendido?'suspendido en la liga':'sin suspensión general',...p.participaciones.flatMap(x=>[x.alias,x.equipo,x.campeonato,x.dorsal])].join(' ')).includes(q)))
 .sort((a,b)=>a.n.localeCompare(b.n,'es',{sensitivity:'base'})||a.k.localeCompare(b.k));
}
export const etiquetasFases={total:'Total',liga:'Liga',grupos:'Grupos',copa:'Copa'};
export function estadisticasDemo(d,l,t,{publica=false}={}){
 const path=l+'/torneos/'+t,record=d[path+'/demoFases/actual'],s=record?.estado;
 const fases={liga:rows(d,path+'/partidos')};
 if(s?.grupos?.length)fases.grupos=s.grupos.flatMap(g=>g.partidos);
 if(s?.copas?.length)fases.copa=s.copas.flatMap(c=>c.rondas.flatMap(r=>[...r.llaves,...(r.tercero?[r.tercero]:[])].flatMap(k=>k.partidos)));
 const eq=rows(d,path+'/equipos'),hist=new Map(),actual=[],porFase={},incompletos={},vistos=new Set();
 for(const e of eq)for(const j of rows(d,path+'/equipos/'+e.id+'/jugadores')){const k=d[path+'/equipos/'+e.id+'/jugadores/'+j.id+'/vinculo/padron']?.codigo;if(!k)continue;hist.set(e.id+'-'+j.id,{...j,equipo:e.id,codigo:k});const r=participacion(d,k,path);if(r&&!r.retirado&&r.torneo===t&&r.equipo===e.id&&r.jugador===j.id)actual.push({...j,equipo:e.id,codigo:k,reg:r});}
 const sumar=(m,k,e)=>{const a=m.get(k)||{id:k,goles:0,amarillas:0,rojas:0};a.goles+=e.goles;a.amarillas+=e.amarillas;a.rojas+=Number(e.roja);m.set(k,a);};const total=new Map();
 for(const [fase,partidos] of Object.entries(fases)){const m=new Map();let inc=0;for(const p of partidos){if(!p.jugado)continue;if(vistos.has(p.id))throw Error('Partido repetido entre fases.');vistos.add(p.id);const raw=fase==='liga'?rows(d,path+'/partidos/'+p.id+'/estadisticas'):record.eventos?.[p.id]||[];const ev=raw.map(({equipo,jugador,goles,amarillas,roja})=>({equipo,jugador,goles,amarillas,roja}));if(!validarEventos(p,ev)){inc++;continue;}for(const e of ev){const k=e.equipo+'-'+e.jugador;if(publica&&!autorizadoPublico(d,path,e.equipo,e.jugador))continue;if(!hist.has(k))continue;sumar(m,k,e);sumar(total,k,e);}}porFase[fase]=m;incompletos[fase]=inc;}
 porFase.total=total;incompletos.total=Object.values(incompletos).reduce((a,b)=>a+b,0);
 const modos=['total',...Object.keys(fases)],estadisticas={};for(const modo of modos){const a=agruparEstadisticas([...porFase[modo].values()],hist,actual,eq,t);estadisticas[modo]=publica?a.map(r=>({alias:r.nombre,goles:r.goles,amarillas:r.amarillas,rojas:r.rojas})):a;}
 return {modos,estadisticas,incompletos};
}
export function hayCopas(estado,config){return !!estado?.copas?.length||!!config?.cupos?.some(n=>Number.isInteger(n)&&n>0);}
export function jornadasResolucion(partidos,equipo,asignadas,accion){return [...new Set(partidos.filter(p=>[p.local,p.visitante].includes(equipo)&&!p.jugado&&!partidos.some(x=>x.fecha===p.fecha&&x.jugado&&[x.local,x.visitante].includes(equipo))).map(p=>p.fecha))].filter(f=>accion==='revocar'?asignadas.includes(f):!asignadas.includes(f));}
