// LM_DEMO_V61 — política comercial local, sin conexión a Firebase.
export const LIGA_BASE='sparkCandidatas/liga-demostracion';
export const MUESTRA=LIGA_BASE+'/torneos/1';
export const PRUEBA=LIGA_BASE+'/torneos/2';
export const LIMITES=Object.freeze({campeonatos:1,equipos:4,jugadores:5});
export const AVISO='Límite de la demostración de portafolio. Usá el campeonato de prueba y datos ficticios.';
const entries=(d,p)=>Object.entries(d).filter(([k])=>k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/'));
const id=k=>k.split('/').at(-1);
const inside=(k,p)=>k===p||k.startsWith(p+'/');
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const fail=msg=>{throw new Error(msg+' '+AVISO);};
export function contar(d){const equipos=entries(d,PRUEBA+'/equipos');return {equipos:equipos.length,jugadores:equipos.map(([k,v])=>({nombre:v.nombre,cantidad:entries(d,k+'/jugadores').length}))};}
export function validarEscritura(antes,despues){
 if(!despues||typeof despues!=='object'||Array.isArray(despues))fail('Datos de demo inválidos.');
 const ligas=entries(despues,'sparkCandidatas');
 if(ligas.length!==1||ligas[0][0]!==LIGA_BASE||despues[LIGA_BASE]?.cupo!==2)fail('La demo tiene una sola liga y un campeonato editable.');
 if(!despues[MUESTRA]||!despues[PRUEBA]||entries(despues,LIGA_BASE+'/torneos').some(([k])=>k!==MUESTRA&&k!==PRUEBA))fail('Solo se permite el campeonato de prueba.');
 // Identidades, vínculos y referencias de la muestra quedan protegidos junto al torneo.
 const codigos=new Set(),dnis=new Set();
 for(const d of [antes,despues])for(const [k,v] of entries(d,LIGA_BASE+'/padron'))if(String(v?.torneo)==='1')codigos.add(id(k));
 for(const d of [antes,despues])for(const [k,v] of Object.entries(d))if(inside(k,MUESTRA)&&k.endsWith('/vinculo/padron')&&v?.codigo)codigos.add(v.codigo);
 for(const d of [antes,despues])for(const c of codigos){const dni=d[LIGA_BASE+'/identidades/'+c]?.dni;if(dni)dnis.add(String(dni));}
 const excepcion=(k,v)=>(/^sparkCandidatas\/liga-demostracion\/sancionesGenerales\/[a-f0-9]{32}(?:\/historial\/\d+)?$/.test(k)&&!!despues[PRUEBA+'/reusoDemoV66/'+k.split('/')[3]])||k.startsWith(PRUEBA+'/reusoDemoV66/')||(/^sparkCandidatas\/liga-demostracion\/torneos\/2\/equipos\/0[1-4]\/jugadores\/0[1-5]\/vinculo\/padron$/.test(k)&&v&&Object.keys(v).length===1&&despues[PRUEBA+'/reusoDemoV66/'+v.codigo]?.equipo===k.split('/')[5]&&despues[PRUEBA+'/reusoDemoV66/'+v.codigo]?.jugador===k.split('/')[7]);
 const protegido=(k,v)=>!excepcion(k,v)&&(inside(k,MUESTRA)||k.split('/').some(s=>codigos.has(s))||codigos.has(v?.codigo)||k.startsWith(LIGA_BASE+'/indiceDni/')&&dnis.has(k.split('/')[3])||k.includes('~1~')&&k.startsWith('delegadosEnsayo/')||v?.liga==='liga-demostracion'&&String(v?.torneo)==='1'&&k.startsWith('delegadosEnsayo/'));
 for(const k of new Set([...Object.keys(antes),...Object.keys(despues)])){
  if((protegido(k,antes[k])||protegido(k,despues[k]))&&!same(antes[k],despues[k]))fail('El campeonato de 24 equipos es de consulta. Usá el campeonato de prueba para editar.');
  if(k.startsWith(LIGA_BASE+'/torneos/')&&!inside(k,MUESTRA)&&!inside(k,PRUEBA)&&!same(antes[k],despues[k]))fail('No se permite crear otro campeonato.');
 }
 const eq=entries(despues,PRUEBA+'/equipos');
 const reservas=entries(despues,PRUEBA+'/inscripcionesEquipo').filter(([,v])=>!['rechazada','rechazado','cancelada','cancelado','revocada','revocado'].includes(v?.estado));
 // Se cuentan también los lugares reservados; un equipo y su inscripción no se duplican.
 const lugares=new Set([...eq,...reservas].map(([k])=>id(k)));
 if(lugares.size>LIMITES.equipos)fail('El máximo es de 4 equipos.');
 for(const [k] of eq)if(entries(despues,k+'/jugadores').length>LIMITES.jugadores)fail('El máximo es de 5 jugadores por equipo.');
 // No se admiten planteles huérfanos o un quinto equipo por una ruta indirecta.
 for(const k of Object.keys(despues))if(k.startsWith(PRUEBA+'/equipos/')){const p=k.split('/');if(p.length>=8&&p[6]==='jugadores'&&!despues[PRUEBA+'/equipos/'+p[5]])fail('El equipo de la ficha debe existir.');}
 return true;
}
