// Funciones puras. No leen ni escriben Firebase.
export function mesArgentina(ahora=new Date()) {return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit'}).format(ahora);}
export function fechaPrueba(dias,ahora=Date.now()) {if(![7,15,30].includes(dias))throw Error('Duración no válida');return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(ahora+(dias-1)*86400000));}
export function periodoValido(v){return typeof v==='string'&&/^20\d{2}-(0[1-9]|1[0-2])$/.test(v);}
export function totalMensual(cupo){if(!Number.isInteger(cupo)||cupo<1||cupo>50)throw Error('Cupo inválido');return cupo*3000;}
const cents=x=>Number.isSafeInteger(x)&&x>=0?x:null;
export function resumenCobros(rows){const out={previsto:0,usdEquiv:0,usd:0,ars:0,registrados:0,sinRegistro:0,incompletos:0};for(const {liga,pago} of rows){if(liga.activo&&liga.cupo!==0)out.previsto+=totalMensual(liga.cupo);if(!pago){out.sinRegistro++;continue;}out.registrados++;const eq=cents(pago.importeCentavos),v=cents(pago.importeRecibidoCentavos??pago.importeCentavos),m=pago.moneda||'USD';if(eq===null||v===null||!['USD','ARS'].includes(m)){out.incompletos++;continue;}out.usdEquiv+=eq;out[m==='USD'?'usd':'ars']+=v;}return out;}
export function csv(rows){return '\uFEFF'+rows.map(row=>row.map(x=>{let s=String(x??'');if(/^[\s\uFEFF]*[=+@\-\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}).join(';')).join('\r\n');}
export function siguienteCupo(usados,max){if(!Number.isInteger(max)||max<1||max>50)return null;const s=new Set(usados.map(Number));for(let i=1;i<=max;i++)if(!s.has(i))return i;return null;}
export function textoRecordatorio(nombre,estado){return `Hola, te escribo de Gestión deportiva por ${nombre}. ${estado==='vencida'?'El acceso figura vencido.':'Queríamos recordar el próximo vencimiento.'} Revisemos la renovación y los datos de la transferencia. Gracias.`;}
export function enlaceWhatsapp(texto){return 'https://wa.me/?text='+encodeURIComponent(texto);}
export function estadoPlantel(reg,loc){if(!reg||reg.torneo!==loc.torneo||reg.equipo!==loc.equipo||reg.jugador!==loc.jugador)return 'histórica';if(reg.retirado)return 'retirada';return reg.suspendido?'suspendido':'sin suspensión global';}
export function referenciaCarnet(codigo){if(!/^[a-f0-9]{32}$/.test(codigo||''))throw Error('Código inválido');return 'LM-ENSAYO:'+codigo;}

export function marcaPortal(tema,simbolo){if(!['clasico','azul','bordo','violeta'].includes(tema)||!['original','pelota','cancha'].includes(simbolo))throw Error('Elegí una marca de la lista.');return {tema,simbolo};}
