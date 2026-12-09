// Exclusivo demo: mismo calendario compacto que el simulador V51.
export function comprobarFixture(eq,ps,cal,fixture){
 const expected=fixture(eq,cal,true), m=new Map(ps.map(p=>[p.id,p])), errors=[];
 if(m.size!==ps.length)errors.push('IDs de partidos duplicados');
 const ids=new Set(expected.map(p=>p.id));
 for(const p of ps)if(!ids.has(p.id))errors.push('Partido no previsto: '+p.id);
 for(const p of expected){const r=m.get(p.id);if(!r){errors.push('Falta '+p.id+' (fecha '+p.fecha+')');continue;}if(r.local!==p.local||r.visitante!==p.visitante||r.fecha!==p.fecha)errors.push('Cruce o fecha distinta: '+p.id+' (esperada '+p.fecha+', registrada '+r.fecha+')');else if(r.jugado!==true)errors.push('Pendiente: '+p.id+' (fecha '+p.fecha+')');else if(![r.gl,r.gv].every(n=>Number.isInteger(n)&&n>=0&&n<=99))errors.push('Marcador inválido: '+p.id);}
 if(errors.length||m.size!==expected.length)throw Error('No se cerró la liga. Fixture compacto: '+ps.length+'/'+expected.length+' partidos. '+errors.slice(0,5).join(' · ')+(errors.length>5?' · '+(errors.length-5)+' diferencias más.':'.'));
 return {expected,m};
}
