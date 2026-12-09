// LM_AVISO_REGLAMENTO_V52
export function mostrarAvisoReglamento(tipo,texto){
  const aviso=document.getElementById('lm52ReglamentoEstado');
  if(!aviso)return;
  aviso.dataset.estado=tipo;
  aviso.textContent=texto;
  aviso.hidden=false;
}
export async function guardarReglamentoConAviso(guardar,recargar,avisar=mostrarAvisoReglamento){
  avisar('espera','Guardando reglamento…');
  try{await guardar();}
  catch(e){avisar('error','No se pudo confirmar el guardado. '+(e?.message||'Revisá la conexión y volvé a consultar.'));throw e;}
  avisar('exito','✓ Reglamento guardado correctamente.');
  try{await recargar();}
  catch(e){const mensaje='Reglamento guardado, pero no se pudo actualizar la pantalla. Presioná Actualizar antes de continuar.';avisar('advertencia',mensaje);throw Error(mensaje,{cause:e});}
}
