// Alta de ensayo. La autorización definitiva para escribir ligas sigue siendo Firestore.
export function identificador(nombre){return String(nombre).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40).replace(/-+$/,'');}
export function validarAlta(f,ahora=new Date()){
 const liga=String(f.liga??''),nombre=String(f.nombre??'').trim(),email=String(f.email??'').trim().toLowerCase(),clave=String(f.clave??''),cupo=Number(f.cupo),vence=String(f.vence??'');
 if(!/^[a-z0-9][a-z0-9-]{0,39}$/.test(liga)||!nombre||nombre.length>80||/[\r\n@]|\d{7}/.test(nombre))throw Error('Nombre o identificador de liga inválido.');
 if(!/^[a-z0-9][a-z0-9._+-]{0,63}@example\.invalid$/.test(email))throw Error('Usá un correo ficticio terminado en @example.invalid.');
 if(clave.length<12||clave.length>128||!/[A-Z]/.test(clave)||!/[a-z]/.test(clave)||!/[0-9]/.test(clave)||!/[^A-Za-z0-9]/.test(clave))throw Error('Contraseña de al menos 12 caracteres con mayúscula, minúscula, número y símbolo.');
 if(clave!==f.repetir)throw Error('Las contraseñas no coinciden.');
 if(!/^\d+$/.test(String(f.cupo))||!Number.isInteger(cupo)||cupo<1||cupo>50)throw Error('Cupo entre 1 y 50.');
 const d=new Date(vence+'T00:00:00Z'),hoy=new Date(ahora.getTime()-10800000).toISOString().slice(0,10);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(vence)||!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==vence||vence<hoy)throw Error('Elegí un vencimiento válido, no anterior a hoy.');
 if(!['true','false'].includes(f.activo)||f.confirmado!=='si'||!['nueva','recuperar'].includes(f.modo))throw Error('Confirmá el alta de ensayo.');
 return {liga,nombre,email,clave,cupo,vence,activo:f.activo==='true',modo:f.modo};
}
export function estadoLiga(c,ahora=Date.now()){if(!c.activo)return 'suspendida';const vence=c.vence.toMillis();if(vence<=ahora)return 'vencida';return vence-ahora<=7*86400000?'por-vencer':'activa';}
export async function altaCliente(v,api){
 api.comprobarPropietario();
 if(await api.existe(v.liga))throw Error('El identificador ya existe. Elegí otro o abrí la liga existente.');
 api.comprobarPropietario();
 const uid=await api.cuenta(v.email,v.clave,v.modo);
 api.comprobarPropietario();
 if(typeof uid!=='string'||! /^[A-Za-z0-9_-]{1,128}$/.test(uid)||uid===api.propietario)throw Error('Cuenta no válida para un cliente.');
 try{await api.crearLiga({liga:v.liga,nombre:v.nombre,cupo:v.cupo,vence:v.vence,activo:v.activo},uid);}catch{throw Error('No se confirmó la liga. La cuenta puede haber quedado creada. Consultá la lista antes de usar Recuperar alta interrumpida con el mismo correo y contraseña.');}
 return v.liga;
}
