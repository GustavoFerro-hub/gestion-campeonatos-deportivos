// Ventana de incorporación: no sustituye la autorización ni las reglas del servidor.
export function ventana({invitacion,acceso,liga,torneo,uid,ahora=Date.now()}){
 if(!invitacion?.nombreEquipo||!acceso?.activo||acceso.uid!==uid||invitacion.uid!==uid||acceso.titular!==invitacion.titular||!invitacion.requisitos?.digital)return false;
 if(liga&&(!liga.activo||liga.uid!==acceso.titular||liga.vence.toMillis()<=ahora))return false;
 if(torneo?.pausado)return false;
 return (invitacion.vence?.toMillis?.()||0)>ahora;
}
export function vencimiento(valor,maximo,ahora=Date.now()){
 const n=valor==='vigencia'?maximo:new Date(valor).getTime();
 if(!Number.isFinite(n)||!Number.isFinite(maximo)||n<=ahora||n>maximo)throw Error('Elegí una fecha futura dentro de la vigencia de la liga.');return n;
}
export function primerLugar(ocupados){const set=new Set(ocupados);for(let j=1;j<=30;j++){const id=String(j).padStart(2,'0');if(!set.has(id))return id;}return null;}
