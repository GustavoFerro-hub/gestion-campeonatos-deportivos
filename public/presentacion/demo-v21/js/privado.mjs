// Modelos del piloto: no procesa dinero ni comprueba la identidad real de una persona.
export const METODOS = Object.freeze(['Transferencia','Efectivo','Mercado Pago','Otro']);
export function dni(v) {
  if (typeof v !== 'string' || !/^[0-9]{7,8}$/.test(v)) throw Error('DNI de 7 u 8 dígitos sin puntos.');
  return v.padStart(8,'0');
}
export function periodo(v) {
  if (typeof v !== 'string' || !/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(v)) throw Error('Período inválido.');
  return v;
}
export function importe(v,cupo) {
  if (typeof v !== 'string' || !/^[0-9]{1,7}([.,][0-9]{1,2})?$/.test(v) || !Number.isInteger(cupo) || cupo < 1 || cupo > 50) throw Error('Importe o cupo inválido.');
  const [a,b='']=v.replace(',','.').split('.');
  const n=Number(a)*100+Number(b.padEnd(2,'0'));
  if(n<cupo*3000||n>100000000) throw Error('Importe insuficiente o excesivo.');
  return n;
}
// El vencimiento es exclusivo (00:00 Argentina = 03:00 UTC).
// Avanzar un mes sobre la fecha INCLUSIVE; conservar el día si existe.
export function renovar(ms,ahora=Date.now()) {
  if(!Number.isSafeInteger(ms)||!Number.isFinite(ahora)) throw Error('Fecha inválida.');
  const d=new Date(ms-86400000-10800000);
  if(!Number.isFinite(+d)||d.getUTCHours()!==0||d.getUTCMinutes()!==0||d.getUTCSeconds()!==0||d.getUTCMilliseconds()!==0) throw Error('Fecha de vencimiento inválida.');
  const y=d.getUTCFullYear(),m=d.getUTCMonth(),day=d.getUTCDate();
  const end=new Date(Date.UTC(y,m+2,0)).getUTCDate();
  const result=Date.UTC(y,m+1,Math.min(day,end),3)+86400000;
  if(result<=ahora||result-ms<27*86400000||result-ms>32*86400000) throw Error('La renovación no queda vigente; corregir el plan manualmente.');
  return result;
}
