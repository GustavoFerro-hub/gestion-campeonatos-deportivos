// LM_DEMO_V61
import {reset} from './almacen-demo.mjs';
const base=new URL('../',import.meta.url);const here=new URL(location.href);
function permitted(url){return url.protocol==='blob:'||url.origin===here.origin&&url.pathname.startsWith(base.pathname);}
const originalOpen=window.open.bind(window);window.open=(url,...args)=>{const u=new URL(url,here);if(!permitted(u)){alert('En la demo no se envían enlaces ni se abren servicios externos.');return null;}return originalOpen(u.href,...args);};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const u=new URL(a.href,here);if(a.dataset.lm21Exit==='si'&&u.origin===here.origin&&u.pathname==='/')return;/* LM_INICIO_V36: only two explicit legal document links may leave the simulation. */if(a.dataset.lm36Legal==='si'&&u.origin===here.origin&&['privacidad.html','terminos.html'].some(n=>u.pathname===new URL('../'+n,base).pathname))return;if(!permitted(u)){e.preventDefault();e.stopImmediatePropagation();alert('Este enlace está fuera del entorno de demostración.');}},true);
const bar=document.createElement('div');bar.className='lm21-bar';const label=document.createElement('strong');label.textContent='DEMO INTERACTIVA · Solo datos inventados · No ingreses DNI, correo ni fotos reales';bar.append(label);
const link=(text,url,exit=false)=>{const a=document.createElement('a');a.textContent=text;a.href=url;if(exit)a.dataset.lm21Exit='si';bar.append(a);};link('Vista pública','portal.html?liga=liga-demostracion&torneo=1');link('Administrar','administracion.html?prueba=1');link('Volver al inicio','/',true);const b=document.createElement('button');b.type='button';b.textContent='Restablecer demo';b.onclick=()=>{if(confirm('¿Borrar solamente tus cambios de demostración?')){reset();location.assign('entrada.html');}};bar.append(b);document.body.prepend(bar);

import "./aviso-demo-v61.mjs?v=portafolio-2";
