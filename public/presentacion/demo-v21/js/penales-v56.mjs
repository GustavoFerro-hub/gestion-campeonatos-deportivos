// Solo llaves completas, empatadas en el marcador global confirmado.
export function globalEmpatado(l){
 const ps=l?.partidos;if(!Array.isArray(ps)||ps.length<1||ps.length>2||!ps.every(p=>p.jugado===true&&[p.gl,p.gv].every(n=>Number.isInteger(n)&&n>=0&&n<=99)))return null;
 const [a,b]=ps;if(a.local!==l.local||a.visitante!==l.visitante||b&&(b.local!==l.visitante||b.visitante!==l.local))return null;
 const x=a.gl+(b?.gv??0),y=a.gv+(b?.gl??0);return x===y?[x,y]:null;
}
export function elegibles(s,llaves){return s?.etapa==='copas'?llaves.filter(l=>globalEmpatado(l)!==null):[];}
export function elegirLlave(ls,partido,anterior){return ls.find(l=>l.partidos.some(p=>p.id===partido))?.id??ls.find(l=>l.id===anterior)?.id??ls.find(l=>!l.penales)?.id??ls[0]?.id??'';}
