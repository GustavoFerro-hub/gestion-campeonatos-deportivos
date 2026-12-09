const number=(v,max,label)=>{if(!/^\d{1,2}$/.test(String(v))||+v>max)throw Error(label+' inválido (0–'+max+').');return +v;};
export function planActa(p,score,rows,reviewed){
 const gl=number(score.gl,99,'Marcador local'),gv=number(score.gv,99,'Marcador visitante');
 if(!reviewed)throw Error('Confirmá que revisaste las tarjetas de ambos equipos.');
 const keys=new Set(),events=[];let local=0,visitante=0;
 for(const r of rows){const {equipo,jugador}=r,id=equipo+'-'+jugador;if(![p.local,p.visitante].includes(equipo)||!/^\d{2}-\d{2}$/.test(id)||keys.has(id))throw Error('Ficha incorrecta o repetida.');keys.add(id);const goles=number(r.goles,99,'Goles'),amarillas=number(r.amarillas,2,'Amarillas');if(typeof r.roja!=='boolean')throw Error('Roja inválida.');if(equipo===p.local)local+=goles;else visitante+=goles;events.push({id,equipo,jugador,goles,amarillas,roja:r.roja});}
 if(local!==gl||visitante!==gv)throw Error('Los goles atribuidos deben coincidir exactamente: local '+local+'/'+gl+' · visitante '+visitante+'/'+gv+'.');
 return {score:{jugado:true,gl,gv},events};
}
export function cambiosActa(p,old,plan){const prev=new Map(old.map(e=>[e.id,e]));const cambios=[];for(const {id,...e} of plan.events){const a=prev.get(id);if(!a&&!e.goles&&!e.amarillas&&!e.roja)continue;if(a&&['equipo','jugador','goles','amarillas','roja'].every(k=>a[k]===e[k]))continue;cambios.push({id,antes:a??null,despues:{...e,revision:(a?.revision??0)+1}});}if(old.some(e=>!plan.events.some(n=>n.id===e.id)))throw Error('Falta un registro histórico.');return {marcador:!p.jugado||p.gl!==plan.score.gl||p.gv!==plan.score.gv,cambios};}
