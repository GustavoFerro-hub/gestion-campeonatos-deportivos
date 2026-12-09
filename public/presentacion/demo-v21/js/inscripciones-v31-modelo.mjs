// Summarize the authorized private inbox without returning player names, DNI or attachments.
// A read failure is propagated; it must never be presented as an empty inbox.
export async function pendientesPorEquipo(invitaciones,leerFicha,contarJugadores,comprobar=()=>{}){
 const salida=[];
 for(let i=0;i<invitaciones.length;i+=4){
  comprobar();
  const grupo=await Promise.all(invitaciones.slice(i,i+4).map(async v=>{
   const [f,n]=await Promise.all([leerFicha(v.id),contarJugadores(v.id)]);
   comprobar();
   if(!Number.isInteger(n)||n<0||n>30)throw Error('Recuento de solicitudes inválido.');
   const ficha=f?.estado==='pendiente',alta=ficha&&!v.nombreEquipo;
   return {id:v.id,nombre:v.nombreEquipo||(ficha&&typeof f.nombre==='string'?f.nombre:'Equipo nuevo'),alta,ficha,jugadores:n};
  }));
  salida.push(...grupo.filter(x=>x.ficha||x.jugadores));
 }
 comprobar();return salida;
}
