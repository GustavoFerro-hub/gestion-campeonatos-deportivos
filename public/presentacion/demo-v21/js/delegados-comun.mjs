// LM_AVISOS_V53
import {activar as lm53Activar,ejecutar as lm53Ejecutar,mensaje as lm53Mensaje,confirmar as lm53Confirmar,escritura as lm53Escritura,vincularPropiedades as lm53Vincular} from "./avisos-v53.mjs?v=54";
lm53Activar();

import {config,verificarOrigen} from './conexion-render.mjs';
import {initializeApp} from './sesion-demo.mjs';
import {getAuth,setPersistence,browserSessionPersistence} from './sesion-demo.mjs';
import {getFirestore,doc,collection,getDocFromServer,getDocsFromServer,query,limit} from './almacen-demo.mjs';
import {ubicacion} from './delegados-modelo.mjs';
verificarOrigen();const app=initializeApp(config);export const auth=getAuth(app),db=getFirestore(app);await setPersistence(auth,browserSessionPersistence);
export const $=id=>document.getElementById(id), msg=s=>{$('estado').textContent=s;lm53Mensaje(s);};
export function el(tag,text,cl){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cl)n.className=cl;return n;}
export function button(text,fn,cl=''){const b=el('button',text,cl);b.type='button';b.onclick=()=>lm53Ejecutar(async()=>{b.disabled=true;try{await fn();}catch(e){msg(e?.code==='permission-denied'?'Acceso denegado o permiso retirado. Actualizá la página.':String(e?.message||e));}finally{b.disabled=false;}},b);return b;}
export function enlace(text,url){const a=el('a',text,'button secondary');a.href=url;return a;}
export const ligaRef=l=>doc(db,'sparkCandidatas',l),torRef=x=>doc(ligaRef(x.liga),'torneos',x.torneo),equipoRef=x=>doc(torRef(x),'equipos',x.equipo),grantRef=x=>doc(torRef(x),'delegadosEquipo',x.equipo),invRef=x=>doc(torRef(x),'inscripcionesEquipo',x.equipo);
export async function read(r){const s=await getDocFromServer(r);return s.exists()?s.data():null;}
export async function rows(c,n){return (await getDocsFromServer(query(c,limit(n)))).docs.map(s=>({id:s.id,...s.data()}));}
export function urlEquipo(x){return 'delegado.html?'+new URLSearchParams(ubicacion(x));}
export function randomId(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');}
