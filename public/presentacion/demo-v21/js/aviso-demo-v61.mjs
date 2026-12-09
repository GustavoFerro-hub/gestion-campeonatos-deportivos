// LM_DEMO_V62 — presentación únicamente; política V61 sin cambios.
import {readAll} from './almacen-demo.mjs';
import {contar} from './limites-demo-v61.mjs';
const base=new URL('../',import.meta.url),url=new URL(location.href),page=url.pathname.split('/').at(-1);
if(url.pathname.startsWith(base.pathname)){
 const make=(tag,txt)=>{const e=document.createElement(tag);e.textContent=txt;return e;};
 const link=(txt,target,venta=false)=>{const a=make('a',txt);a.href=new URL(target,base).href;if(venta)a.dataset.lm61Venta='si';return a;};
 const muestra='portal.html?liga=liga-demostracion&torneo=1';
 // El acceso administrativo directo al ejemplo se convierte en consulta pública.
 if(page==='fases-completas.html'&&url.searchParams.get('liga')==='liga-demostracion'&&url.searchParams.get('torneo')==='1')location.replace(new URL(muestra,base).href);
 function montar(){
  if(!document.body)return;
  const bar=document.querySelector('.lm21-bar');if(bar){for(const a of bar.querySelectorAll('a')){if(a.textContent==='Administrar')a.textContent='Mi campeonato de prueba';if(a.textContent==='Vista pública')a.textContent='Ver ejemplo';}const a=link('Inicio de la demo','entrada.html');bar.insertBefore(a,bar.querySelector('button'));}
  if(page==='entrada.html'||page==='index.html'||page==='')return;
  const panel=make('aside','');panel.className='lm61-comercial';panel.setAttribute('aria-label','Límites de la demostración');
  const h=make('strong','Gestión deportiva · Demo de portafolio');
  const info=make('p','Un campeonato editable · Hasta 4 equipos y 5 jugadores por equipo. El ejemplo de 24 equipos es de consulta. Usá únicamente datos ficticios.');
  const status=make('p','');status.setAttribute('aria-live','polite');const links=make('div','');links.className='lm61-enlaces';
  links.append(link('Inicio de la demo','entrada.html'),link('Ver campeonato de ejemplo',muestra),link('Mi campeonato de prueba','administracion.html?prueba=1'));panel.append(h,info,status,links);if(bar)bar.after(panel);else document.body.prepend(panel);
  function pintar(){try{const z=contar(readAll());status.textContent='Tu campeonato de prueba: '+z.equipos+'/4 equipos · '+(z.jugadores.length?z.jugadores.map(j=>j.nombre+': '+j.cantidad+'/5 jugadores').join(' · '):'Todavía no hay jugadores.');}catch{status.textContent='No se pudo consultar la capacidad. Actualizá la demo.';}}
  pintar();window.addEventListener('storage',pintar);document.addEventListener('lm61-datos',pintar);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pintar();});
  // Los rótulos de salida no cambian los manejadores existentes.
  const cambiarSalida=()=>{for(const b of document.querySelectorAll('button,a'))if(b.textContent.trim().toLowerCase()==='cerrar sesión')b.textContent='Salir de la demo';};cambiarSalida();
  if(page==='administracion.html'){
   const t=document.getElementById('torneoNombre'),p=document.getElementById('torneoPanel');if(t&&p){const aviso=make('p','Campeonato de ejemplo: solo consulta. ');aviso.className='lm62-readonly';aviso.append(link('Abrir portal de ejemplo',muestra));aviso.hidden=true;t.after(aviso);
   const modo=()=>{const activo=/ejemplo\s*\(consulta\)/i.test(t.textContent);document.body.classList.toggle('lm62-muestra-admin',activo);aviso.hidden=!activo;};new MutationObserver(modo).observe(t,{childList:true,characterData:true,subtree:true});modo();}
  }
 }
 // La guardia V61 instala la barra en el mismo ciclo de módulos.
 if(document.querySelector('.lm21-bar'))montar();else if(document.readyState==='complete')setTimeout(montar,0);else document.addEventListener('DOMContentLoaded',montar,{once:true});
}
