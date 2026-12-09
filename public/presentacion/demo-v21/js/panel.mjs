import {readAll} from './almacen-demo.mjs';
import {padronDemo,participacionesDemo,estadisticasDemo,etiquetasFases,jornadasResolucion} from './revision-visual-v66.mjs';
import {seleccionarTorneoDemo,UID as lmDemoUid} from './almacen-demo.mjs';
// LM_AVISOS_V53
import {activar as lm53Activar,ejecutar as lm53Ejecutar,mensaje as lm53Mensaje,confirmar as lm53Confirmar,escritura as lm53Escritura,vincularPropiedades as lm53Vincular} from "./avisos-v53.mjs?v=54";
lm53Activar();
const runTransaction=lm53Escritura(lm53SDK_runTransaction);
import {hoja as lm47Hoja,planteles as lm47Planteles,estadisticas as lm47Stats,sanciones as lm47Sanciones,planilla as lm47Planilla,portada as lm47Portada} from './reportes-v47.mjs?v=47';
import {generarXlsx as lm47Xlsx} from './xlsx-v47.mjs?v=47';
import {indexarTarjetas as lm46Indexar,filaDisciplina as lm46Fila,fechasDisponibles as lm46Fechas,verificarSeleccion as lm46Verificar,claveFicha as lm46Clave} from './tribunal-bandeja-v46.mjs?v=46';
import {planActa as lm45Validar,cambiosActa as lm45Cambios} from './acta-v45.mjs?v=45';
import {agruparEstadisticas as lm43Agrupar} from './estadisticas-v43.mjs?v=43';
// LM_INICIO_V36
import {enlaceIndividual as lm36Inv,enlaceLiga as lm36Liga,invitacionAsignada as lm36Asignada,destinoInicio as lm36Destino} from './inicio-v36-modelo.mjs?v=36';
import {pendientesPorEquipo as lm31Pendientes} from './inscripciones-v31-modelo.mjs';
import {partidosJugados as lm30Partidos,fichasFiltradas as lm30Filtrar,nombreJugador as lm30Nombre,resumenVisible as lm30ResumenVisible} from './goles-v30-modelo.mjs';
// LM_MENU_V23
import {abrirMenu as lm23AbrirMenu,seleccionarMenu as lm23SeleccionarMenu} from './menu-v23.mjs?v=32';
import {montarAprobaciones as lm29Montar} from './transferencias-v29-ui.mjs';
import {armarListado as lm28Armar,filtrar as lm28Filtrar,resumen as lm28Resumen,exportar as lm28Exportar,nombreVisible as lm28Nombre} from './jugadores-v28-modelo.mjs';
import {lugaresEquipos,validarCreacionEquipo,nombreEquipoV22,claveNombreV22,guardarEquipoV22} from './equipos-v22.mjs';
import {camposResultado,camposEvento,leerMarcador,totales,validarMarcador,validarEvento,iguales,restaurar,idsEventos} from './control-deportivo.mjs';
import {planGlobal} from './sancion-global.mjs';
import {jornada,siguienteFecha,marcador,horario,conflictos,codigoCarnet,resumenJornada,textoJornada} from './jornada-modelo.mjs';
import {PREDETERMINADO,MOTIVOS as MOTIVOS_TRIB,validarRegla,calendarioEquipo,progreso,proponer,resolver,bloqueado} from './tribunal-modelo.mjs';
import {siguienteCupo,estadoPlantel,enlaceWhatsapp} from './mejoras-modelo.mjs';
import {rutasIdentidad,prepararSolicitud,prepararPublicacion,comprimirIdentidad,mostrarImagen} from './identidad-visual-v34.mjs';
import {descargar,descargarCSV,carnetSVG} from './mejoras-ui.mjs';
import {identificador,validarAlta,estadoLiga,altaCliente} from './alta-cliente.mjs';
import {leerPdf,descargarPdf} from './requisitos-inscripcion.mjs';
import {config,propietario,verificarOrigen,conexion} from './conexion-render.mjs';
import {initializeApp,deleteApp} from './sesion-demo.mjs';
import {getAuth,connectAuthEmulator,onAuthStateChanged,signInWithEmailAndPassword,signOut,setPersistence,browserSessionPersistence,initializeAuth,inMemoryPersistence,createUserWithEmailAndPassword} from './sesion-demo.mjs';
import {where as lmSelectorWhere,getFirestore,connectFirestoreEmulator,doc,collection,getDocFromServer,getDocsFromServer,query,limit,orderBy,documentId,startAfter,runTransaction as lm53SDK_runTransaction,Timestamp,serverTimestamp} from './almacen-demo.mjs';
import {fixture,tabla,entero,nombre,maxEquipos,maxFechas,CALENDARIOS} from './modelo.mjs';
import {dni,periodo,importe,renovar,METODOS} from './privado.mjs';
import * as extra from './ampliacion.mjs';
import * as cierre from './cierre.mjs';
import {normalizarDni, codigoInterno, altaPlan, trasladoPlan, correccionPlan, retiroPlan} from './padron.mjs';
import {generarXlsx} from './xlsx.mjs';
import {estadoFicha,planillaModelo,dibujarPlanilla} from './planilla.mjs';
import {dibujarReporte} from './reporte-impresion.mjs';
import {validarPlan,vistaSiguiente} from './plan-fases.mjs';
import {prepararBase,huellaBase,abrirBorrador,agregarAccion} from './borrador-fases.mjs';
import {posiciones as posicionesFases} from './fases.mjs';
import {referenciaEnsayo} from './autorizacion-ensayo.mjs';
import {SIN_REQUISITOS,requisitos,fechaNumero,fechaTexto,edadEn,faltantes,resumenRequisitos,MOTIVOS,conflictosPlantilla} from './requisitos-inscripcion.mjs';
import {nuevoToken,fragmentoCanje,primerCupoLibre} from './invitacion-delegado.mjs';
import {leerLote,ejecutarLote,MAX_BYTES} from './carga-lotes.mjs';
const $=id=>document.getElementById(id), msg=s=>{$('mensaje').textContent=s;lm53Mensaje(s);};
verificarOrigen();
const app=initializeApp(config);
const auth=getAuth(app);
const db=getFirestore(app);
await setPersistence(auth,browserSessionPersistence);
let agendaJornada=[], agendaConsultada=false;
let editor=null;
let liga=null,torneo=null,client=null,champ=null,equipos=[],partidos=[],busy=false,identidadSeleccionada=null;
let plantelExportado=null,lm28Datos=null,lm28Generacion=0;
let planFasesActual=null,calendarioActual=null,previewEditorial=null;
let paginasInv=[null],paginaInv=0,siguienteInv=null;
const maxFechaActual=()=>calendarioActual?.maxFecha??maxFechas(champ.calendario);
const refCalendario=(l,t)=>doc(db,'sparkCandidatas',l,'torneos',t,'calendarioOficial','actual');
async function leerCalendario(l,t){const d=await getDocFromServer(refCalendario(l,t));if(!d.exists())return null;const c=d.data();if(c.version!==2||!Number.isInteger(c.maxFecha)||!c.fechas)throw Error('Calendario oficial inválido.');return c;}
const PADRON_PAGINA=50;
let pvPagina=0;
function resetPadron(){$('pvBuscar').value='';$('pvFiltroEstado').value='';$('pvContador').textContent='';if($('uxBuscarPadron'))$('uxBuscarPadron').value='';pvPagina=0;show('padronNav',false);$('padronEstado').textContent='';$('padronAnterior').disabled=true;$('padronSiguiente').disabled=true;}
const padronObligatorio=()=>true;
const owner=()=>auth.currentUser?.uid===propietario;
const refL=l=>doc(db,'sparkCandidatas',l), refT=(l,t)=>doc(db,'sparkCandidatas',l,'torneos',t);
const colT=l=>collection(db,'sparkCandidatas',l,'torneos'), colE=(l,t)=>collection(db,'sparkCandidatas',l,'torneos',t,'equipos'), colP=(l,t)=>collection(db,'sparkCandidatas',l,'torneos',t,'partidos');
const colJ=(l,t,e)=>collection(db,'sparkCandidatas',l,'torneos',t,'equipos',e,'jugadores');
const data=async r=>{const s=await getDocFromServer(r);if(!s.exists())throw Error('Registro inexistente o sin permisos.');return s.data();};
const list=async(c,n)=>(await getDocsFromServer(query(c,limit(n)))).docs.map(s=>({id:s.id,...s.data()}));
const show=(id,v)=>{$(id).hidden=!v;};const wipe=(...ids)=>ids.forEach(id=>$(id).replaceChildren());
function lmNavOriginalClear(){$('suspenderPadron').reset();wipe('globalPadronSalida');gestionRestablecer();jornadaReset();$('soporteLista').replaceChildren();tribunalReset();uxReset();limpiarInscripcionEquipo();limpiarDocumental();wipe('solicitudesComerciales');$('estadoComercialTexto').textContent='';for(const id of ['aceptarComercial','declararComercial','solicitudComercial','ocultarComercial','renovar'])$(id).reset();limpiarEditorial();limpiarIdentidad();resetPadron();limpiarLotes();resetPlanFases();wipe('padronLista','fotosSubidas','pagos','solicitudes','estadisticas','sanciones','catalogos','reporteImpresion');$('enviarSolicitud').reset();$('vincularPadron').reset();$('trasladarPadron').reset();$('suspenderPadron').reset();$('subirFoto').reset();liga=torneo=client=champ=calendarioActual=null;equipos=[];partidos=[];show('ligaPanel',false);show('torneoPanel',false);wipe('listaLigas','listaTorneos','equipos','jugadores','partidos','tabla');reiniciarListaOwner();}
async function prepararLogo(root){await Promise.all([...root.querySelectorAll('.documento-marca img')].map(async img=>{try{await img.decode();}catch{img.remove();}}));}
function node(tag,s){const x=document.createElement(tag);if(s!==undefined)x.textContent=s;return x;}
function fila(root,label,controls=[]){const r=node('div');r.className='fila';r.append(node('span',label),...controls);$(root).append(r);return r;}
function boton(s,fn){const b=node('button',s);b.type='button';b.addEventListener('click',()=>void run(fn));return b;}
function fields(f){return Object.fromEntries(new FormData(f));}
function slug(v){if(typeof v!=='string'||!/^[a-z0-9][a-z0-9-]{0,39}$/.test(v))throw Error('Identificador inválido');return v;}
function fecha(v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v))throw Error('Fecha inválida');const n=Date.parse(v+'T03:00:00Z');if(!Number.isFinite(n))throw Error('Fecha inválida');return Timestamp.fromMillis(n+86400000);}
function aFecha(ts){return new Date(ts.toMillis()-86400000-10800000).toISOString().slice(0,10);}
function slot(v,max,pad=false){return String(entero(v,1,max)).padStart(pad?2:1,'0');}
async function run(fn){if(busy)return;return lm53Ejecutar(()=>lm53Original(fn));}
async function lm53Original(fn){if(busy)return;busy=true;const uid=auth.currentUser?.uid;$('sesion').inert=true;$('login').inert=true;try{await fn();if(uid&&uid!==auth.currentUser?.uid){clear();throw Error('La sesión cambió.');}msg('Operación confirmada.');}catch(e){msg('No se confirmó la operación: '+(e.code||e.message||'error')+'. Actualizá los datos si es necesario.');lm53Mensaje('No se confirmó la operación: '+(e.code||e.message||'error')+'. Actualizá los datos si es necesario.','error');}finally{busy=false;$('sesion').inert=false;$('login').inert=false;}}
function form(id,fn){$(id).addEventListener('submit',e=>{e.preventDefault();const f=fields(e.currentTarget);void run(()=>fn(f));});}
function click(id,fn){$(id).addEventListener('click',()=>void run(fn));}
async function create(r,v){await runTransaction(db,async tx=>{if((await tx.get(r)).exists())throw Error('Posición ocupada.');tx.set(r,{...v,revision:1});});}
async function update(r,rev,changes){await runTransaction(db,async tx=>{const s=await tx.get(r);if(!s.exists()||s.data().revision!==rev)throw Error('Los datos cambiaron. Actualizá antes de guardar.');tx.update(r,{...changes,revision:rev+1});});}
async function lmNavOriginalAbrir(l){clear();liga=slug(l);client=await data(refL(liga));$('ligaNombre').textContent=client.nombre;$('plan').textContent='Demo gratuita · Un campeonato editable y un ejemplo de consulta';$('modoPadron').textContent=padronObligatorio(liga)?'Padrón: código interno privado. No se solicita DNI.':'Modo de regresión anterior: fichas sin vincular permitidas.';show('campoPadronAlta',padronObligatorio(liga));$('jugador').elements.codigo.required=padronObligatorio(liga);$('jugador').elements.codigo.value='';show('ligaPanel',true);show('editarPlan',owner());show('pagosPanel',owner());show('comercialCliente',!owner());show('comercialOwner',owner());show('documentalOwner',owner());show('documentalCliente',!owner());if(owner()){const f=$('editarPlan').elements;f.cupo.value=client.cupo;f.vence.value=aFecha(client.vence);f.activo.value=String(client.activo);}await torneos();uxResumen();}
async function lmCupoOriginalTorneos(){wipe('listaTorneos');const existentes=await list(colT(liga),50);const libre=siguienteCupo(existentes.map(t=>t.id),client.cupo);$('crearTorneo').elements.slot.value=libre??'';for(const t of existentes){fila('listaTorneos',`${t.id}. ${t.nombre} · ${t.pausado?'Pausado':'Activo'}${+t.id>client.cupo?' · fuera del cupo':''}`,[boton(t.id==='1'?'Ver ejemplo':'Administrar prueba',()=>t.id==='1'?location.assign('portal.html?liga=liga-demostracion&torneo=1'):abrirT(t.id))]);}}
async function lmNavOriginalAbrirT(t){jornadaReset();uxResetTorneo();limpiarInscripcionEquipo();limpiarEditorial();reiniciarInv();resetPlanFases();limpiarIdentidad();$('crearLote').reset();wipe('estadoLoteAdmin');wipe('fotosSubidas','solicitudes','estadisticas','sanciones','catalogos','reporteImpresion');$('subirFoto').reset();show('torneoPanel',false);wipe('equipos','partidos','tabla','jugadores');torneo=t;champ=await data(refT(liga,t));calendarioActual=champ.cerrado?await leerCalendario(liga,t):null;equipos=await list(colE(liga,t),24);partidos=await list(colP(liga,t),552);$('torneoNombre').textContent=champ.nombre;$('sancion').elements.desde.max=$('sancion').elements.hasta.max=maxFechaActual();$('formatoActual').textContent=t==='2'?(champ.calendario==='doble24'?'Ida y vuelta':'Liga')+' · Hasta 4 equipos (demo)':({clasico:'Liga clásica (16)',liga24:'Liga ampliada (24)',doble24:'Ida y vuelta (24)'})[champ.calendario||'clasico'];$('lm22Estado').hidden=t==='2';$('torneoEstado').textContent=(champ.pausado?'Pausado':'Activo')+(champ.cerrado?' · equipos cerrados':' · equipos abiertos');show('torneoPanel',true);show('pausar',owner());show('controlVista',owner());show('controlDetalles',owner());$('enlaceVista').href='portal.html?'+new URLSearchParams({liga,torneo:t});$('lm59IrFases').href='fases-completas.html?'+new URLSearchParams({liga,torneo:t})+'#tribunalFases';$('lm59IrFases').hidden=!['liga24','doble24'].includes(champ.calendario);$('enlaceCompeticionCompleta').href='fases-completas.html?'+new URLSearchParams({liga,torneo:t});show('enlaceCompeticionCompleta',['liga24','doble24'].includes(champ.calendario));uxRenderEquipos();tribunalEquipos();uxResumen();renderResultados();await cargarPlanFases();}
function renderResultados(){lm30RenderPartidos();jornadaRender();wipe('partidos','tabla');const noms=new Map(equipos.map(e=>[e.id,e.nombre]));for(const p of [...partidos].sort((a,b)=>a.fecha-b.fecha||a.id.localeCompare(b.id))){const a=node('input'),b=node('input');for(const x of [a,b]){x.type='number';x.min=0;x.max=99;}a.value=p.gl;b.value=p.gv;a.disabled=b.disabled=true;a.setAttribute('aria-label','Goles local '+p.id);b.setAttribute('aria-label','Goles visitante '+p.id);const tarjeta=fila('partidos',`Fecha ${p.fecha} · ${noms.get(p.local)} — ${noms.get(p.visitante)} · ${p.jugado?'Jugado':'Pendiente'} · Código ${p.id}`,[a,b,boton('Editar partido',()=>controlAbrir(p.id)),boton('Planilla PDF',()=>imprimirPlanilla(p.id))]);tarjeta.dataset.fecha=String(p.fecha);tarjeta.dataset.estado=p.jugado?'jugado':'pendiente';}uxPrepararFechas();
const table=node('table'),head=node('thead'),tr=node('tr');['Equipo','PJ','PG','PE','PP','GF','GC','DG','Pts'].forEach(x=>tr.append(node('th',x)));head.append(tr);table.append(head);const body=node('tbody');for(const a of tabla(equipos,partidos)){const tr=node('tr');for(const x of ['nombre','pj','pg','pe','pp','gf','gc','dg','pts'])tr.append(node('td',a[x]));body.append(tr);}table.append(body);$('tabla').append(table);}
form('formLogin',async f=>{await signInWithEmailAndPassword(auth,f.email,f.clave);$('formLogin').reset();});
click('salir',async()=>{await signOut(auth);clear();});
// Tribunal por código estable: lectura bajo demanda y resolución explícita del organizador.
let trib=null;
function tribunalReset(){lm46Reset();trib=null;$('tribunalGlobal').hidden=true;$('tribunalGlobal').reset();wipe('tribunalGlobalSalida');wipe('tribunalSalida','tribunalJugadores','tribunalFechas');$('tribunalEquipo').replaceChildren(new Option('Elegí un equipo',''));$('tribunalAccion').reset();$('tribunalAccion').hidden=true;$('tribunalRegla').reset();delete $('tribunalRegla').dataset.revision;$('tribunalEstado').textContent='Consultá el reglamento y seleccioná un jugador.';}
function tribunalEquipos(){tribunalReset();for(const e of equipos)$('tribunalEquipo').append(new Option(e.nombre,e.id));}
function tribunalRef(k){return sub('tribunalLiga',codigoInterno(k));}
async function tribunalRegla(){const d=await getDocFromServer(sub('reglamentoDisciplina','actual'));const r=d.exists()?d.data():{...PREDETERMINADO,revision:0};for(const k of ['amarillas','porAmarillas','doble','roja'])$('tribunalRegla').elements[k].value=r[k];$('tribunalRegla').elements.proponer.checked=r.proponer;$('tribunalRegla').dataset.revision=String(r.revision);return r;}
click('tribunalConsultarRegla',tribunalRegla);
form('tribunalRegla',async f=>{const r=validarRegla({amarillas:+f.amarillas,porAmarillas:+f.porAmarillas,doble:+f.doble,roja:+f.roja,proponer:f.proponer==='si'});const ref=sub('reglamentoDisciplina','actual'),revision=Number($('tribunalRegla').dataset.revision);if(!Number.isInteger(revision))throw Error('Consultá primero el reglamento.');if(revision===0)await create(ref,r);else await update(ref,revision,r);await tribunalRegla();trib=null;$('tribunalAccion').hidden=true;wipe('tribunalSalida','tribunalFechas');$('tribunalEstado').textContent='Reglamento guardado. Consultá nuevamente al jugador.';lm46Invalidar();});
$('tribunalEquipo').addEventListener('change',()=>{trib=null;$('tribunalGlobal').hidden=true;wipe('tribunalGlobalSalida');wipe('tribunalSalida','tribunalFechas','tribunalJugadores');$('tribunalAccion').hidden=true;});
click('tribunalConsultarEquipo',async()=>{const e=$('tribunalEquipo').value;if(!equipos.some(x=>x.id===e))throw Error('Elegí equipo.');trib=null;$('tribunalGlobal').hidden=true;wipe('tribunalGlobalSalida');wipe('tribunalSalida','tribunalFechas','tribunalJugadores');$('tribunalAccion').hidden=true;for(const j of await list(colJ(liga,torneo,e),30))$('tribunalJugadores').append(new Option(j.alias+' · N.º '+j.dorsal,j.id));});
$('tribunalJugadores').addEventListener('change',()=>{trib=null;$('tribunalGlobal').hidden=true;wipe('tribunalGlobalSalida');wipe('tribunalSalida','tribunalFechas');$('tribunalAccion').hidden=true;});
async function tribunalConsultar(){if(!lm46Rapida)lm46Tab('manual');$('tribunalGlobal').hidden=true;wipe('tribunalGlobalSalida');const e=$('tribunalEquipo').value,j=$('tribunalJugadores').value,loc={torneo,equipo:e,jugador:j},l=liga,u=auth.currentUser?.uid;if(!e||!j)throw Error('Elegí equipo y jugador.');trib=null;$('tribunalAccion').hidden=true;wipe('tribunalSalida','tribunalFechas');const link=await data(refVinculo(l,loc)),k=codigoInterno(link.codigo),reg=await data(refPadron(l,k));if(reg.torneo!==torneo||reg.equipo!==e||reg.jugador!==j||reg.retirado)throw Error('Elegí la ficha vigente del jugador.');const [ficha,ps,r,ds,h,tor]=await Promise.all([data(refJugador(l,loc)),list(colP(l,torneo),552),tribunalRegla(),getDocFromServer(tribunalRef(k)),list(subcol('tribunalLiga',k,'historial'),201),data(refT(l,torneo))]);const actual=ds.exists()?ds.data():null;h.sort((a,b)=>a.revision-b.revision);if(h.length!==(actual?.revision||0))throw Error('Historial incompleto: no se puede resolver.');const ev={};for(const p of calendarioEquipo(ps,e).filter(p=>p.jugado)){const d=await getDocFromServer(sub('partidos',p.id,'estadisticas',e+'-'+j));if(d.exists())ev[p.id]=d.data();}if(l!==liga||loc.torneo!==torneo||u!==auth.currentUser?.uid)throw Error('Cambió el contexto.');const z=proponer(r,ps,e,ev,h,actual?.fechas||[]);trib={l,u,loc,k,actual,ps,h,origen:'manual',regla:r,ev,editable:tor.cerrado&&!tor.pausado};$('tribunalGlobal').hidden=false;$('tribunalGlobal').reset();$('tribunalGlobalSalida').textContent=reg.suspendido?'Suspendido en todos los campeonatos':'Sin suspensión general';const root=$('tribunalSalida');root.append(node('h4',ficha.alias+' · '+equipos.find(x=>x.id===e).nombre),node('p',`Amarillas simples en esta ficha: ${z.amarillas} · faltan ${z.restan} para el próximo umbral. Revisá el acta: doble amarilla/roja inferidas del registro. Los eventos de fichas anteriores no se suman aquí.`));
 const prog=progreso(actual?.fechas||[],ps,e);root.append(node('h4','Jornadas asignadas'));for(const p of prog)root.append(node('p',`Fecha ${p.fecha}: ${p.estado}`));if(!prog.length)root.append(node('p','Sin jornadas asignadas por este tribunal. Pueden existir sanciones anteriores o globales.'));if(prog.length&&!prog.some(x=>x.estado==='Pendiente'))root.append(node('p','Sin partidos pendientes en las jornadas asignadas del equipo actual. Revisar si hubo traslado o descanso.'));
 root.append(node('h4','Propuestas para revisar'));for(const p of z.propuestas){const x=node('div');x.className='trib-card';x.append(node('strong',MOTIVOS_TRIB[p.tipo]+' · fecha '+p.fecha),node('p',p.fechas.length?'Jornadas sugeridas: '+p.fechas.join(', '):'No hay suficientes partidos pendientes en esta fase. Resolver manualmente con el tribunal.'));if(p.fechas.length&&trib.editable)x.append(boton('Preparar resolución',()=>{trib.origen=p.origen;$('tribunalAccion').elements.accion.value='aplicar';$('tribunalAccion').elements.motivo.value=p.tipo;for(const c of $('tribunalFechas').querySelectorAll('input'))c.checked=p.fechas.includes(+c.value);$('tribunalOrigen').textContent='Propuesta: '+MOTIVOS_TRIB[p.tipo];lm66EstadoJornadas();}));root.append(x);}if(!z.propuestas.length)root.append(node('p','Sin propuestas nuevas para esta ficha.'));
 const hist=node('details');hist.append(node('summary','Historial de resoluciones ('+h.length+')'));let anterior=[];for(const item of h){const cambios=item.accion==='aplicar'?item.fechas.filter(x=>!anterior.includes(x)):anterior.filter(x=>!item.fechas.includes(x));hist.append(node('p',`Revisión ${item.revision} · ${item.accion} · ${MOTIVOS_TRIB[item.motivo]} · jornadas ${cambios.join(', ')} · ${item.fecha?.toDate?.().toLocaleString('es-AR')||'fecha no disponible'}`));anterior=item.fechas;}root.append(hist);
 if(trib.editable){$('tribunalAccion').reset();$('tribunalOrigen').textContent='Resolución manual';for(const f of [...new Set([...calendarioEquipo(ps,e).filter(p=>!p.jugado).map(p=>p.fecha),...(actual?.fechas||[])])].sort((a,b)=>a-b)){const label=node('label'),c=node('input');c.type='checkbox';c.name='fecha';c.value=String(f);label.append(c,node('span','Fecha '+f+((actual?.fechas||[]).includes(f)?' · asignada':'')));$('tribunalFechas').append(label);}$('tribunalAccion').hidden=false;lm66EstadoJornadas();}
 $('tribunalEstado').textContent=trib.editable?'Seleccioná jornadas y confirmá la resolución.':'Consulta histórica: las resoluciones nuevas requieren fixture cerrado, fase de liga no cerrada oficialmente y torneo activo.';}
click('tribunalConsultarJugador',tribunalConsultar);
click('tribunalManual',async()=>{if(!trib)return;trib.origen='manual';$('tribunalOrigen').textContent='Resolución manual';for(const c of $('tribunalFechas').querySelectorAll('input'))c.checked=false;lm66EstadoJornadas();});
async function lm46Resolver(f,confirmar=true){const x=trib;if(!x?.editable||x.l!==liga||x.loc.torneo!==torneo||x.u!==auth.currentUser?.uid)throw Error('Consultá nuevamente al jugador.');const sel=[...$('tribunalFechas').querySelectorAll('input:checked')].map(c=>+c.value);if(x.origen!=='manual'&&f.accion==='aplicar'&&x.h.some(h=>h.accion==='aplicar'&&h.origen===x.origen))throw Error('Propuesta ya resuelta.');if(confirmar&&!lm53Confirmar('¿Confirmar resolución disciplinaria de ensayo?'))return false;const ref=tribunalRef(x.k);await runTransaction(db,async tx=>{const [s,reg,conf,tor]=await Promise.all([tx.get(ref),tx.get(refPadron(x.l,x.k)),tx.get(sub('reglamentoDisciplina','actual')),tx.get(refT(x.l,torneo))]);const p=reg.data(),a=s.exists()?s.data():null;if(!p||p.retirado||p.torneo!==torneo||p.equipo!==x.loc.equipo||p.jugador!==x.loc.jugador||(a?.revision||0)!==(x.actual?.revision||0)||(conf.exists()?conf.data().revision:0)!==x.regla.revision||!tor.data()?.cerrado||tor.data().pausado )throw Error('Cambió la ficha, el reglamento o el torneo. Consultá nuevamente.');const refs=calendarioEquipo(x.ps,x.loc.equipo).filter(p=>sel.includes(p.fecha)).map(p=>doc(colP(x.l,torneo),p.id));const actuales=await Promise.all(refs.map(r=>tx.get(r)));if(x.origen!=='manual'&&f.accion==='aplicar'){for(const partido of calendarioEquipo(x.ps,x.loc.equipo).filter(p=>p.jugado)){const d=await tx.get(sub('partidos',partido.id,'estadisticas',x.loc.equipo+'-'+x.loc.jugador));if((d.exists()?d.data().revision:0)!==(x.ev[partido.id]?.revision||0))throw Error('Cambió un acta. Consultá de nuevo.');}}if(actuales.some(d=>!d.exists()))throw Error('Cambió el fixture.');const ps=actuales.map(d=>({id:d.id,...d.data()}));const v=resolver({actual:a,accion:f.accion,seleccion:sel,motivo:f.motivo,origen:f.accion==='revocar'?'manual':x.origen,partidos:ps,equipo:x.loc.equipo,max:maxFechaActual()});if(v.revision>200)throw Error('Límite de historial alcanzado.');const d={...v,actor:x.u,fecha:serverTimestamp()};tx.set(ref,d);tx.set(doc(ref,'historial',String(v.revision)),d);});if(!lm46Rapida){lm46Invalidar();await tribunalConsultar();}return true;}
function lm66EstadoJornadas(){const f=$('tribunalAccion'),b=f.querySelector('button:not([type])'),cs=[...$('tribunalFechas').querySelectorAll('input')];if(!trib?.editable){b.disabled=true;return;}const valid=jornadasResolucion(trib.ps,trib.loc.equipo,trib.actual?.fechas||[],f.elements.accion.value);for(const c of cs){c.disabled=!valid.includes(+c.value);if(c.disabled)c.checked=false;}b.disabled=!cs.some(c=>c.checked&&!c.disabled);$('lm66JornadasAviso').textContent=valid.length?'Seleccioná las jornadas disponibles.':'No hay jornadas disponibles para esta acción. La infracción queda registrada; no se aplica una suspensión general automáticamente.';}
$('tribunalAccion').addEventListener('change',lm66EstadoJornadas);
form('tribunalAccion',lm46Resolver);
click('tribunalAvisar',async()=>{if(!trib)throw Error('Consultá un jugador primero.');const text='Hola, hay una resolución disciplinaria de ensayo para revisar con el organizador de la liga. Por favor consultá los datos por el canal privado acordado.';window.open(enlaceWhatsapp(text),'_blank','noopener,noreferrer');});

onAuthStateChanged(auth,u=>{clear();$('altaCliente').reset();delete $('altaCliente').elements.liga.dataset.editado;$('altaImporte').textContent='Cupo simulado de prueba';$('altaResultado').textContent='';show('login',!u);show('sesion',!!u);show('propietario',owner());show('delegadoPanel',false);$('sesion').dataset.lm36Invitacion='no';$('lm36DelegadoNav').hidden=true;$('lm36AvisoInv').hidden=true;$('usuario').textContent=u?u.email||u.uid:'';msg(u?'Sesión iniciada.':'Ingresá a la demostración.');if(u){if(lm36Destino({owner:owner(),demo:true,ligaDirecta:!!lm36Liga(location.search)})==='propietario'){location.replace('propietario.html');return;}void conexion.activar().catch(()=>{});precargarLigaCliente();}});
form('crearLiga',async f=>{if(!owner())throw Error('Solo propietario');await create(refL(slug(f.liga)),{uid:extra.uidValido(f.uid),nombre:nombre(f.nombre,80),cupo:entero(f.cupo,0,50),activo:true,vence:fecha(f.vence)});await abrir(f.liga);});
let ownerPaginas=[null],ownerPagina=0,ownerSiguiente=null,ownerLigas=[];
function reiniciarListaOwner(){ownerPaginas=[null];ownerPagina=0;ownerSiguiente=null;ownerLigas=[];$('buscarLigaOwner').value='';$('filtroLigaOwner').value='';$('ligasAnterior').disabled=$('ligasSiguiente').disabled=true;$('estadoListaLigas').textContent='Consultá las ligas para ver su estado.';}
function exigirOwner(){if(!owner())throw Error('Solo propietario.');}
function precargarLigaCliente(){const q=new URLSearchParams(location.search);if(q.has('invitacion'))return;const l=q.get('liga');if(l&&/^[a-z0-9][a-z0-9-]{0,39}$/.test(l)){$('abrirLiga').elements.liga.value=l;if(owner()&&q.get('seccion')==='cobros')void run(async()=>{await abrir(l);uxIr('pagosPanel');});}}
function enlaceCliente(l){return new URL('administracion.html?'+new URLSearchParams({liga:l}),location.href).href;}
function mostrarEnlace(root,l){const box=node('div');box.className='owner-enlace';const input=node('input');input.readOnly=true;input.value=enlaceCliente(l);input.setAttribute('aria-label','Enlace de acceso del cliente');input.addEventListener('focus',()=>input.select());const b=boton('Copiar acceso',async()=>{exigirOwner();await navigator.clipboard.writeText(input.value);});box.append(input,b);root.append(box);}
async function consultarLigasOwner(p){exigirOwner();const c=collection(db,'sparkCandidatas'),cursor=ownerPaginas[p];const q=query(c,orderBy(documentId()),...(cursor?[startAfter(cursor)]:[]),limit(100));const snap=await getDocsFromServer(q);exigirOwner();ownerLigas=snap.docs.map(d=>({id:d.id,...d.data()}));ownerPagina=p;ownerSiguiente=snap.size===100?snap.docs.at(-1):null;$('ligasAnterior').disabled=p===0;$('ligasSiguiente').disabled=!ownerSiguiente;renderLigasOwner();}
function renderLigasOwner(){wipe('listaLigas');if(!owner())return;const buscar=uxNormal($('buscarLigaOwner').value),estado=$('filtroLigaOwner').value;const filtradas=ownerLigas.filter(c=>uxNormal(c.nombre+' '+c.id).includes(buscar)&&(!estado||estadoLiga(c)===estado));$('estadoListaLigas').textContent='Página '+(ownerPagina+1)+' · '+filtradas.length+' de '+ownerLigas.length+' ligas consultadas. Filtros de esta página.';for(const c of filtradas){const card=node('article');card.className='owner-card';const status=estadoLiga(c);const badge=node('span',({'activa':'Activa','por-vencer':'Por vencer','vencida':'Vencida','suspendida':'Suspendida'})[status]);badge.className='owner-estado '+status;const info=node('p',c.id+' · '+c.cupo+' campeonatos · USD '+(c.cupo*30)+'/mes · vence '+aFecha(c.vence));const acciones=node('div');acciones.className='owner-atajos';acciones.append(boton('Abrir / gestionar',()=>abrir(c.id)),boton(c.activo?'Suspender acceso':'Reactivar acceso',async()=>{exigirOwner();if(!lm53Confirmar((c.activo?'Suspender':'Reactivar')+' acceso de '+c.nombre+'? No cambia cupo ni vencimiento.'))return;await update(refL(c.id),c.revision,{activo:!c.activo});await consultarLigasOwner(ownerPagina);}));card.append(node('h4',c.nombre),badge,info,acciones);mostrarEnlace(card,c.id);$('listaLigas').append(card);}}
click('listarLigas',async()=>{reiniciarListaOwner();await consultarLigasOwner(0);});click('ligasAnterior',()=>consultarLigasOwner(ownerPagina-1));click('ligasSiguiente',async()=>{if(!ownerSiguiente)return;ownerPaginas[ownerPagina+1]=ownerSiguiente;await consultarLigasOwner(ownerPagina+1);});$('buscarLigaOwner').addEventListener('input',renderLigasOwner);$('filtroLigaOwner').addEventListener('change',renderLigasOwner);
const altaForm=$('altaCliente');altaForm.elements.nombre.addEventListener('input',()=>{if(!altaForm.elements.liga.dataset.editado)altaForm.elements.liga.value=identificador(altaForm.elements.nombre.value);});altaForm.elements.liga.addEventListener('input',()=>{altaForm.elements.liga.dataset.editado=altaForm.elements.liga.value?'si':'';});altaForm.elements.cupo.addEventListener('input',()=>{$('altaImporte').textContent='Cupos simulados: '+Number(altaForm.elements.cupo.value);});
form('altaCliente',async f=>{exigirOwner();const v=validarAlta(f);if(v.modo==='recuperar'&&!lm53Confirmar('Usá esta opción solo para recuperar una cuenta creada en un alta interrumpida que controlás. ¿Continuar?'))return;const sesion=auth.currentUser.uid;const comprobarPropietario=()=>{if(!owner()||auth.currentUser.uid!==sesion)throw Error('Cambió la sesión de propietario.');};
 try{const l=await altaCliente(v,{propietario,comprobarPropietario,existe:async l=>(await getDocFromServer(refL(l))).exists(),cuenta:async(email,clave,modo)=>{const secundaria=initializeApp(config,'alta-cliente-'+crypto.randomUUID());let temporal;try{temporal=initializeAuth(secundaria,{persistence:inMemoryPersistence});const cred=modo==='nueva'?await createUserWithEmailAndPassword(temporal,email,clave):await signInWithEmailAndPassword(temporal,email,clave);return cred.user.uid;}catch(e){if(e.code==='auth/email-already-in-use')throw Error('El correo ya tiene cuenta. No se vinculó automáticamente. Si es un alta interrumpida, elegí Recuperar alta interrumpida.');throw e;}finally{try{if(temporal)await signOut(temporal);}finally{await deleteApp(secundaria);}}},crearLiga:async(v,uid)=>{comprobarPropietario();await create(refL(v.liga),{uid,nombre:v.nombre,cupo:v.cupo,activo:v.activo,vence:fecha(v.vence)});}});
 altaForm.reset();delete altaForm.elements.liga.dataset.editado;$('altaImporte').textContent='Cupo simulado de prueba';$('altaResultado').textContent='Cuenta y liga creadas. Compartí el acceso y entregá la contraseña inicial por separado. No se registró un pago.';mostrarEnlace($('altaResultado'),l);await abrir(l);
 }finally{altaForm.elements.clave.value='';altaForm.elements.repetir.value='';}});
form('abrirLiga',f=>abrir(f.liga));
form('editarPlan',async f=>{const l=liga;await update(refL(l),client.revision,{cupo:entero(f.cupo,0,50),vence:fecha(f.vence),activo:f.activo==='true'});await abrir(l);});
form('crearTorneo',lmCupoCrear);
click('pausar',async()=>{await update(refT(liga,torneo),champ.revision,{pausado:!champ.pausado});await abrirT(torneo);});
form('crearEquipo',f=>lm22CrearNombre(f.nombre));
form('jugador',async()=>{throw Error('Los jugadores se incorporan mediante inscripciones enviadas por el delegado y aprobadas por el organizador.');});
click('generar',async()=>{
 const l=liga,t=torneo,uid=auth.currentUser?.uid;let tor=await data(refT(l,t)),eq=await list(colE(l,t),24);
 const sigue=()=>{if(!uid||uid!==auth.currentUser?.uid||l!==liga||t!==torneo)throw Error('Cambió la sesión o el torneo.');};sigue();fixture(eq,tor.calendario,true);
 if(!tor.cerrado){
  if(planFasesActual)validarPlan(datosPlan(planFasesActual),eq.length);
  const reservas=(await list(collection(db,'sparkCandidatas',l,'torneos',t,'inscripcionesEquipo'),24)).filter(i=>i.nombreEquipo==='');sigue();
  if(reservas.some(i=>i.vence.toMillis()>Date.now()))throw Error('Hay cupos de equipos nuevos con enlaces vigentes. Aprobá los equipos, revocá o liberá los cupos antes de cerrar el fixture.');
  if(!lm53Confirmar((reservas.length?'Hay '+reservas.length+' cupos sin equipo aprobado que quedarán fuera. ':'')+'¿Cerrar la lista de equipos y asignar fechas consecutivas? No se podrán agregar equipos después.'))throw Error('Cancelado.');
  const token=await auth.currentUser.getIdToken();sigue();
  await conexion.solicitar('/gestion?'+new URLSearchParams({liga:l,torneo:t}),{body:{accion:'cerrarEquipos',revision:tor.revision},token,antes:sigue,aviso:msg});
 }
 sigue();tor=await data(refT(l,t));if(!tor.cerrado)throw Error('Cierre no confirmado.');
 const cal=await leerCalendario(l,t);eq=await list(colE(l,t),24);
 const existentes=await list(colP(l,t),552),esperados=fixture(eq,tor.calendario,!!cal),map=new Map(esperados.map(p=>[p.id,p]));
 if(cal&&(Object.keys(cal.fechas).length!==esperados.length||esperados.some(p=>cal.fechas[p.id]!==p.fecha)))throw Error('El calendario no coincide.');
 if(existentes.some(p=>!map.has(p.id)||p.fecha!==map.get(p.id).fecha))throw Error('El fixture existente no coincide. Revisión necesaria.');
 const presentes=new Set(existentes.map(p=>p.id));for(const {id,...p} of esperados){sigue();if(presentes.has(id))continue;const r=doc(colP(l,t),id);await runTransaction(db,async tx=>{const s=await tx.get(r);if(!s.exists())tx.set(r,p);else if(s.data().fecha!==p.fecha)throw Error('Conflicto de fixture');});}
 sigue();await abrirT(t);
});
click('refrescar',()=>abrirT(torneo));
const refPlan=(l,t)=>doc(db,'sparkCandidatas',l,'torneos',t,'formatos','configuracion');
function resetPlanFases(){show('borradorFasesPanel',false);wipe('borradorFasesContenido');planFasesActual=null;show('planFasesPanel',false);show('vistaFases',false);$('planFases').reset();opcionesPlanFases();$('planFasesEstado').textContent='';wipe('vistaFasesResultado');}
function opcionesPlanFases(){const f=$('planFases').elements,g=f.siguiente.value==='grupos',c=!g||f.finalCopa.value==='true';for(const k of ['grupos','pasan','arrastre','dobleGrupos','finalCopa'])f[k].disabled=!g;for(const k of ['copaDoble','tercerPuesto'])f[k].disabled=!c;if(g){if(+f.grupos.value<2)f.grupos.value='4';if(+f.pasan.value<1)f.pasan.value='2';}}
$('planFases').addEventListener('change',opcionesPlanFases);
function datosPlan(d){const {revision,...p}=d;return p;}
async function cargarPlanFases(){
 if(!['liga24','doble24'].includes(champ.calendario))return;
 const l=liga,t=torneo,uid=auth.currentUser?.uid,s=await getDocFromServer(refPlan(l,t));
 if(liga!==l||torneo!==t||uid!==auth.currentUser?.uid)return;
 planFasesActual=s.exists()?s.data():null;
 if(planFasesActual){const f=$('planFases').elements;for(const [k,v] of Object.entries(datosPlan(planFasesActual)))f[k].value=String(v);}
 opcionesPlanFases();
 show('planFasesPanel',true);show('planFases',!champ.cerrado&&!champ.pausado&&+t<=client.cupo);
 show('vistaFases',!!planFasesActual&&champ.cerrado);show('borradorFasesPanel',!!planFasesActual&&champ.cerrado);
 $('planFasesEstado').textContent=planFasesActual?'Plan guardado en Firestore (revisión '+planFasesActual.revision+'). '+(champ.cerrado?'Configuración bloqueada.':'Podés editarlo antes de generar el fixture.')+' Clasifican '+planFasesActual.clasificados+' a '+(planFasesActual.siguiente==='grupos'?planFasesActual.grupos+' grupos'+(planFasesActual.finalCopa?' y luego copa':''):'copa directa')+'.':(champ.cerrado?'Sin plan previo. No se puede agregar después del cierre de equipos.':'Todavía no hay plan guardado.');
}
form('planFases',async f=>{
 if(!champ||champ.cerrado||champ.pausado||!['liga24','doble24'].includes(champ.calendario))throw Error('No se puede configurar este torneo.');
 const g=f.siguiente==='grupos',c=!g||f.finalCopa==='true';
 const p=validarPlan({siguiente:f.siguiente,clasificados:entero(f.clasificados,2,24),grupos:g?entero(f.grupos,2,12):0,pasan:g?entero(f.pasan,1,12):0,arrastre:g?f.arrastre:'cero',dobleGrupos:g&&f.dobleGrupos==='true',finalCopa:g&&c,copaDoble:c&&f.copaDoble==='true',tercerPuesto:c&&f.tercerPuesto==='true'});
 const l=liga,t=torneo,r=refPlan(l,t);if(planFasesActual)await update(r,planFasesActual.revision,p);else await create(r,p);await cargarPlanFases();
});
click('vistaFases',async()=>{
 wipe('vistaFasesResultado');const l=liga,t=torneo,uid=auth.currentUser?.uid;
 const [tor,eq,ps,p]=await Promise.all([data(refT(l,t)),list(colE(l,t),24),list(colP(l,t),552),data(refPlan(l,t))]);
 if(liga!==l||torneo!==t||uid!==auth.currentUser?.uid)throw Error('Cambió la sesión.');
 if(!tor.cerrado)throw Error('La lista de equipos sigue abierta.');
 const f=vistaSiguiente(eq,ps,tor.calendario,datosPlan(p));const root=$('vistaFasesResultado');
 root.append(node('p','Vista previa no oficial. No guarda ni modifica partidos. Los marcadores de liga todavía pueden corregirse.'));
 if(f.tipo==='grupos')for(const g of f.grupos){root.append(node('h4','Grupo '+g.nombre));for(const e of g.equipos)root.append(node('p',e.nombre+' · puntos de arrastre: '+e.arrastre));root.append(node('p',g.partidos.length+' partidos previstos'));}
 else{const r=f.rondas[0];root.append(node('h4',r.nombre));for(const e of r.libres)root.append(node('p',e.nombre+' · pase libre'));for(const x of r.llaves)root.append(node('p',x.local.nombre+' — '+x.visitante.nombre));}
});


// El diario se reconstruye desde la liga guardada, sin modificar los partidos originales.
const refBorrador=(l,t)=>doc(db,'sparkCandidatas',l,'torneos',t,'borradoresFases','actual');
async function contextoBorrador(){
 const l=liga,t=torneo,uid=auth.currentUser?.uid,r=refBorrador(l,t);
 const [tor,eq,ps,p,s]=await Promise.all([data(refT(l,t)),list(colE(l,t),24),list(colP(l,t),552),data(refPlan(l,t)),getDocFromServer(r)]);
 if(l!==liga||t!==torneo||uid!==auth.currentUser?.uid||!tor.cerrado)throw Error('Cambió el torneo o la sesión.');
 const b=prepararBase(eq,ps,tor.calendario,p),base=await huellaBase(b);if(l!==liga||t!==torneo||uid!==auth.currentUser?.uid)throw Error('Cambió la sesión.');
 return {l,t,uid,r,b,base,d:s.exists()?s.data():null,editable:!tor.pausado&&+t<=client.cupo};
}
async function guardarBorrador(c,accion,reiniciar=false){
 // Solo al abrir, crear, reiniciar o avanzar se relee la liga completa; un marcador de borrador usa la revisión del diario.
 // Si se corrige la liga desde otra sesión, al reabrir/avanzar se detecta la huella distinta. Nunca se oficializa el diario.
 const n=reiniciar||!c.d||accion==='A'?await contextoBorrador():c;
 if(!n.editable||n.l!==liga||n.t!==torneo||n.uid!==auth.currentUser?.uid||n.l!==c.l||n.t!==c.t||n.uid!==c.uid||n.base!==c.base||n.d?.revision!==c.d?.revision)throw Error('El torneo o el borrador cambió. Volvé a abrirlo.');
 if(!reiniciar&&n.d&&n.d.base!==n.base)throw Error('La liga cambió. No se pueden conservar automáticamente los resultados.');
 const diario=reiniciar||!n.d?'':agregarAccion(n.b,n.d.diario,accion),revision=(n.d?.revision||0)+1;
 if(n.d)await update(n.r,n.d.revision,{base:n.base,diario});else await create(n.r,{base:n.base,diario});
 if(n.l!==liga||n.t!==torneo||n.uid!==auth.currentUser?.uid)throw Error('Cambió la sesión.');
 renderBorrador({...n,d:{base:n.base,diario,revision}});
}
function marcadorBorrador(label,v){const x=node('input');x.type='number';x.min=0;x.max=99;x.value=v??'';x.setAttribute('aria-label',label);return x;}
async function mostrarBorrador(){
 wipe('borradorFasesContenido');renderBorrador(await contextoBorrador());
}
function renderBorrador(c){
 wipe('borradorFasesContenido');const root=$('borradorFasesContenido');
 if(!c.d){root.append(node('p','La liga inicial está completa. Podés iniciar el borrador.'));if(c.editable)root.append(boton('Crear borrador',()=>guardarBorrador(c,null)));return;}
 if(c.d.base!==c.base){root.append(node('p','Bloqueado: cambió la liga inicial o su configuración. Los datos anteriores siguen guardados hasta que decidas reemplazarlos.'));if(c.editable)root.append(boton('Reiniciar borrador',async()=>{if(lm53Confirmar('¿Descartar los resultados del borrador anterior? No se modificará la liga.'))await guardarBorrador(c,null,true);}));return;}
 let s;try{s=abrirBorrador(c.b,c.d.diario);}catch(e){root.append(node('p','Diario incompatible. No se muestran resultados como válidos.'));if(c.editable)root.append(boton('Reiniciar borrador',async()=>{if(lm53Confirmar('¿Descartar el diario incompatible? No se modificará la liga.'))await guardarBorrador(c,null,true);}));return;}
 const f=s.fases.at(-1),editable=c.editable&&!f.cerrada&&!s.campeon;
 root.append(node('p','Borrador privado · revisión '+c.d.revision+' · '+f.tipo));
 const historial=node('details');historial.append(node('summary','Historial del borrador'));
 for(const pasada of s.fases.slice(1)){
  if(pasada.tipo==='grupos'&&pasada.cerrada){for(const g of pasada.grupos){historial.append(node('h4','Grupo '+g.nombre));const noms=new Map(g.equipos.map(x=>[x.id,x.nombre]));for(const p of g.partidos)historial.append(node('p',noms.get(p.local)+' '+p.gl+' — '+p.gv+' '+noms.get(p.visitante)));}}
  if(pasada.tipo==='copa')for(const r of (pasada.cerrada?pasada.rondas:pasada.rondas.slice(0,-1))){historial.append(node('h4',r.nombre));for(const l of [...r.llaves,...(r.tercerPuesto?[r.tercerPuesto]:[])])historial.append(node('p',l.local.nombre+' — '+l.visitante.nombre+' · Ida '+l.ida.join('–')+(l.vuelta?' · Vuelta '+l.vuelta.join('–'):'')+(l.penales?' · Penales '+l.penales.join('–'):'')));}
 }
 root.append(historial);
 if(s.campeon){root.append(node('h4','Campeón del borrador: '+s.campeon.nombre));if(s.tercero)root.append(node('p','Tercer puesto: '+s.tercero.nombre));return;}
 if(f.tipo==='grupos'){
  for(const [gi,g] of f.grupos.entries()){
   root.append(node('h4','Grupo '+g.nombre));const nombres=new Map(g.equipos.map(x=>[x.id,x.nombre]));
   for(const x of posicionesFases(f)[gi].filas)root.append(node('p',x.nombre+' · PJ '+x.pj+' · Pts '+x.pts+' · DG '+x.dg));
   for(const [pi,p] of g.partidos.entries()){
    const a=marcadorBorrador('Goles local',p.jugado?p.gl:null),b=marcadorBorrador('Goles visitante',p.jugado?p.gv:null);a.disabled=b.disabled=!editable;
    const controles=editable?[a,b,boton('Guardar',()=>guardarBorrador(c,['G',gi,pi,entero(a.value,0,99),entero(b.value,0,99)].join(':')))]:[a,b];
    fila('borradorFasesContenido','Fecha '+p.fecha+' · '+nombres.get(p.local)+' — '+nombres.get(p.visitante),controles);
   }
  }
 }else{
  const r=f.rondas.at(-1);root.append(node('h4',r.nombre));for(const e of r.libres)root.append(node('p',e.nombre+' · pase libre'));
  for(const [i,l] of [...r.llaves.entries(),...(r.tercerPuesto?[[-1,r.tercerPuesto]]:[])]){
   const vals=[...(l.ida||[null,null]),...(l.vuelta||[null,null]),...(l.penales||[null,null])],labels=['Ida local','Ida visitante','Vuelta local','Vuelta visitante','Penales del primer equipo','Penales del segundo equipo'];
   const ins=labels.map((label,j)=>marcadorBorrador(label,vals[j]));ins.forEach((x,j)=>x.disabled=!editable||(!l.doble&&(j===2||j===3)));
   const controles=[...ins];if(editable)controles.push(boton('Guardar llave',()=>{const v=ins.map((x,j)=>j>=2&&(x.disabled||x.value==='')?'-':entero(x.value,0,99));return guardarBorrador(c,['C',i,...v].join(':'));}));
   fila('borradorFasesContenido',(i===-1?'Tercer puesto · ':'')+l.local.nombre+' — '+l.visitante.nombre+' (ida; vuelta si corresponde; penales si hay empate)',controles);
  }
 }
 if(editable)root.append(boton('Confirmar y avanzar borrador',async()=>{if(lm53Confirmar('¿Avanzar el borrador? Se exige completar todos los partidos y resolver empates de clasificación.'))await guardarBorrador(c,'A');}));
 if(f.cerrada)root.append(node('p','Fase finalizada en borrador.'));
}
click('abrirBorradorFases',mostrarBorrador);

// No se persiste el DNI en localStorage ni se añade a la plantilla deportiva.
function limpiarIdentidad(){identidadSeleccionada=null;show('guardarIdentidad',false);$('guardarIdentidad').reset();$('estadoIdentidad').textContent='';}
async function lm28ConsultarIdentidad(f){throw Error('La demo V66 no solicita DNI. Consultá el padrón o carnet.');
 limpiarIdentidad();const {l,sigue}=lm22Contexto(),loc={torneo,equipo:slot(f.equipo,24,true),jugador:slot(f.jugador,30,true)};sigue();
 const link=await data(refVinculo(l,loc));sigue();const k=codigoInterno(link.codigo), ref=refIdent(l,k), snap=await getDocFromServer(ref);sigue();
 identidadSeleccionada={k,ref,revision:snap.exists()?snap.data().revision:0};
 $('guardarIdentidad').elements.dni.value=snap.exists()?snap.data().dni:'';$('guardarIdentidad').elements.dni.readOnly=!owner();$('guardarIdentidad').querySelector('button:not([type])').hidden=!owner();$('borrarIdentidad').hidden=!owner();show('guardarIdentidad',true);
 $('estadoIdentidad').textContent='Identidad privada de ensayo. Corrección y retiro: solo propietario.';
}
form('identidad',lm28ConsultarIdentidad);
form('guardarIdentidad',async f=>{
 if(!owner())throw Error('Solo propietario.');const sel=identidadSeleccionada;if(!sel||!sel.revision)throw Error('Identidad inexistente.');
 const nuevo=normalizarDni(f.dni),l=liga;await runTransaction(db,async tx=>{const old=await tx.get(sel.ref);if(!old.exists()||old.data().revision!==sel.revision)throw Error('Revisión obsoleta.');const plan=correccionPlan(old.data(),nuevo);const idx=refIndice(l,nuevo);if((await tx.get(idx)).exists())throw Error('DNI ya registrado.');tx.delete(refIndice(l,plan.anterior));tx.set(idx,{codigo:sel.k});tx.set(sel.ref,plan.identidad);});limpiarIdentidad();
});
click('borrarIdentidad',async()=>{
 if(!owner())throw Error('Solo propietario.');const sel=identidadSeleccionada;if(!sel||!sel.revision)throw Error('Identidad inexistente.');if(!lm53Confirmar('¿Retirar el DNI y su índice privado e invalidar los resúmenes deportivos y las noticias/escudos publicados de toda la liga? Deberás revisarlos y publicarlos nuevamente. La ficha histórica privada permanece; no equivale a una baja completa.'))throw Error('Cancelado.');
 const l=liga,r=refPadron(l,sel.k),priv=doc(db,'sparkCandidatas',l,'privacidadPublica','actual');await runTransaction(db,async tx=>{const [i,reg,p]=await Promise.all([tx.get(sel.ref),tx.get(r),tx.get(priv)]);if(!i.exists()||!reg.exists()||i.data().revision!==sel.revision)throw Error('Identidad modificada.');const rev=p.exists()?p.data().revision:0;if(!Number.isSafeInteger(rev)||rev<0||rev>=Number.MAX_SAFE_INTEGER)throw Error('Revisión de privacidad inválida.');const plan=retiroPlan(reg.data(),i.data());tx.delete(refIndice(l,plan.dni));tx.delete(sel.ref);tx.set(r,plan.registro);tx.set(priv,{revision:rev+1});});limpiarIdentidad();
});
// Ensayo comercial: API autenticada, sin claves privadas en navegador.
const VERSION_COMERCIAL='comercial-2026-12-01-borrador-v1';
async function pedirComercial(accion,body={},t='1'){if(!liga||!auth.currentUser)throw Error('Abrí una liga primero.');const l=liga,u=auth.currentUser,token=await u.getIdToken();return conexion.solicitar('/gestion?'+new URLSearchParams({liga:l,torneo:t}),{body:{accion,...body},token,antes:()=>{if(auth.currentUser?.uid!==u.uid||liga!==l)throw Error('Cambió la sesión o liga.');},aviso:msg});}
async function estadoComercial(){const r=await pedirComercial('comercialEstado');$('estadoComercialTexto').textContent=`Versión ${r.version} · ${r.aceptado?'Aceptación de ensayo registrada':'Pendiente de aceptación'} · Datos: ${r.declaraciones?.datos?'declarados en ensayo':'no declarados'} · Imágenes: ${r.declaraciones?.imagenes?'declaradas en ensayo':'no declaradas'}`;if(!owner()){const f=$('declararComercial').elements;f.datos.checked=r.declaraciones?.datos===true;f.imagenes.checked=r.declaraciones?.imagenes===true;}}
click('estadoComercial',estadoComercial);
// Registro privado de ensayo: no modifica padrón, publicaciones ni permisos reales.
const VERSION_DOCUMENTAL='documental-2026-12-01-ensayo-v1';
const REVISIONES_DOCUMENTALES=['facturacion','bajas','soporte','conservacion','proveedores','autorizaciones','solicitudes','capacidad'];
let revisionDocumental=null, jugadorDocumental=null;
function limpiarDocumental(){const badge=$('uxPermisos');if(badge)badge.replaceChildren();revisionDocumental=jugadorDocumental=null;for(const id of ['documentalRevision','documentalBuscar','documentalGuardar'])$(id).reset();for(const id of ['documentalEstadoTexto','documentalJugador'])$(id).textContent='';wipe('documentalHistorialLista','documentalPagosLista','documentalSolicitudesLista','documentalParticipaciones');show('documentalGuardar',false);}
const fechaDocumental=n=>Number.isFinite(n)?new Date(n).toLocaleDateString('es-AR',{timeZone:'America/Argentina/Buenos_Aires'}):'sin fecha';
async function estadoDocumental(){const r=await pedirComercial('documentalEstado');if(r.version!==VERSION_DOCUMENTAL||r.datosReales!==false)throw Error('Versión documental incompatible.');revisionDocumental=r.revision;const total=REVISIONES_DOCUMENTALES.filter(k=>r.revisiones[k]===true).length;$('documentalEstadoTexto').textContent=`${total} de ${REVISIONES_DOCUMENTALES.length} temas marcados como revisados · modo ensayo · datos reales bloqueados`;if(owner()){for(const k of REVISIONES_DOCUMENTALES)$('documentalRevision').elements[k].checked=r.revisiones[k]===true;$('documentalRevision').elements.confirmado.checked=false;}}
click('documentalActualizar',estadoDocumental);
form('documentalRevision',async f=>{if(!owner()||revisionDocumental===null)throw Error('Consultá primero el estado.');await pedirComercial('documentalRevision',{version:VERSION_DOCUMENTAL,revision:revisionDocumental,revisiones:Object.fromEntries(REVISIONES_DOCUMENTALES.map(k=>[k,f[k]==='si'])),confirmado:f.confirmado==='si'});await estadoDocumental();});
function mostrarDocumental(r){jugadorDocumental=r;const d=r.registro;$('documentalJugador').textContent=`Código ${r.codigo} · ${r.retirado?'retirado · solo revocación': 'ficha existente'} · ${d?'revisión '+d.revision+' · privado '+(d.privado?'sí':'no')+' · público '+(d.publico?'sí':'no')+' · imagen '+(d.imagenes?'sí':'no'):'sin autorización registrada'}`;const f=$('documentalGuardar');f.reset();if(d){for(const k of ['privado','publico','imagenes'])f.elements[k].checked=d[k]===true;f.elements.referencia.value=d.referencia;f.elements.referenciaImagen.value=d.referenciaImagen;}show('documentalGuardar',!owner());uxPermisos(d,r.retirado);const out=$('documentalParticipaciones');out.replaceChildren(node('h4','Autorizaciones por campeonato (solo consulta)'));for(const p of participacionesDemo(readAll(),'sparkCandidatas/'+liga,r.codigo)){const card=node('div');card.className='lm66-permiso';card.append(node('strong',p.campeonato+' · '+p.equipo),node('p','Participación: '+(p.privado?'registrada':'no autorizada')+' · Difusión: '+(p.publico?'autorizada':'no autorizada')),node('p','Portal: '+p.motivo));out.append(card);} }
async function consultarDocumental(codigo){wipe('uxPermisos','documentalParticipaciones','documentalHistorialLista');jugadorDocumental=null;show('documentalGuardar',false);$('documentalJugador').textContent='';const l=liga,u=auth.currentUser?.uid;const r=await pedirComercial('documentalBuscar',{codigo});if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió el contexto.');mostrarDocumental(r);}
form('documentalBuscar',async f=>consultarDocumental(f.codigo));
form('documentalGuardar',async f=>{if(owner()||!jugadorDocumental)throw Error('Consultá primero una ficha.');const x=jugadorDocumental;const r=await pedirComercial('documentalGuardar',{codigo:x.codigo,version:VERSION_DOCUMENTAL,revision:x.registro?.revision??0,privado:f.privado==='si',publico:f.publico==='si',imagenes:f.imagenes==='si',referencia:f.referencia,referenciaImagen:f.referenciaImagen||'',confirmado:f.confirmado==='si'});mostrarDocumental({...x,registro:r.registro});wipe('documentalHistorialLista');});
click('documentalHistorial',async()=>{if(!jugadorDocumental)throw Error('Consultá primero una ficha.');wipe('documentalHistorialLista');const r=await pedirComercial('documentalHistorial',{codigo:jugadorDocumental.codigo});for(const d of r.historial)fila('documentalHistorialLista',`Rev. ${d.revision} · ${fechaDocumental(d.fecha)} · privado ${d.privado?'sí':'no'} · público ${d.publico?'sí':'no'} · imagen ${d.imagenes?'sí':'no'} · ${d.referencia}${d.referenciaImagen?' · '+d.referenciaImagen:''}`);if(!r.historial.length)fila('documentalHistorialLista','Sin cambios registrados.');});
click('documentalPagos',async()=>{wipe('documentalPagosLista');const r=await pedirComercial('documentalPagos');for(const d of r.pagos)fila('documentalPagosLista',`${d.periodo} · ${d.moneda} ${(d.importeRecibidoCentavos/100).toFixed(2)} · vence ${fechaDocumental(d.vence-86400000)} · ensayo`);if(!r.pagos.length)fila('documentalPagosLista','Sin transferencias de ensayo vinculadas.');});
click('documentalSolicitudes',async()=>{wipe('documentalSolicitudesLista');const r=await pedirComercial('documentalSolicitudes');for(const d of r.solicitudes)fila('documentalSolicitudesLista',`${d.tipo} · ${d.referencia} · ${d.estado} · ${fechaDocumental(d.creado)}`);if(!r.solicitudes.length)fila('documentalSolicitudesLista','Sin solicitudes registradas.');});

form('aceptarComercial',async f=>{await pedirComercial('comercialAceptar',{version:VERSION_COMERCIAL,confirmado:f.confirmado==='si'});await estadoComercial();});
form('declararComercial',async f=>{await pedirComercial('comercialDeclarar',{version:VERSION_COMERCIAL,datos:f.datos==='si',imagenes:f.imagenes==='si'});await estadoComercial();});
form('solicitudComercial',async f=>{const r=await pedirComercial('comercialSolicitud',{tipo:f.tipo,referencia:f.referencia,confirmado:f.confirmado==='si'});$('estadoComercialTexto').textContent='Solicitud de ensayo registrada: '+r.id;$('solicitudComercial').reset();});
async function solicitudesComerciales(){wipe('solicitudesComerciales');const r=await pedirComercial('comercialListar');for(const q of r.solicitudes){const next=q.estado==='pendiente'?'en-revision':q.estado==='en-revision'?'cerrada-ensayo':null;fila('solicitudesComerciales',`${q.tipo} · ${q.referencia} · ${q.estado} · ${q.id}`,next?[boton(next==='en-revision'?'Marcar en revisión':'Cerrar ensayo',async()=>{if(!lm53Confirmar('¿Cambiar estado de la solicitud de ensayo? Esto no elimina datos personales.'))return;await pedirComercial('comercialAtender',{id:q.id,revision:q.revision,estado:next,confirmado:true});await solicitudesComerciales();})]:[]);}}
click('listarSolicitudesComerciales',solicitudesComerciales);
form('ocultarComercial',async f=>{if(!lm53Confirmar('¿Ocultar todo el portal de este torneo ficticio y retirar contenido editorial? No borra las fichas privadas.'))return;await pedirComercial('comercialOcultar',{confirmado:f.confirmado==='si'},slot(f.torneo,50));$('estadoComercialTexto').textContent='Vista pública retirada. Las fichas privadas permanecen.';});
async function verPagos(){if(!owner())throw Error('Solo propietario.');wipe('pagos');for(const p of (await list(collection(db,'sparkCandidatas',liga,'pagos'),100)).sort((a,b)=>b.id.localeCompare(a.id)))fila('pagos',`${p.id} · ${p.moneda||'USD'} ${((p.importeRecibidoCentavos??p.importeCentavos)/100).toFixed(2)} · ${p.metodo}${p.cotizacionCentavos?' · BNA '+(p.cotizacionCentavos/100).toFixed(2):''} · vence ${aFecha(p.venceNueva)} · ensayo`);}
click('verPagos',verPagos);
form('renovar',async f=>{if(!owner())throw Error('Solo propietario.');const l=liga;if(!lm53Confirmar('¿Registrar transferencia ficticia y avanzar el vencimiento un mes? No se mueve dinero.'))return;await pedirComercial('comercialRenovar',{revision:client.revision,periodo:f.periodo,fechaPago:f.fechaPago,moneda:f.moneda,importe:f.importe,cotizacion:f.cotizacion||'',confirmado:f.confirmado==='si'});await abrir(l);await verPagos();});

// Módulos de prepublicación.
const sub=(...parts)=>doc(db,'sparkCandidatas',liga,'torneos',torneo,...parts);
const subcol=(...parts)=>collection(db,'sparkCandidatas',liga,'torneos',torneo,...parts);
async function guardarRevision(r,v){const s=await getDocFromServer(r);if(s.exists())await update(r,s.data().revision,v);else await create(r,v);}
form('evento',async()=>{throw Error('Registrá los goles y tarjetas desde el editor de partido.');});
click('verEstadisticas',lm43Resumen);
form('sancion',async f=>{await guardarRevision(sub('equipos',extra.equipoId(f.equipo),'jugadores',extra.jugadorId(f.jugador),'disciplina','sancion'),extra.sancion(f,maxFechaActual()));wipe('sanciones');});
click('verSanciones',async()=>{wipe('sanciones');for(const e of await list(colE(liga,torneo),24))for(const j of await list(colJ(liga,torneo,e.id),30)){const s=await getDocFromServer(sub('equipos',e.id,'jugadores',j.id,'disciplina','sancion'));if(s.exists()&&s.data().activa)fila('sanciones',`${e.nombre} · ${j.alias}: fechas ${s.data().desde}–${s.data().hasta}`);}});
form('sponsor',async f=>{await guardarRevision(sub('patrocinadores',extra.sponsorId(f.slot)),extra.patrocinador(f));wipe('catalogos');});
form('foto',async f=>{await guardarRevision(sub('galeria',extra.fotoId(f.slot)),extra.foto(f));wipe('catalogos');});
click('verCatalogos',async()=>{wipe('catalogos');for(const x of await list(subcol('patrocinadores'),12))fila('catalogos',`Patrocinador ${x.id}: ${x.nombre} · ${x.web||'Sin enlace'} · ${x.visible?'Visible':'Oculto'}`);for(const x of await list(subcol('galeria'),20)){const img=node('img');img.src={escudo:'liga-192.png',cancha:'muestras/cancha.svg',pelota:'muestras/pelota.svg'}[x.muestra];img.alt='Ilustración ficticia';img.width=80;img.height=80;fila('catalogos',`Imagen ${x.id}: ${x.titulo} · ${x.visible?'Visible':'Oculta'}`,[img]);}});
click('alternarVista',async()=>{if(!owner())throw Error('Solo propietario.');const r=sub('vista','marcadores'),s=await getDocFromServer(r);if(s.exists())await update(r,s.data().revision,{visible:!s.data().visible});else await create(r,{visible:true});});
form('crearInvitacion',async f=>{const v=extra.invitacion(f);await create(sub('invitaciones',extra.invitacionId(f.slot)),{...v,vence:Timestamp.fromMillis(Date.now()+86400000)});wipe('solicitudes');});
async function guardarSolicitud(l,t,i,v){const r=doc(db,'sparkCandidatas',l,'torneos',t,'invitaciones',i,'solicitud','registro'); // Sin lectura de solicitudes por el delegado.
 await runTransaction(db,async tx=>{tx.set(r,{...v,estado:'pendiente',creado:serverTimestamp()});});}
async function lm36ComprobarInv(uid){const c=lm36Inv(location.search);if(!c||!uid||owner())return null;const s=await getDocFromServer(doc(db,'sparkCandidatas',c.l,'torneos',c.t,'invitaciones',c.i));return auth.currentUser?.uid===uid&&s.exists()&&lm36Asignada(s.data(),uid)?c:null;}
function lm36MostrarInv(c){const a=$('enviarSolicitud').elements;a.liga.value=c.l;a.torneo.value=c.t;a.invitacion.value=String(Number(c.i));$('enviarLote').elements.liga.value=c.l;$('enviarLote').elements.torneo.value=c.t;$('sesion').dataset.lm36Invitacion='si';show('delegadoPanel',true);$('delegadoPanel').scrollIntoView({block:'start'});}
async function lm36ExigirInv(){const c=await lm36ComprobarInv(auth.currentUser?.uid);if(!c)throw Error('Invitación no disponible para esta cuenta.');return c;}
function enlaceInvitacion(l,t,i){const a=node('a','Abrir enlace de inscripción');a.href='administracion.html?'+new URLSearchParams({liga:l,torneo:t,invitacion:i});a.target='_blank';a.rel='noopener noreferrer';return a;}
form('enviarSolicitud',async f=>{const c=await lm36ExigirInv();await guardarSolicitud(c.l,c.t,c.i,{...extra.inscripcion(f),referencia:referenciaEnsayo(f.referencia,f.autorizacion)});$('enviarSolicitud').reset();lm36MostrarInv(c);});
function limpiarLotes(){$('enviarLote').reset();$('crearLote').reset();wipe('estadoLoteDelegado','estadoLoteAdmin');}
async function archivoLote(f,tipo){if(!f.archivo||f.archivo.size<1||f.archivo.size>MAX_BYTES||!f.archivo.name.toLowerCase().endsWith('.csv'))throw Error('Seleccioná CSV UTF-8 de hasta 32 KB.');return leerLote(await f.archivo.text(),tipo,f);}
async function loteUI(f,tipo){
 const admin=tipo==='invitaciones',uid=auth.currentUser?.uid,l=admin?liga:slug(f.liga),t=admin?torneo:slot(f.torneo,50),root=admin?'estadoLoteAdmin':'estadoLoteDelegado',formId=admin?'crearLote':'enviarLote';
 const sigue=()=>!!uid&&uid===auth.currentUser?.uid&&(!admin||(l===liga&&t===torneo));
 wipe(root);try{
 const filas=await archivoLote(f,tipo);if(!sigue())throw Error('Sesión modificada.');
 if(!lm53Confirmar(`¿Procesar ${filas.length} registros ficticios? Liga ${l}, torneo ${t}. Invitaciones: ${filas.map(x=>x.id).join(', ')}. Se conserva lo confirmado si hay un error.`))throw Error('Cancelado.');
 const guardar=admin?({id,v})=>create(doc(db,'sparkCandidatas',l,'torneos',t,'invitaciones',id),{...v,vence:Timestamp.fromMillis(Date.now()+86400000)}):({id,v})=>guardarSolicitud(l,t,id,v);
 const r=await ejecutarLote(filas,guardar,sigue,(id,estado)=>fila(root,`Invitación ${id}: ${estado}`));
 if(!sigue())throw Error('Sesión modificada; consultar estado con el administrador.');
 fila(root,`${r.confirmadas} de ${r.total} confirmadas. ${r.confirmadas===r.total?'Lote completo.':'Lote detenido. Consultá al administrador antes de reenviar registros no confirmados.'}`);
 if(admin)wipe('solicitudes');if(r.confirmadas!==r.total)throw Error('Lote incompleto; revisar el estado por invitación.');
 }finally{$(formId).reset();}
}
form('enviarLote',async f=>{const c=await lm36ExigirInv();try{await loteUI({...f,liga:c.l,torneo:c.t},'solicitudes');}finally{if(auth.currentUser&&await lm36ComprobarInv(auth.currentUser.uid))lm36MostrarInv(c);}});
form('crearLote',f=>loteUI(f,'invitaciones'));
function reiniciarInv(){paginasInv=[null];paginaInv=0;siguienteInv=null;$('invNav').hidden=true;}
async function verSolicitudes(){wipe('solicitudes');const cursor=paginasInv[paginaInv],snap=await getDocsFromServer(query(subcol('invitaciones'),orderBy(documentId()),...(cursor?[startAfter(cursor)]:[]),limit(30)));const pagina=snap.docs.map(d=>({id:d.id,...d.data()}));siguienteInv=pagina.length===30?pagina.at(-1).id:null;$('invNav').hidden=false;$('invPagina').textContent='Página '+(paginaInv+1)+' · '+pagina.length+' invitaciones';$('invAnterior').disabled=paginaInv===0;$('invSiguiente').disabled=!siguienteInv;for(const v of pagina){const r=sub('invitaciones',v.id,'solicitud','registro'),s=await getDocFromServer(r);const vigente=v.vence.toMillis()>Date.now(),estadoInv=vigente?'Vigente':'Vencida o revocada';const revocar=vigente?[boton('Revocar invitación',async()=>{if(!lm53Confirmar('¿Cerrar esta invitación para nuevos envíos? Los envíos existentes se conservan y la posición no podrá reutilizarse.'))throw Error('Cancelado.');await update(sub('invitaciones',v.id),v.revision,{vence:serverTimestamp()});await verSolicitudes();})]:[];if(!s.exists()){fila('solicitudes',`Invitación ${v.id} · ${estadoInv} · sin envío`,[...revocar,...(vigente?[enlaceInvitacion(liga,torneo,v.id)]:[])]);continue;}const x=s.data();const controles=x.estado==='pendiente'?[boton('Aprobar',async()=>{const referencia=referenciaEnsayo(x.referencia,'si');if(!lm53Confirmar('¿Verificaste la autorización individual de ensayo '+referencia+'?'))throw Error('Cancelado.');await runTransaction(db,async tx=>{const ss=await tx.get(r);if(!ss.exists()||ss.data().estado!=='pendiente')throw Error('Solicitud modificada.');const q=ss.data();if(q.referencia!==referencia)throw Error('Solicitud modificada.');const loc={torneo,equipo:v.equipo,jugador:v.jugador},plan=altaPlan(loc,{alias:q.alias,dorsal:q.dorsal},q.dni);await crearVinculado(tx,liga,plan,referenciaEnsayo(q.referencia,'si'),client.uid,v.id);tx.set(r,{estado:'aprobada',creado:q.creado});});await verSolicitudes();}),boton('Rechazar',async()=>{await runTransaction(db,async tx=>{const ss=await tx.get(r);if(!ss.exists()||ss.data().estado!=='pendiente')throw Error('Solicitud modificada.');tx.set(r,{estado:'rechazada',creado:ss.data().creado});});await verSolicitudes();})]:[];fila('solicitudes',`Invitación ${v.id} · ${x.alias||'Datos de solicitud retirados'} · equipo ${v.equipo} · posición ${v.jugador} · ${estadoInv} · ${x.estado}${x.referencia?' · '+x.referencia:''}`,[...controles,...revocar]);}}
click('verSolicitudes',async()=>{reiniciarInv();await verSolicitudes();});
click('invAnterior',async()=>{if(paginaInv>0){paginaInv--;await verSolicitudes();}});
click('invSiguiente',async()=>{if(siguienteInv){paginasInv[paginaInv+1]=siguienteInv;paginaInv++;await verSolicitudes();}});


// Padrón con índice privado de unicidad y código aleatorio independiente del DNI.
const refPadron=(l,k)=>doc(db,'sparkCandidatas',l,'padron',k);
const refJugador=(l,v)=>doc(db,'sparkCandidatas',l,'torneos',v.torneo,'equipos',v.equipo,'jugadores',v.jugador);
const refVinculo=(l,v)=>doc(db,'sparkCandidatas',l,'torneos',v.torneo,'equipos',v.equipo,'jugadores',v.jugador,'vinculo','padron');
const refIdent=(l,k)=>doc(db,'sparkCandidatas',l,'identidades',k);
const refIndice=(l,k)=>doc(db,'sparkCandidatas',l,'indiceDni',k);
async function crearVinculado(tx,l,p,referencia,uidCliente,invitacionIndividual=''){const refs=[refJugador(l,p.loc),refVinculo(l,p.loc),refPadron(l,p.codigo),refIdent(l,p.codigo),refIndice(l,p.identidad.dni)];const snaps=await Promise.all(refs.map(r=>tx.get(r)));if(snaps.some(x=>x.exists()))throw Error('Posición o DNI ya registrado.');[p.jugador,{codigo:p.codigo,...(invitacionIndividual?{invitacion:invitacionIndividual}:{})},p.registro,p.identidad,{codigo:p.codigo}].forEach((v,i)=>tx.set(refs[i],v));const a=doc(db,'sparkCandidatas',l,'autorizacionesEnsayo',p.codigo),d={uid:uidCliente,version:VERSION_DOCUMENTAL,revision:1,privado:true,publico:false,imagenes:false,referencia,referenciaImagen:'',fecha:serverTimestamp(),ensayo:true};tx.set(a,d);tx.set(doc(db,'sparkCandidatas',l,'autorizacionesEnsayo',p.codigo,'historial','1'),d);}
// PADRON_VISUAL_V3: interfaz privada, solo consultas bajo demanda.
async function pvLeer(ref){try{const s=await getDocFromServer(ref);return s.exists()?s.data():null;}catch{return null;}}
async function pvResolver(l,k,d,cache){
 const leer=(key,fn)=>{if(!cache.has(key))cache.set(key,fn());return cache.get(key);};
 const [j,e,t]=await Promise.all([
  d.retirado?Promise.resolve(null):pvLeer(refJugador(l,d)),
  leer('e/'+d.torneo+'/'+d.equipo,()=>pvLeer(doc(colE(l,d.torneo),d.equipo))),
  leer('t/'+d.torneo,()=>pvLeer(refT(l,d.torneo)))
 ]);
 return {k,d,identificado:!!(j?.alias&&e?.nombre),n:d.retirado?'Ficha retirada':j?.alias||'Nombre no disponible',e:e?.nombre||'Equipo '+d.equipo,t:t?.nombre||'Torneo '+d.torneo,estado:d.retirado?'retirado':d.suspendido?'suspendido':'habilitado'};
}
function pvNormal(s){return String(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();}
function pvEstado(p){return ({retirado:'Retirado',suspendido:'Suspendido en la liga',habilitado:'Sin suspensión general'})[p.estado];}
function pvSeleccion(p,l,u,id){
 if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió la sesión o la liga. Consultá nuevamente.');
 const f=$(id);f.reset();f.elements.codigo.value=p.k;
 if(id==='suspenderPadron'){f.elements.accion.value=p.d.suspendido?'levantar':'aplicar';wipe('globalPadronSalida');}
 const aviso=f.querySelector('.pv-seleccion');if(aviso)aviso.textContent='Jugador seleccionado: '+p.n+' · '+p.e;
 uxIr(id);f.elements.codigo.focus();
}
function pvTarjeta(root,p,l,u){
 const card=node('article');card.className='pv-card';card.dataset.estado=p.estado;
 card.dataset.busqueda=pvNormal([p.n,p.e,p.t,p.k,pvEstado(p),'equipo '+p.d.equipo,'torneo '+p.d.torneo,'ficha '+p.d.jugador].join(' '));
 const top=node('div');top.className='pv-top';const info=node('div');info.className='pv-info';
 const name=node('h4',p.n);const team=node('p',p.e);team.className='pv-team';
 const tournament=node('p',p.t+' · Ficha '+p.d.jugador);tournament.className='pv-muted';info.append(name,team,tournament);if(p.participaciones?.length){const lista=node('ul');lista.className='pv-participaciones';for(const x of p.participaciones)lista.append(node('li',x.campeonato+' · '+x.equipo+(x.suspendido?' · Suspendido en la liga':'')));info.append(lista);}
 const badge=node('span',pvEstado(p));badge.className='pv-estado pv-'+p.estado;top.append(info,badge);
 const code=node('p','Código: '+p.k);code.className='pv-code';
 const actions=node('div');actions.className='pv-actions';
 if(!p.d.retirado&&p.identificado){
  // Los pases se solicitan desde la cuenta del delegado.
  actions.append(boton(p.d.suspendido?'Levantar suspensión':'Suspensión general',()=>pvSeleccion(p,l,u,'suspenderPadron')));
 }
 actions.append(boton('Autorizaciones',()=>{if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió la liga o sesión.');return uxAbrirAutorizacion(p.k);}));
 card.append(top,code,actions);$(root).append(card);
}
function pvFiltrar(){pvPagina=0;paginaPadron();}
function paginaPadron(){
 const l=liga,u=auth.currentUser?.uid;if(!l||!u)return;
 const rows=padronDemo(readAll(),'sparkCandidatas/'+l,torneo,$('pvBuscar').value,$('pvFiltroEstado').value);
 const pages=Math.max(1,Math.ceil(rows.length/PADRON_PAGINA));pvPagina=Math.min(pvPagina,pages-1);
 const page=rows.slice(pvPagina*PADRON_PAGINA,(pvPagina+1)*PADRON_PAGINA);wipe('padronLista');for(const p of page)pvTarjeta('padronLista',p,l,u);
 if(!page.length)fila('padronLista','Sin coincidencias en todo el padrón.');
 $('pvContador').textContent=rows.length+' jugadores encontrados en toda la liga';$('padronEstado').textContent='Página '+(pvPagina+1)+' de '+pages+' · '+page.length+' fichas';
 $('padronAnterior').disabled=pvPagina===0;$('padronSiguiente').disabled=pvPagina+1>=pages;show('padronNav',true);
}
async function verPadron(){resetPadron();paginaPadron();}
click('verPadron',verPadron);
click('padronAnterior',async()=>{if(pvPagina>0){pvPagina--;paginaPadron();}});
click('padronSiguiente',async()=>{if(!$('padronSiguiente').disabled){pvPagina++;paginaPadron();}});
form('vincularPadron',async()=>{throw Error('El vínculo se crea automáticamente al dar de alta la ficha.');});
form('trasladarPadron',async()=>{throw Error('Los pases requieren una solicitud del delegado.');});
// Un único circuito global, desde el padrón o el tribunal. No altera actas históricas.
const globalRef=(l,k)=>doc(db,'sparkCandidatas',l,'sancionesGenerales',k);
function etiquetaGlobal(d){return (d.activa?'Vigente':'Levantada')+' · '+d.motivo+' · '+(d.modalidad==='hasta'?'Fin previsto '+new Date(d.hasta.toMillis()).toLocaleDateString('es-AR',{timeZone:'America/Argentina/Cordoba'})+' (requiere levantamiento)':d.modalidad==='definitiva'?'Expulsión definitiva':'Hasta resolución')+' · revisión '+d.revision;}
async function consultarGlobal(l,k,salida){const u=auth.currentUser?.uid;const r=await data(refPadron(l,k)),ref=globalRef(l,k),g=await getDocFromServer(ref),h=await list(collection(ref,'historial'),201);if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió el contexto.');const out=$(salida);out.replaceChildren(node('p',r.retirado?'Identidad retirada':r.suspendido?'Suspendido en toda la liga':'Sin suspensión global'));if(g.exists())out.append(node('p',etiquetaGlobal(g.data())));else if(r.suspendido)out.append(node('p','Suspensión anterior sin resolución registrada.'));for(const d of h.sort((a,b)=>b.revision-a.revision))out.append(node('p',etiquetaGlobal(d)));}
async function guardarGlobal(l,k,f){const u=auth.currentUser?.uid;if(!l||!u||l!==liga)throw Error('Consultá una liga.');if(!lm53Confirmar(f.accion==='aplicar'?'¿Suspender en TODOS los campeonatos de esta liga?':'¿Levantar la suspensión global? Las sanciones por jornadas no se borran.'))throw Error('Cancelado.');const rr=refPadron(l,k),gr=globalRef(l,k);await runTransaction(db,async tx=>{if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió el contexto.');const [rs,gs]=await Promise.all([tx.get(rr),tx.get(gr)]);const r=rs.data(),actual=gs.exists()?gs.data():null;const v=planGlobal({registro:r,actual,accion:f.accion,motivo:f.motivo,modalidad:f.modalidad,fin:f.fin});const d={...v,hasta:v.hasta===null?null:Timestamp.fromMillis(v.hasta),actor:u,fecha:serverTimestamp()};tx.update(rr,{suspendido:v.activa,revision:r.revision+1});tx.set(gr,d);tx.set(doc(gr,'historial',String(v.revision)),d);});}
form('suspenderPadron',async f=>{const l=liga,k=codigoInterno(f.codigo);await guardarGlobal(l,k,f);await consultarGlobal(l,k,'globalPadronSalida');await verPadron();});
click('globalPadronConsultar',async()=>consultarGlobal(liga,codigoInterno($('suspenderPadron').elements.codigo.value),'globalPadronSalida'));
form('tribunalGlobal',async f=>{const x=trib;if(!x||x.l!==liga||x.loc.torneo!==torneo||x.u!==auth.currentUser?.uid)throw Error('Consultá de nuevo al jugador.');await guardarGlobal(x.l,x.k,f);await tribunalConsultar();});
click('tribunalGlobalConsultar',async()=>{if(!trib)throw Error('Consultá un jugador.');await consultarGlobal(trib.l,trib.k,'tribunalGlobalSalida');});

// Catálogo de archivos de ejemplo; nunca subir fotos personales reales.
form('subirFoto',async f=>{if(f.autorizado!=='si')throw Error('Confirmá que la imagen es de prueba y no identifica personas reales.');const id=extra.fotoId(f.slot),imagen=await cierre.comprimirImagen(f.archivo),r=sub('fotosPiloto',id),s=await getDocFromServer(r);if(s.exists()&&s.data().publicada)throw Error('El propietario debe retirar la publicación antes de cambiar la imagen.');const v={titulo:nombre(f.titulo,60),imagen,publicada:false};if(s.exists())await update(r,s.data().revision,v);else await create(r,v);$('subirFoto').reset();await verFotosSubidas();});
async function verFotosSubidas(){wipe('fotosSubidas');for(const f of await list(subcol('fotosPiloto'),20)){const img=node('img');img.src=cierre.jpegPiloto(f.imagen);img.alt='Imagen de prueba';img.width=120;img.loading='lazy';const buttons=[img],r=sub('fotosPiloto',f.id);if(owner())buttons.push(boton(f.publicada?'Retirar del portal':'Aprobar para portal',async()=>{if(f.publicada){await update(r,f.revision,{publicada:false});}else{const referencia=prompt('Referencia de autorización de esta imagen (PRUEBA-...)');if(referencia===null)return;const lista=prompt('Códigos internos de todas las personas ficticias representadas, separados por coma. Dejá vacío SOLO si no hay personas.');if(lista===null)return;const codigos=lista.trim()?lista.split(',').map(x=>codigoInterno(x.trim())):[];if(!lm53Confirmar('¿Revisaste toda la imagen, sus derechos y las autorizaciones individuales? Solo ensayo, ninguna persona real.'))throw Error('Cancelado.');await pedirEditorial('portalFoto',{id:f.id,revision:f.revision,referencia:referenciaEnsayo(referencia,'si'),codigos,sinPersonas:!codigos.length,ficticio:true});}await verFotosSubidas();}));if(owner()||!f.publicada)buttons.push(boton('Eliminar imagen',async()=>{if(!lm53Confirmar('¿Eliminar la imagen de prueba?'))throw Error('Cancelado.');await runTransaction(db,async tx=>{const s=await tx.get(r);if(!s.exists()||s.data().revision!==f.revision)throw Error('Imagen modificada.');tx.delete(r);});await verFotosSubidas();}));fila('fotosSubidas',`${f.id} · ${f.titulo} · ${f.publicada?'Aprobada':'Privada'}`,buttons);}}
click('verFotosSubidas',verFotosSubidas);
async function setVista(kind,visible){const r=sub('vista',kind),s=await getDocFromServer(r);if(s.exists()){if(s.data().visible!==visible)await update(r,s.data().revision,{visible});}else await create(r,{visible});}
click('ocultarDetalles',async()=>{if(!owner())throw Error('Solo propietario.');await setVista('publicacion',false);});
click('publicarDetalles',async()=>{if(!owner())throw Error('Solo propietario.');if(!lm53Confirmar('¿Revisaste todos los nombres y patrocinadores? Solo se publican datos inventados en este piloto.'))throw Error('Cancelado.');await setVista('publicacion',false);const eq=await list(colE(liga,torneo),24),sp=await list(subcol('patrocinadores'),12);for(const e of eq)await guardarRevision(sub('equiposPublicos',e.id),{nombre:nombre(e.nombre,60)});for(const z of await list(subcol('sponsorsPublicos'),12)){const r=sub('sponsorsPublicos',z.id);if(!sp.some(x=>x.id===z.id&&x.visible))await runTransaction(db,async tx=>{const d=await tx.get(r);if(d.exists())tx.delete(r);});}for(const x of sp.filter(z=>z.visible))await guardarRevision(sub('sponsorsPublicos',x.id),{nombre:nombre(x.nombre,60),web:x.web,visible:true});await setVista('marcadores',true);await setVista('publicacion',true);});

// Planilla de partido en esquema Spark. No lee la colección de identidades ni el índice DNI.
async function modeloPlanillaJornada(id){
 const l=liga,t=torneo,uid=auth.currentUser?.uid;
 const [p,eq]=await Promise.all([data(doc(colP(l,t),id)),list(colE(l,t),24)]);
 const partido={...p,id},plantillas={};
 for(const e of [p.local,p.visitante]){
   const fichas=await list(colJ(l,t,e),30);
   plantillas[e]=await Promise.all(fichas.map(async j=>{
     const loc={torneo:t,equipo:e,jugador:j.id};
     const [v,s]=await Promise.all([getDocFromServer(refVinculo(l,loc)),getDocFromServer(doc(db,'sparkCandidatas',l,'torneos',t,'equipos',e,'jugadores',j.id,'disciplina','sancion'))]);
     const r=v.exists()?await data(refPadron(l,v.data().codigo)):null;
     let estado=estadoFicha(r,loc,s.exists()?s.data():null,p.fecha);if(estado==='Sin bloqueo registrado'&&v.exists()){const d=await getDocFromServer(doc(db,'sparkCandidatas',l,'torneos',t,'tribunalLiga',codigoInterno(v.data().codigo)));if(d.exists()&&bloqueado(d.data(),p.fecha))estado='Sanción por jornada';}return {id:j.id,alias:j.alias,dorsal:j.dorsal,estado};
   }));
 }
 const eventos=p.jugado?await list(collection(db,'sparkCandidatas',l,'torneos',t,'partidos',id,'estadisticas'),60):[];
 if(uid!==auth.currentUser?.uid||l!==liga||t!==torneo)throw Error('La sesión o el torneo cambió.');
 const m=planillaModelo({liga:client.nombre,torneo:champ.nombre,partido,equipos:eq,plantillas,eventos});
 return m;
}
async function imprimirPlanilla(id){
 const l=liga,t=torneo,uid=auth.currentUser?.uid,m=await modeloPlanillaJornada(id);
 const root=$('reporteImpresion');dibujarPlanilla(root,m);await prepararLogo(root);if(uid!==auth.currentUser?.uid||l!==liga||t!==torneo){root.replaceChildren();throw Error('La sesión o el torneo cambió.');}window.addEventListener('afterprint',()=>root.replaceChildren(),{once:true});window.print();
}

// Publicación separada de estadísticas y contenido ficticio; no se envían DNI ni vínculos al portal.
function limpiarEditorial(){previewEditorial=null;wipe('portalPreview');$('portalFicticio').checked=false;$('portalPublicar').disabled=true;$('portalNoticia').reset();$('portalEscudo').reset();}
async function pedirEditorial(accion,body={}){if(!owner()||!liga||!torneo)throw Error('Solo propietario, con torneo abierto.');const l=liga,t=torneo,u=auth.currentUser,token=await u.getIdToken();return conexion.solicitar('/gestion?'+new URLSearchParams({liga:l,torneo:t}),{body:{accion,...body},token,antes:()=>{if(auth.currentUser?.uid!==u.uid||liga!==l||torneo!==t)throw Error('Cambió la sesión o el torneo.');},aviso:msg});}
click('portalPrevisualizar',async()=>{limpiarEditorial();const r=await pedirEditorial('portalPrevisualizar'),d=r.datos;if(!d)throw Error('Vista previa no disponible.');previewEditorial={nonce:r.nonce,liga,torneo};const a=$('portalPreview');a.append(node('p',d.origen+' · '+d.incompletos+' partidos con goles sin conciliar. Revisá cada línea antes de aprobar.'));for(const [titulo,filas] of [['Planteles',d.planteles.map(x=>x.equipo+' · '+x.dorsal+' · '+x.alias)],['Goles y tarjetas',d.estadisticas.map(x=>x.alias+' · Goles '+x.goles+' · Amarillas '+x.amarillas+' · Rojas '+x.rojas)],['Sanciones',d.sanciones.map(x=>x.equipo+' · '+x.alias+' · fechas '+x.desde+'–'+x.hasta)]]){const sec=node('details');sec.open=true;sec.append(node('summary',titulo+' ('+filas.length+')'));const ul=node('ul');for(const f of filas)ul.append(node('li',f));sec.append(ul);a.append(sec);}$('portalPublicar').disabled=false;});
click('portalPublicar',async()=>{if(!previewEditorial||previewEditorial.liga!==liga||previewEditorial.torneo!==torneo||!$('portalFicticio').checked)throw Error('Revisá y confirmá el resumen ficticio.');if(!lm53Confirmar('¿Publicar exactamente el resumen revisado sin datos reales?'))throw Error('Cancelado.');await pedirEditorial('portalPublicar',{nonce:previewEditorial.nonce,ficticio:true});limpiarEditorial();});
click('portalRetirar',async()=>{if(!lm53Confirmar('¿Retirar el resumen, noticias y escudos publicados?'))throw Error('Cancelado.');await pedirEditorial('portalRetirar');limpiarEditorial();});
form('portalNoticia',async f=>{await pedirEditorial('portalNoticia',{posicion:entero(f.posicion,1,6),titulo:f.titulo,texto:f.texto,retirar:f.retirar==='si',ficticio:f.ficticio==='si',referencia:f.referencia||'',sinPersonas:f.sinPersonas==='si'});$('portalNoticia').reset();});
async function comprimirEscudo(file){if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size<1||file.size>5000000)throw Error('Elegí un escudo PNG, JPEG o WebP de hasta 5 MB.');const b=await createImageBitmap(file);try{if(b.width*b.height>25000000)throw Error('Imagen demasiado grande.');const c=document.createElement('canvas');for(const size of [160,128,96,64]){c.width=c.height=size;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,size,size);const f=size/Math.max(b.width,b.height);ctx.drawImage(b,(size-b.width*f)/2,(size-b.height*f)/2,b.width*f,b.height*f);for(const q of [.7,.5,.3]){const s=c.toDataURL('image/jpeg',q);if(s.length<=16000)return s;}}throw Error('No se pudo comprimir el escudo.');}finally{b.close();}}
form('portalEscudo',async f=>{const retirar=f.retirar==='si',equipo=String(entero(f.equipo,1,24)).padStart(2,'0'),imagen=retirar?'':await comprimirEscudo(f.archivo);await pedirEditorial('portalEscudo',{equipo,imagen,retirar,ficticio:f.ficticio==='si',referencia:f.referencia||'',sinPersonas:f.sinPersonas==='si'});$('portalEscudo').reset();});

// Inscripción por equipo: revisión privada, sin publicación automática.
let requisitosConsultados=null;
function limpiarInscripcionEquipo(){lm31Modo='enlaces';$('lm31Bandeja').open=false;$('lm31Anteriores').open=false;$('lm31Estado').textContent='';requisitosConsultados=null;$('requisitosEquipo').reset();show('requisitosEquipo',false);$('estadoRequisitos').textContent='';$('crearInvEquipo').reset();$('crearInvEquipo').elements.equipo.replaceChildren(new Option('Elegí un equipo',''));wipe('invEquiposLista');}
const refInvEquipo=(l,t,e)=>doc(db,'sparkCandidatas',l,'torneos',t,'inscripcionesEquipo',e);
const refRequisitos=(l,t)=>doc(refT(l,t),'requisitosInscripcion','actual');
async function consultarRequisitos(){const s=await getDocFromServer(refRequisitos(liga,torneo)),r=requisitos(s.exists()?s.data():SIN_REQUISITOS);requisitosConsultados=r;const f=$('requisitosEquipo').elements;f.edadMinima.value=r.edadMinima;f.fechaCorte.value=fechaTexto(r.fechaCorte);f.fotoObligatoria.checked=r.fotoObligatoria;f.constanciaObligatoria.checked=r.constanciaObligatoria;$('estadoRequisitos').textContent=resumenRequisitos(r);show('requisitosEquipo',true);}
click('consultarRequisitos',consultarRequisitos);
click('verReglamentoEnsayo',()=>descargarPdf(requisitosConsultados?.reglamentoPdf));
form('requisitosEquipo',async f=>{if(!requisitosConsultados)throw Error('Consultá primero los requisitos.');const edadMinima=entero(f.edadMinima,0,99),r=requisitos({edadMinima,fechaCorte:edadMinima?fechaNumero(f.fechaCorte):0,fotoObligatoria:f.fotoObligatoria==='si',constanciaObligatoria:f.constanciaObligatoria==='si',revision:requisitosConsultados.revision+1,digital:true,reglamentoPdf:f.reglamentoPdf?.size?await leerPdf(f.reglamentoPdf):requisitosConsultados.reglamentoPdf||''});if(!lm53Confirmar('¿Guardar los requisitos para invitaciones nuevas? Los enlaces emitidos no cambian.'))return;const ref=refRequisitos(liga,torneo);await runTransaction(db,async tx=>{const a=await tx.get(ref);if((a.exists()?a.data().revision:0)!==requisitosConsultados.revision)throw Error('Requisitos modificados. Consultalos nuevamente.');tx.set(ref,r);});await consultarRequisitos();});
form('crearInvEquipo',async f=>{
 const l=liga,t=torneo,nuevo=f.equipo==='nuevo';
 if(nuevo&&champ.cerrado)throw Error('El fixture ya cerró los equipos.');
 let e;
 if(nuevo){const [actuales,invitaciones]=await Promise.all([list(colE(l,t),24),list(collection(db,'sparkCandidatas',l,'torneos',t,'inscripcionesEquipo'),24)]);e=primerCupoLibre(maxEquipos(champ.calendario),actuales,invitaciones);if(!e)throw Error('No hay cupos libres. Revisá las invitaciones ya generadas.');}
 else e=extra.equipoId(f.equipo);
 const r=refInvEquipo(l,t,e),p=doc(colE(l,t),e),token=nuevoToken();
 await runTransaction(db,async tx=>{const [i,q,pol]=await Promise.all([tx.get(r),tx.get(p),tx.get(refRequisitos(l,t))]);if(i.exists()||q.exists()===nuevo)throw Error('Cupo o invitación modificados. Volvé a consultar.');if(!pol.exists()||pol.data().digital!==true)throw Error('Consultá y guardá los requisitos de aceptación digital antes de generar un enlace nuevo.');tx.set(r,{uid:'',token,titular:client.uid,nombreEquipo:nuevo?'':q.data().nombre,vence:Timestamp.fromMillis(Date.now()+6*86400000),revision:1,...(pol.exists()?{requisitos:requisitos(pol.data())}:{})});});
 await verInvEquipos();
});
function adjuntoEquipo(container,label,value){if(typeof value!=='string'||!value.startsWith('data:image/jpeg;base64,')||value.length>65536)return;const box=node('figure'),img=node('img');img.src=value;img.alt=label;img.width=140;img.loading='lazy';box.append(img,node('figcaption',label));container.append(box);}
// Presentación privada de solicitudes. No cambia consultas, autorizaciones ni transacciones.
function solicitudTarjeta(titulo,estado,clase=''){
 const card=node('article');card.className='sol-card '+clase;
 const head=node('div');head.className='sol-head';const h=node('h4',titulo);head.append(h);
 if(estado){const b=node('span',estado);b.className='sol-status';head.append(b);}card.append(head);$('invEquiposLista').append(card);return card;
}
function solicitudDatos(card,datos){const dl=node('dl');dl.className='sol-data';for(const [k,v] of datos){const d=node('div');d.append(node('dt',k),node('dd',String(v??'—')));dl.append(d);}card.append(dl);return dl;}
function solicitudAcciones(card){const a=node('div');a.className='sol-actions';card.append(a);return a;}
function solicitudAdjuntos(card,items){const a=node('div');a.className='sol-attachments';for(const [label,v] of items)adjuntoEquipo(a,label,v);if(a.childElementCount)card.append(a);}
// LM_INSCRIPCIONES_V31
let lm31Modo='enlaces';
async function verInvEquipos(modo='enlaces'){$('uxSolicitudes').textContent='—';
 const {l,t,sigue}=lm22Contexto();sigue();lm31Modo=modo;$('lm31Bandeja').open=true;wipe('invEquiposLista');$('lm31Estado').textContent='Consultando…';
 const rows=await list(collection(db,'sparkCandidatas',l,'torneos',t,'inscripcionesEquipo'),24);
 sigue();lm25Cupos(rows);
 if(modo==='pendientes'){
  let pendientes;try{pendientes=await lm31Pendientes(rows,async e=>{const f=await getDocFromServer(doc(refInvEquipo(l,t,e),'envio','ficha'));return f.exists()?f.data():null;},async e=>{const q=await getDocsFromServer(query(collection(refInvEquipo(l,t,e),'jugadores'),lmSelectorWhere('estado','==','pendiente'),limit(30)));return q.size;},sigue);}catch(err){sigue();$('lm31Estado').textContent='No se pudo completar la consulta. Volvé a consultar las solicitudes.';throw err;}
  sigue();const total=pendientes.reduce((n,x)=>n+x.jugadores,0),altas=pendientes.filter(x=>x.alta).length,fichas=pendientes.filter(x=>x.ficha&&!x.alta).length;
  $('uxSolicitudes').textContent=String(total);$('lm31Estado').textContent=altas+' equipos nuevos · '+fichas+' fichas de equipo por revisar · '+total+' jugadores pendientes';
  for(const v of pendientes){const card=solicitudTarjeta(v.nombre,v.alta?'Equipo nuevo pendiente':v.ficha?'Ficha del equipo por revisar':'Incorporación de jugadores');solicitudDatos(card,[['Jugadores pendientes',v.jugadores]]);solicitudAcciones(card).append(boton('Revisar solicitud',()=>revisarInvEquipo(l,t,v.id)));}
  if(!pendientes.length)fila('invEquiposLista','No hay solicitudes pendientes de equipos ni jugadores por estos enlaces.');return;
 }
 $('lm31Estado').textContent=rows.length+' enlaces enviados';
 for(const v of rows){
  const e=v.id,r=refInvEquipo(l,t,e),vigente=v.vence.toMillis()>Date.now();
  const link=node('a','Abrir formulario del equipo');link.href='inscripcion-equipo.html?'+new URLSearchParams({liga:l,torneo:t,equipo:e})+(!v.uid&&v.token?fragmentoCanje(v.token,v.revision):'');link.target='_blank';link.rel='noopener noreferrer';
  const controls=[boton('Revisar plantilla recibida',()=>revisarInvEquipo(l,t,e))];
  if(false&&vigente){const wa=node('a','Compartir por WhatsApp');wa.href='https://wa.me/?text='+encodeURIComponent('Gestión deportiva · '+(v.nombreEquipo?'Inscripción de '+v.nombreEquipo:'Inscribí tu equipo nuevo')+' '+link.href);wa.target='_blank';wa.rel='noopener noreferrer';controls.push(wa);}if(vigente)controls.push(link,boton('Copiar enlace',async()=>{await navigator.clipboard.writeText(link.href);}),boton('Revocar enlace',async()=>{if(!lm53Confirmar('¿Cerrar nuevos envíos?'))return;await update(r,v.revision,{vence:serverTimestamp()});await verInvEquipos();}));
  if(!v.uid&&v.token&&v.titular===client.uid&&(v.nombreEquipo||!champ.cerrado))controls.push(boton('Regenerar enlace sin vincular',async()=>{if(!lm53Confirmar('El enlace anterior dejará de funcionar. ¿Generar otro?'))return;await update(r,v.revision,{token:nuevoToken(),vence:Timestamp.fromMillis(Date.now()+6*86400000)});await verInvEquipos();}));
  if(!v.nombreEquipo&&!v.uid&&v.token&&v.titular===client.uid)controls.push(boton('Liberar cupo sin vincular',async()=>{if(!lm53Confirmar('¿Cancelar este enlace y liberar el cupo?'))return;await runTransaction(db,async tx=>{const a=await tx.get(r);if(!a.exists()||a.data().revision!==v.revision||a.data().uid||a.data().nombreEquipo)throw Error('La invitación cambió.');tx.delete(r);});await verInvEquipos();}));
  const card=solicitudTarjeta(v.nombreEquipo||'Cupo reservado para equipo nuevo',vigente?'Vigente':'Cerrada');solicitudDatos(card,[['Cupo',e],['Delegado',v.uid?'Vinculado':'Pendiente de vincular'],['Requisitos',resumenRequisitos(v.requisitos||SIN_REQUISITOS)]]);solicitudAcciones(card).append(...controls);
 }
 if(!rows.length)fila('invEquiposLista','Todavía no hay enlaces de equipo.');
}
async function revisarInvEquipo(l,t,e){$('uxSolicitudes').textContent='—';
 if(l!==liga||t!==torneo)throw Error('Cambió el torneo.');
 wipe('invEquiposLista');const encabezado=solicitudTarjeta('Revisión de inscripción · cupo '+e,'Privada · ensayo','sol-review');solicitudAcciones(encabezado).append(boton(lm31Modo==='pendientes'?'Volver a solicitudes pendientes':'Volver a enlaces',()=>verInvEquipos(lm31Modo)));
 const r=refInvEquipo(l,t,e),f=doc(r,'envio','ficha'),[s,invitacion]=await Promise.all([getDocFromServer(f),getDocFromServer(r)]);const nuevo=invitacion.data()?.nombreEquipo==='';
 if(!s.exists()){fila('invEquiposLista','No se recibió la ficha del equipo.');return;}
 const x=s.data();const box=solicitudTarjeta(x.estado==='pendiente'?x.nombre:'Ficha del equipo',x.estado==='pendiente'?(nuevo?'Alta pendiente':'Pendiente de revisión'):x.estado,'sol-team');
 if(x.estado==='pendiente'){
  solicitudDatos(box,[['Delegado',x.delegado],['Contacto de prueba',x.contacto],['Referencia del escudo',x.refEscudo||'Sin escudo'],['Referencia grupal',x.refGrupo||'Sin foto grupal']]);
  solicitudAdjuntos(box,[['Escudo privado',x.escudo],['Foto grupal privada',x.fotoEquipo]]);
  if(nuevo){const aviso=node('p','La plantilla pendiente no se incorpora al campeonato hasta aprobar el equipo. No cierres el fixture mientras haya equipos por aprobar.');aviso.className='sol-note';box.append(aviso);}
  const acciones=solicitudAcciones(box);
  if(nuevo){
   if(champ.cerrado)box.append(node('p','El fixture está cerrado: ya no se puede dar de alta este equipo.'));
   else acciones.append(boton('Aprobar y crear equipo',async()=>{if(!lm53Confirmar('¿Crear el equipo con el nombre enviado por el delegado? Las fotos siguen privadas y los jugadores se aprueban por separado.'))return;const p=doc(colE(l,t),e);await runTransaction(db,async tx=>{const [a,b,c]=await Promise.all([tx.get(r),tx.get(f),tx.get(p)]);if(!a.exists()||a.data().nombreEquipo!==''||!b.exists()||b.data().estado!=='pendiente'||c.exists())throw Error('Solicitud o cupo modificados.');const n=nombre(b.data().nombre,60);tx.set(p,{nombre:n,revision:1});tx.update(r,{nombreEquipo:n,revision:a.data().revision+1});});equipos=await list(colE(l,t),24);uxRenderEquipos();uxResumen();await revisarInvEquipo(l,t,e);}));
  }
  const equipoActual=equipos.find(q=>q.id===e);if(equipoActual&&!champ.cerrado&&x.nombre!==equipoActual.nombre)acciones.append(boton('Aplicar nombre al equipo',async()=>{if(!lm53Confirmar('¿Cambiar el nombre del equipo antes de cerrar el fixture?'))return;await update(doc(colE(l,t),e),equipoActual.revision,{nombre:nombre(x.nombre,60)});equipos=await list(colE(l,t),24);wipe('equipos');uxRenderEquipos();uxResumen();await revisarInvEquipo(l,t,e);}));
  for(const estado of (nuevo?['rechazada']:['revisada','rechazada']))acciones.append(boton(estado==='revisada'?'Dar por revisada y retirar adjuntos':'Rechazar ficha y retirar adjuntos',async()=>{if(!lm53Confirmar('Esto elimina los adjuntos de la ficha y cierra nuevos envíos de jugadores. Los jugadores ya enviados se conservan. ¿Continuar?'))return;await runTransaction(db,async tx=>{const q=await tx.get(f);if(!q.exists()||q.data().estado!=='pendiente')throw Error('Ficha modificada.');tx.set(f,{estado,creado:q.data().creado});});await revisarInvEquipo(l,t,e);}));
 }
 const rows=await list(collection(r,'jugadores'),30),pendientes=rows.filter(j=>j.estado==='pendiente'),politica=requisitos(invitacion.data()?.requisitos||SIN_REQUISITOS);$('uxSolicitudes').textContent=String(pendientes.length);
 const resumen=solicitudTarjeta('Jugadores recibidos',rows.length+' / 30','sol-summary');const counts=node('div');counts.className='sol-counts';for(const [estado,label] of [['pendiente','Pendientes'],['aprobada','Aprobados'],['rechazada','Rechazados'],['correccion','En corrección']]){const v=node('div');v.append(node('strong',String(rows.filter(j=>j.estado===estado).length)),node('span',label));counts.append(v);}resumen.append(counts);
 solicitudDatos(resumen,[['Equipo',invitacion.data()?.nombreEquipo||x.nombre||'Pendiente'],['Requisitos de este enlace',resumenRequisitos(politica)]]);
 const equipoExiste=!nuevo&&equipos.some(q=>q.id===e),equipoValido=equipoExiste&&x.estado!=='rechazada';
 if(!equipoValido&&pendientes.length){const nota=node('p',x.estado==='rechazada'?'La ficha del equipo fue rechazada. No se pueden aprobar jugadores desde esta revisión.':'Aprobá primero el equipo para incorporar los jugadores.');nota.className='sol-note';resumen.append(nota);}
 // Sólo se consultan los DNI pendientes del equipo abierto; no hay barridos de otras ligas.
 const ocupadas=new Set(equipoExiste?(await list(colJ(l,t,e),30)).map(j=>j.id):[]),registrados=new Map();
 for(const dni of new Set(pendientes.map(j=>j.dni))){const d=await getDocFromServer(refIndice(l,normalizarDni(dni)));if(d.exists()){const k=codigoInterno(d.data().codigo),ficha=await getDocFromServer(refPadron(l,k));registrados.set(dni,ficha.exists()&&ficha.data().suspendido===true?'suspendido':'registrado');}}
 const aceptaciones=new Map();if(politica.digital)for(const j of pendientes){const s=await getDocFromServer(doc(r,'aceptaciones',j.id));if(s.exists())aceptaciones.set(j.id,s.data());}
 const conflictos=conflictosPlantilla(pendientes,ocupadas,new Set(registrados.keys())),bloqueos=j=>[...(politica.digital&&(!aceptaciones.has(j.id)||aceptaciones.get(j.id).estado!=='aceptada'||aceptaciones.get(j.id).referencia!==j.referencia)?['Aceptación digital no confirmada']:[]),...(equipoValido?[]:['Equipo no aprobado o rechazado']),...(j.consentimiento===true&&/^PRUEBA-[A-Z0-9-]{1,32}$/.test(j.referencia||'')?[]:['Autorización inválida']),...faltantes(j,politica),...(conflictos.get(j.id)||[]),...(registrados.get(j.dni)==='suspendido'?['DNI vinculado a ficha suspendida']:[])];
 if(pendientes.length){const a=solicitudAcciones(resumen),b=boton('Aprobar toda la plantilla ('+pendientes.length+')',async()=>{if(pendientes.some(j=>bloqueos(j).length))throw Error('Hay requisitos pendientes. Revisá cada ficha.');if(!lm53Confirmar('¿Revisaste todas las autorizaciones y el reglamento de los '+pendientes.length+' jugadores? Se aprobarán uno por uno. Si hay un error se detiene y conserva lo confirmado. Las fotos se retiran.'))return;let hechas=0;try{for(const j of pendientes){await resolverJugadorEquipo(l,t,e,j,'aprobada');hechas++;}}catch(err){await revisarInvEquipo(l,t,e);throw Error(hechas+' de '+pendientes.length+' aprobaciones confirmadas; lote detenido: '+(err.code||err.message));}await revisarInvEquipo(l,t,e);});b.disabled=pendientes.some(j=>bloqueos(j).length)||rows.some(j=>j.estado==='correccion');a.append(b);resumen.append(node('p','Revisá las fichas antes de aprobar. El lote confirma cada jugador por separado, no es una transacción única.'));
 }
 for(const j of rows){const pending=j.estado==='pendiente',row=solicitudTarjeta(pending?`${j.id}. ${j.alias}`:`Posición ${j.id}`,j.estado==='correccion'?'Corrección solicitada':j.estado,pending?'sol-player sol-pending':'sol-player sol-resolved');
  if(j.estado==='correccion'){solicitudDatos(row,[['Motivo',MOTIVOS[j.motivo]||'Consultar'],['Reenvío','Pendiente del delegado']]);continue;}if(!pending)continue;
  const edad=edadEn(j.nacimiento,politica.fechaCorte||fechaNumero(new Date().toISOString().slice(0,10))),problemas=bloqueos(j);
  solicitudDatos(row,[['Equipo',invitacion.data()?.nombreEquipo||x.nombre||'Pendiente'],['Dorsal',j.dorsal],['DNI ficticio',j.dni],['Nacimiento ficticio',fechaTexto(j.nacimiento)||'No informado'],['Edad'+(politica.fechaCorte?' a fecha de referencia':''),edad===null?'No informada':edad+' años'],['Posición en cancha',j.posicionCancha||'No informada'],['Autorización individual',j.referencia],['Referencia de foto',j.refFoto||'Sin foto'],['Constancia de reglamento',j.constancia||'Sin constancia']]);solicitudAdjuntos(row,[['Foto individual privada',j.foto]]);if(politica.digital){const a=aceptaciones.get(j.id);solicitudDatos(row,[['Aceptación digital',a?.estado||'No registrada'],['Fecha',a?.aceptado?.toDate().toLocaleString('es-AR')||'—'],['Aviso',a?.version||'—'],['Revisión reglamento',a?.revisionReglamento||'—'],['Difusión solicitada',a?.publico?'Sí (no publicada)':'No'],['Imágenes solicitadas',a?.imagenes?'Sí (no publicadas)':'No']]);}
  const lista=node('ul');lista.className='sol-checks';for(const [ok,label] of [[equipoValido,'Equipo aprobado'],[j.consentimiento===true&&/^PRUEBA-[A-Z0-9-]{1,32}$/.test(j.referencia||''),'Autorización de inscripción registrada'],[!registrados.has(j.dni),'DNI sin registro previo en la liga'],[!ocupadas.has(j.id),'Posición disponible'],[!faltantes(j,politica).length,'Requisitos adicionales del enlace']]){const li=node('li',(ok?'✓ ':'! ')+label);li.className=ok?'sol-check-ok':'sol-check-fail';lista.append(li);}row.append(lista);
  if(problemas.length){const n=node('p',problemas.join(' · '));n.className='sol-note';row.append(n);}const acciones=solicitudAcciones(row);
  if(equipoValido){const a=boton('Aprobar jugador',async()=>{if(!lm53Confirmar('¿Confirmar la revisión de esta autorización ficticia y el cumplimiento del reglamento? La foto se retira al resolver.'))return;await resolverJugadorEquipo(l,t,e,j,'aprobada');await revisarInvEquipo(l,t,e);});a.disabled=problemas.length>0;acciones.append(a);}
  acciones.append(boton('Rechazar jugador',async()=>{if(!lm53Confirmar('¿Rechazar esta ficha y retirar sus datos y adjuntos?'))return;await resolverJugadorEquipo(l,t,e,j,'rechazada');await revisarInvEquipo(l,t,e);}));
  if(x.estado==='pendiente'&&invitacion.data()?.vence.toMillis()>Date.now()){const label=node('label','Motivo de corrección'),sel=node('select');for(const [k,v] of Object.entries(MOTIVOS))sel.append(new Option(v,k));label.append(sel);acciones.append(label,boton('Solicitar corrección',async()=>{if(!lm53Confirmar('¿Retirar los datos y pedir al delegado que vuelva a enviar esta posición?'))return;await resolverJugadorEquipo(l,t,e,j,'correccion',sel.value);await revisarInvEquipo(l,t,e);}));}
 }
 if(!rows.length)fila('invEquiposLista','Sin jugadores enviados.');
}
async function resolverJugadorEquipo(l,t,e,j,estado,motivo){
 if(l!==liga||t!==torneo)throw Error('Cambió el torneo.');const r=refInvEquipo(l,t,e),p=doc(r,'jugadores',j.id);
 await runTransaction(db,async tx=>{const [s,i,f]=await Promise.all([tx.get(p),tx.get(r),tx.get(doc(r,'envio','ficha'))]);if(!s.exists()||s.data().estado!=='pendiente'||!i.exists()||!f.exists())throw Error('Solicitud modificada.');const q=s.data();if(!q.creado.isEqual(j.creado)||['alias','dorsal','dni','referencia','foto','refFoto','nacimiento','posicionCancha','constancia','consentimiento'].some(k=>q[k]!==j[k]))throw Error('La ficha cambió; revisala nuevamente.');
 if(estado==='aprobada'){if(!i.data().nombreEquipo||f.data().estado==='rechazada')throw Error('El equipo no está aprobado.');const faltan=faltantes(q,i.data().requisitos||SIN_REQUISITOS);if(faltan.length)throw Error(faltan.join(' · '));const loc={torneo:t,equipo:e,jugador:j.id},plan=altaPlan(loc,{alias:q.alias,dorsal:q.dorsal},q.dni);await crearVinculado(tx,l,plan,referenciaEnsayo(q.referencia,'si'),client.uid);}
 if(estado==='correccion'){if(f.data().estado!=='pendiente'||i.data().vence.toMillis()<=Date.now()||!Object.hasOwn(MOTIVOS,motivo))throw Error('No se puede solicitar corrección con este enlace.');tx.set(p,{estado,creado:q.creado,motivo});}else tx.set(p,{estado,creado:q.creado});});
}
click('verInvEquipos',verInvEquipos);

// Presentación y accesos rápidos. No altera reglas, transacciones ni permisos.
function uxIr(id){lmNavReveal(id);const el=$(id);if(!el)return;for(let x=el;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;el.scrollIntoView({block:'start',behavior:'auto'});}
function uxResetTorneo(){$('lm30Fecha').replaceChildren();$('lm30Partido').replaceChildren();$('lm30Abrir').disabled=true;$('lm30Estado').textContent='';$('lm29Lista').replaceChildren();lm28Reset();lm34Reset();plantelExportado=null;$('exportarPlantel').disabled=true;for(const id of ['uxEquipos','uxPendientes','uxPlantilla','uxSolicitudes'])$(id).textContent='—';for(const id of ['uxBuscarJugador','uxBuscarPartido'])$(id).value='';$('uxJugadorEstado').textContent='';$('uxPartidoEstado').textContent='';$('uxFecha').replaceChildren(new Option('Todas',''));$('uxEstadoPartido').value='pendiente';}
function uxReset(){uxResetTorneo();$('bienvenidaEstado').textContent='Paso 1: abrí tu liga.';$('uxContexto').textContent='Abrí una liga y elegí un campeonato para empezar.';$('uxAvisos').textContent='';$('uxBuscarPadron').value='';$('uxBuscarDni').reset();$('uxDniResultado').replaceChildren();}
function uxResumen(){if(!client)return;$('bienvenidaEstado').textContent=!champ?'Paso 2: creá o elegí un campeonato.':!champ.cerrado?'Paso 3: invitá y aprobá los equipos antes de cerrar el fixture.':'Paso 4: gestioná resultados y compartí el portal cuando esté habilitado.';$('uxContexto').textContent=client.nombre+(champ?' · '+champ.nombre:' · Elegí un campeonato');const avisos=[];const dias=Math.ceil((client.vence.toMillis()-Date.now())/86400000);if(!client.activo)avisos.push('Liga suspendida');if(dias<=7)avisos.push(dias<=0?'Abono vencido':'Abono vence en '+dias+' días');if(champ){document.querySelector('#uxInicio a[href="#enlaceCompeticionCompleta"]').hidden=!['liga24','doble24'].includes(champ.calendario);$('uxEquipos').textContent=String(equipos.length);$('uxPendientes').textContent=String(partidos.filter(p=>!p.jugado).length);if(champ.pausado)avisos.push('Campeonato pausado');}$('uxAvisos').textContent=avisos.join(' · ')||'Sin avisos de vigencia en los datos consultados.';gestionAvisos(avisos);}
function uxRenderEquipos(){lm26Equipos();const selector=$('crearInvEquipo').elements.equipo,prev=selector.value;selector.replaceChildren(new Option('Elegí un equipo',''),...(!champ.cerrado&&equipos.length<maxEquipos(champ.calendario)?[new Option('Nuevo equipo (reservar cupo)','nuevo')]:[]),...equipos.map(e=>new Option(e.nombre,e.id)));if([...selector.options].some(x=>x.value===prev))selector.value=prev;wipe('equipos');for(const e of equipos){const card=node('article');card.className='ux-team';card.dataset.equipo=e.id;const title=node('h4',e.nombre),icon=node('span','⚽');icon.className='ux-team-icon';icon.setAttribute('aria-hidden','true');const n=node('p','Plantel sin consultar');n.className='ux-team-count';const prog=node('progress');prog.max=torneo==='2'?5:30;prog.hidden=true;prog.setAttribute('aria-label','Fichas del equipo');const buttons=node('div');buttons.className='ux-team-actions';buttons.append(boton('Administrar equipo',()=>lm22Administrar(e.id)),boton('Inscripción',()=>{$('crearInvEquipo').elements.equipo.value=e.id;uxIr('inscripcionEquipoPanel');}));card.append(icon,title,n,prog,buttons);$('equipos').append(card);}}
function uxActualizarProgreso(e){const card=[...$('equipos').children].find(x=>x.dataset.equipo===e);if(!card)return;const n=$('jugadores').children.length;card.querySelector('.ux-team-count').textContent=n+' de '+(torneo==='2'?5:30)+' fichas consultadas';const p=card.querySelector('progress');p.value=n;p.hidden=false;}
function uxNormal(s){return String(s).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();}
function uxFiltrar(root,input){const q=uxNormal($(input).value);for(const r of $(root).children)r.hidden=!uxNormal(r.querySelector('span')?.textContent||r.textContent).includes(q);}
function uxPrepararFechas(){const sel=$('uxFecha'),old=sel.value,fechas=[...new Set(partidos.map(p=>p.fecha))].sort((a,b)=>a-b);sel.replaceChildren(new Option('Todas',''),...fechas.map(f=>new Option('Fecha '+f,String(f))));const next=partidos.filter(p=>!p.jugado).map(p=>p.fecha).sort((a,b)=>a-b)[0];sel.value=fechas.includes(+old)&&old?old:next?String(next):'';uxFiltrarPartidos();}
function uxFiltrarPartidos(){const f=$('uxFecha').value,e=$('uxEstadoPartido').value,q=uxNormal($('uxBuscarPartido').value);let n=0;for(const r of $('partidos').children){r.hidden=!!((f&&r.dataset.fecha!==f)||(e!=='todos'&&r.dataset.estado!==e)||!uxNormal(r.firstElementChild.textContent).includes(q));if(!r.hidden)n++;}$('uxPartidoEstado').textContent=n+' partidos visibles de '+$('partidos').children.length+(n?'':' · Cambiá los filtros para ver otros encuentros.');}
async function uxAbrirAutorizacion(codigo){$('documentalBuscar').elements.codigo.value=codigo;uxIr('documentalBuscar');await consultarDocumental(codigo);}
function uxPermisos(d,retirado){const box=$('uxPermisos');box.replaceChildren();for(const [label,ok] of [['Privado',d?.privado],['Difusión',d?.publico],['Imagen',d?.imagenes]]){const b=node('span',label+': '+(retirado?'retirado':ok?'autorizado':d?'no autorizado':'sin registro'));b.className='ux-permiso '+(ok&&!retirado?'ux-ok':'');box.append(b);}}
$('uxBuscarJugador').addEventListener('input',lm28Render);$('uxBuscarPadron').addEventListener('input',()=>uxFiltrar('padronLista','uxBuscarPadron'));
for(const id of ['uxFecha','uxEstadoPartido','uxBuscarPartido'])$(id).addEventListener(id==='uxBuscarPartido'?'input':'change',uxFiltrarPartidos);
$('uxRevisar').onclick=()=>{uxIr('inscripcionEquipoPanel');$('verInvEquipos').click();};$('uxPortal').onclick=()=>{$('enlaceVista').click();};
form('uxBuscarDni',async f=>{
 wipe('uxDniResultado');const l=liga,u=auth.currentUser?.uid,k=normalizarDni(f.dni),idx=await getDocFromServer(refIndice(l,k));
 if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió la sesión o la liga.');$('uxBuscarDni').reset();
 if(!idx.exists()){fila('uxDniResultado','No se encontró una identidad con ese DNI de ensayo.');return;}
 const codigo=codigoInterno(idx.data().codigo),reg=await data(refPadron(l,codigo)),p=await pvResolver(l,codigo,reg,new Map());
 if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió la sesión o la liga.');pvTarjeta('uxDniResultado',p,l,u);
});

$('uxMenu').onclick=()=>{const b=$('uxMenu'),open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(open));document.querySelector('.admin-sidebar').classList.toggle('ux-open',open);};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1),el=$(id);if(!el)return;for(let x=el;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;if(a.closest('.admin-sidebar')){document.querySelector('.admin-sidebar').classList.remove('ux-open');$('uxMenu').setAttribute('aria-expanded','false');}});

click('exportarPlantel',async()=>{lm28Contexto(lm28Datos);const filas=lm28Filas();if(!filas.length)throw Error('No hay filas para exportar.');if(!lm53Confirmar('¿Descargar el listado filtrado? No incluye DNI ni códigos.'))return;descargarCSV('jugadores-campeonato.csv',lm28Exportar(filas));});
function linkPublico(){if(!liga||!torneo||!champ)throw Error('Abrí el campeonato primero.');return new URL('portal.html?'+new URLSearchParams({liga,torneo}),location.href).href;}
click('copiarPortal',async()=>navigator.clipboard.writeText(linkPublico()));
// Abrir WhatsApp desde el clic directo, sin compartir datos privados.
$('compartirPortal').addEventListener('click',()=>{try{const url=linkPublico();window.open(enlaceWhatsapp('Consultá el fixture, resultados y tabla de nuestro campeonato en Gestión deportiva: '+url),'_blank','noopener,noreferrer');}catch(e){msg(e.message);}});




// Centro de jornada. Todas las escrituras deportivas conservan las reglas y revisiones existentes.

function jornadaReset(){controlReset();agendaJornada=[];agendaConsultada=false;wipe('jornadaResumen','jornadaPartidos','jornadaCarnetEstado','jornadaEstado');$('jornadaFecha').replaceChildren();$('jornadaBuscar').value='';$('jornadaHorario').reset();$('jornadaCarnet').reset();}
function contextoJornada(){const l=liga,t=torneo,u=auth.currentUser?.uid;if(!l||!t||!champ||!u)throw Error('Abrí un campeonato.');return ()=>{if(l!==liga||t!==torneo||u!==auth.currentUser?.uid)throw Error('Cambió la sesión o el campeonato.');};}
function partidosJornada(){return jornada(partidos,$('jornadaFecha').value);}
function nombreJornada(e){return equipos.find(x=>x.id===e)?.nombre||'Equipo '+e;}
function jornadaRender(){const f=$('jornadaFecha'),old=f.value,fechas=[...new Set(partidos.map(p=>p.fecha))].sort((a,b)=>a-b);f.replaceChildren(...fechas.map(n=>new Option('Fecha '+n,String(n))));f.value=fechas.includes(Number(old))?old:String(siguienteFecha(partidos));jornadaPintar();}
function jornadaPintar(){wipe('jornadaResumen','jornadaPartidos','jornadaCarnetEstado');const ps=partidosJornada(),r=resumenJornada(ps);for(const [k,v] of [['Programados',r.total],['Finalizados',r.jugados],['Pendientes',r.pendientes]]){const d=node('div');d.append(node('strong',v),node('small',k));$('jornadaResumen').append(d);}for(const id of ['jornadaHorarioPartido','jornadaCarnetPartido'])$(id).replaceChildren(...ps.map(p=>new Option(nombreJornada(p.local)+' — '+nombreJornada(p.visitante),p.id)));for(const p of ps){const d=node('article');d.className='jornada-partido';d.dataset.partido=p.id;d.dataset.busqueda=uxNormal(nombreJornada(p.local)+' '+nombreJornada(p.visitante)+' '+p.id);const score=node('div');score.className='jornada-score';for(const [lado,v] of [['local',p.gl],['visitante',p.gv]]){const i=node('input');i.type='number';i.min=0;i.max=99;i.step=1;i.value=p.jugado?String(v):'';i.disabled=p.jugado;i.setAttribute('aria-label','Goles '+lado+' '+p.id);i.dataset.lado=lado;score.append(i);}const h=agendaJornada.find(a=>a.id===p.id),nota=node('div',p.jugado?'Resultado registrado · editar desde aquí':'Pendiente de carga');nota.className='jornada-nota';if(h)nota.append(node('p',h.estado==='postergado'?'Postergado':h.fecha+' · '+h.hora+' · '+h.cancha));nota.append(boton(p.jugado?'Revisar acta':'Cargar partido completo',()=>controlAbrir(p.id)));d.append(node('strong',nombreJornada(p.local)),score,node('strong',nombreJornada(p.visitante)),nota);$('jornadaPartidos').append(d);}$('jornadaEstado').textContent=ps.length?(agendaConsultada?'Horarios consultados.':'Horarios aún no consultados.'):'No hay partidos en esta fecha.';for(const id of ['jornadaGuardar','jornadaImprimir','jornadaCompartir','jornadaPlaca'])$(id).disabled=!ps.length;}
$('jornadaFecha').addEventListener('change',()=>{$('jornadaBuscar').value='';jornadaPintar();});
$('jornadaBuscar').addEventListener('input',()=>{const q=uxNormal($('jornadaBuscar').value);for(const d of $('jornadaPartidos').children)d.hidden=!d.dataset.busqueda.includes(q);});
async function jornadaLeerAgenda(){const sigue=contextoJornada();const a=await list(subcol('programacionLiga'),552);sigue();agendaJornada=a;agendaConsultada=true;}
click('jornadaActualizar',async()=>{const sigue=contextoJornada();const ps=await list(colP(liga,torneo),552);sigue();partidos=ps;await jornadaLeerAgenda();renderResultados();});
click('jornadaGuardar',lm45Rapido);
form('jornadaHorario',async f=>{const sigue=contextoJornada(),h=horario(f),id=f.partido;await jornadaLeerAgenda();sigue();const c=conflictos(id,h,agendaJornada,partidos);if(c.length)throw Error('Horario superpuesto con '+c.join(', ')+'.');if(!lm53Confirmar('¿Guardar la programación privada?'))return;await guardarRevision(sub('programacionLiga',id),h);await jornadaLeerAgenda();jornadaPintar();$('jornadaEstado').textContent='Programación guardada.';});
click('jornadaImprimir',async()=>{const sigue=contextoJornada(),ps=partidosJornada();if(!ps.length||!lm53Confirmar('¿Preparar '+ps.length+' planillas? Puede consumir muchas lecturas.'))return;const root=$('reporteImpresion'),tmp=node('div');root.replaceChildren();try{for(const p of ps){sigue();const m=await modeloPlanillaJornada(p.id);sigue();dibujarPlanilla(tmp,m);root.append(...tmp.children);}await prepararLogo(root);sigue();window.addEventListener('afterprint',()=>root.replaceChildren(),{once:true});window.print();}catch(e){root.replaceChildren();throw e;}});
click('jornadaCompartir',async()=>{contextoJornada();if(!lm53Confirmar('¿Compartir solo nombres de equipos y marcadores ficticios revisados?'))return;window.open(enlaceWhatsapp(textoJornada(partidosJornada(),equipos,$('jornadaFecha').value,[])),'_blank','noopener,noreferrer');});
click('jornadaPlaca',async()=>{contextoJornada();const ps=partidosJornada();if(!ps.length)throw Error('Sin partidos.');const c=document.createElement('canvas');c.width=1080;c.height=240+ps.length*82;const x=c.getContext('2d');x.fillStyle='#0b192c';x.fillRect(0,0,c.width,c.height);x.fillStyle='#166534';x.fillRect(0,0,1080,115);x.fillStyle='#facc15';x.font='bold 40px sans-serif';x.fillText('Gestión deportiva',40,70);x.fillStyle='#fff';x.font='bold 32px sans-serif';x.fillText('Fecha '+$('jornadaFecha').value+' · '+champ.nombre.slice(0,38),40,170);x.font='22px sans-serif';ps.forEach((p,i)=>{const y=205+i*82;x.fillStyle='#192d42';x.fillRect(25,y,1030,72);x.fillStyle='#fff';x.fillText(nombreJornada(p.local).slice(0,35),45,y+44,390);x.textAlign='center';x.font='bold 29px sans-serif';x.fillStyle='#facc15';x.fillText(p.jugado?p.gl+' - '+p.gv:'vs.',540,y+44);x.textAlign='right';x.font='22px sans-serif';x.fillStyle='#fff';x.fillText(nombreJornada(p.visitante).slice(0,35),1035,y+44,390);x.textAlign='left';});x.fillStyle='#bac9dc';x.font='20px sans-serif';x.fillText('Datos ficticios · Revisá antes de compartir',40,c.height-10);const a=node('a');a.download='jornada-'+$('jornadaFecha').value+'-ensayo.png';a.href=c.toDataURL('image/png');a.click();});
form('jornadaCarnet',async f=>{const sigue=contextoJornada(),k=codigoCarnet(f.codigo);wipe('jornadaCarnetEstado');$('jornadaCarnet').elements.codigo.value='';const p=await data(sub('partidos',f.partido)),r=await data(refPadron(liga,k));sigue();if(r.retirado||r.torneo!==torneo||![p.local,p.visitante].includes(r.equipo))throw Error('Ficha retirada o no correspondiente a este partido.');const loc={torneo,equipo:r.equipo,jugador:r.jugador};const [v,s,d,j]=await Promise.all([data(refVinculo(liga,loc)),getDocFromServer(sub('equipos',loc.equipo,'jugadores',loc.jugador,'disciplina','sancion')),getDocFromServer(sub('tribunalLiga',k)),data(refJugador(liga,loc))]);sigue();if(v.codigo!==k)throw Error('Vínculo no válido.');let estado=estadoFicha(r,loc,s.exists()?s.data():null,p.fecha);if(estado==='Sin bloqueo registrado'&&d.exists()&&bloqueado(d.data(),p.fecha))estado='Sanción por jornada';$('jornadaCarnetEstado').textContent=j.alias+' · '+estado+' · Estado actual; no acredita identidad ni asistencia.';});
form('jornadaCopiar',async()=>{throw Error('Invitá al delegado mediante un enlace nuevo.');});
async function soporteVer(){if(!liga)throw Error('Abrí una liga.');const l=liga,u=auth.currentUser?.uid,rows=await list(collection(db,'sparkCandidatas',l,'soporteEnsayo'),50);if(l!==liga||u!==auth.currentUser?.uid)throw Error('Cambió la sesión.');wipe('soporteLista');for(const r of rows)fila('soporteLista',r.tipo+' · '+r.referencia+' · '+r.estado,owner()&&r.estado==='pendiente'?[boton('Cerrar consulta',async()=>{await update(doc(db,'sparkCandidatas',l,'soporteEnsayo',r.id),r.revision,{estado:'cerrada'});await soporteVer();})]:[]);if(!rows.length)fila('soporteLista','Sin solicitudes consultadas.');}
click('soporteVer',soporteVer);
form('soporteNuevo',async f=>{if(!liga||owner())throw Error('Solo cliente de ensayo.');if(!['acceso','fixture','inscripcion','cobros','otro'].includes(f.tipo)||!/^PRUEBA-[A-Z0-9-]{1,32}$/.test(f.referencia))throw Error('Referencia ficticia inválida.');const id=crypto.randomUUID().replaceAll('-','');await create(doc(db,'sparkCandidatas',liga,'soporteEnsayo',id),{tipo:f.tipo,referencia:f.referencia,estado:'pendiente',creado:serverTimestamp()});$('soporteNuevo').reset();await soporteVer();});

function gestionRestablecer(){$('sesion').classList.remove('gestion-simple');$('gestionModo').setAttribute('aria-pressed','false');$('gestionModo').textContent='Activar modo sencillo';wipe('gestionAvisosLista');}
$('gestionModo').addEventListener('click',()=>{const a=$('sesion').classList.toggle('gestion-simple');$('gestionModo').setAttribute('aria-pressed',String(a));$('gestionModo').textContent=a?'Mostrar opciones avanzadas':'Activar modo sencillo';});
function gestionAvisos(avisos){const r=$('gestionAvisosLista');r.replaceChildren();for(const a of avisos)r.append(node('li',a));if(champ){r.append(node('li',partidos.filter(p=>!p.jugado).length+' partidos de liga pendientes'));r.append(node('li','Consultá las inscripciones y el tribunal para revisar pendientes; no se cuentan automáticamente.'));}if(!r.children.length)r.append(node('li','Sin avisos de vigencia consultados.'));}

// Control deportivo privado de ensayo. Guarda una corrección por transacción.
function controlReset(){editor=null;lm45Limpiar();lm30Reset();show('controlPartido',false);wipe('controlEventos','controlHistLista','controlEstado','controlPrevista','controlTotales');$('controlMarcador').reset();$('controlEvento').reset();$('controlJugador').replaceChildren();}
function controlCtx(){const x=editor;if(!x)throw Error('Abrí un partido.');x.sigue();return x;}
async function controlAbrir(id,desplazar=true,ubicacion='fixture'){const sigue=contextoJornada();controlReset();lm30Colocar(ubicacion);const p={id,...await data(sub('partidos',id))};sigue();const [a,b,ev]=await Promise.all([list(colJ(liga,torneo,p.local),30),list(colJ(liga,torneo,p.visitante),30),list(subcol('partidos',id,'estadisticas'),60)]);sigue();const fichas=[...a.map(j=>({...j,equipo:p.local,clave:p.local+'-'+j.id})),...b.map(j=>({...j,equipo:p.visitante,clave:p.visitante+'-'+j.id}))];editor={p,ev,fichas,sigue};$('controlTitulo').textContent='Fecha '+p.fecha+' · '+nombreJornada(p.local)+' — '+nombreJornada(p.visitante);$('controlLocal').textContent=nombreJornada(p.local);$('controlVisitante').textContent=nombreJornada(p.visitante);const f=$('controlMarcador').elements;f.gl.value=p.gl;f.gv.value=p.gv;f.estado.value=p.jugado?'jugado':'pendiente';$('controlJugador').replaceChildren(new Option('Elegí jugador por nombre y dorsal',''),...fichas.map(j=>new Option(nombreJornada(j.equipo)+' · '+lm30Nombre(j),j.clave)));const z=totales(p,ev);$('controlTotales').textContent='Goles atribuidos: '+z.local+' / '+p.gl+' — '+z.visitante+' / '+p.gv+(z.local!==p.gl||z.visitante!==p.gv?' · Pendiente de conciliación':' · Conciliados');for(const e of ev.filter(e=>e.goles||e.amarillas||e.roja)){const j=fichas.find(j=>j.clave===e.id),d=node('div');d.className='control-evento';d.append(node('strong',nombreJornada(e.equipo)+' · '+(j?lm30Nombre(j):'Jugador histórico sin ficha consultable')),node('span',e.goles+' goles · '+e.amarillas+' amarillas'+(e.roja?' · roja':'')));if(j)d.append(boton('Editar',()=>{$('controlJugador').value=e.id;controlSeleccion();}));$('controlEventos').append(d);}show('controlPartido',true);if(ubicacion==='goles'){ $('lm30Fecha').value=String(p.fecha);lm30Opciones(p.id); }lm30Preparar();controlSeleccion();controlPreview();await lm45Montar(editor);if(desplazar)$('controlPartido').scrollIntoView({block:'start'});}
function controlSeleccion(){const x=editor;if(!x)return;const id=$('controlJugador').value,e=x.ev.find(e=>e.id===id),f=$('controlEvento').elements;f.goles.value=e?.goles??0;f.amarillas.value=e?.amarillas??0;f.roja.value=String(e?.roja??false);for(const b of $('controlEvento').querySelectorAll('button'))b.disabled=!id||!x.p.jugado;lm30Pintar();}
$('controlJugador').addEventListener('change',controlSeleccion);
for(const [k,max] of [['goles',99],['amarillas',2]]){const input=$('controlEvento').elements[k],wrap=node('div');wrap.className='control-stepper';input.after(wrap);wrap.append(boton('−',()=>{input.value=String(Math.max(0,(Number(input.value)||0)-1));}),boton('+',()=>{input.value=String(Math.min(max,(Number(input.value)||0)+1));}));wrap.firstChild.setAttribute('aria-label','Restar '+k);wrap.lastChild.setAttribute('aria-label','Sumar '+k);}
function controlPreview(){if(!editor)return;try{const x=editor,n=leerMarcador(fields($('controlMarcador')));validarMarcador(x.p,n,x.ev);const base=partidos.map(p=>p.id===x.p.id?x.p:p),before=tabla(equipos,base),after=tabla(equipos,base.map(p=>p.id===x.p.id?{...p,...n}:p));$('controlPrevista').textContent='Vista previa con resultados consultados: '+[x.p.local,x.p.visitante].map(id=>{const a=before.find(e=>e.id===id),b=after.find(e=>e.id===id);return a.nombre+' '+a.pts+' → '+b.pts+' pts (puesto '+(before.indexOf(a)+1)+' → '+(after.indexOf(b)+1)+')';}).join(' · ');}catch(e){$('controlPrevista').textContent=e.message;}}
$('controlMarcador').addEventListener('input',controlPreview);
async function controlGuardar(){throw Error('Usá el acta completa para corregir marcador y estadísticas; el historial anterior queda disponible para consulta.');}
form('controlMarcador',async f=>controlGuardar('resultado',leerMarcador(f)));
function eventoControl(f){const x=controlCtx(),j=x.fichas.find(j=>j.clave===f.ficha);if(!j)throw Error('Elegí jugador.');return extra.evento({equipo:String(Number(j.equipo)),jugador:String(Number(j.id)),goles:f.goles,amarillas:f.amarillas,roja:f.roja},x.p);}
form('controlEvento',async f=>controlGuardar('evento',eventoControl(f)));
click('controlQuitar',async()=>{const f=fields($('controlEvento'));await controlGuardar('evento',eventoControl({...f,goles:'0',amarillas:'0',roja:'false'}));});
click('controlRefrescar',()=>controlAbrir(controlCtx().p.id,true,lm30Ubicacion()));
click('controlCerrar',async()=>controlReset());
click('controlSiguiente',async()=>{const x=controlCtx(),ps=lm30Ubicacion()==='goles'?lm30Partidos(partidos,x.p.fecha):jornada(partidos,x.p.fecha),i=ps.findIndex(p=>p.id===x.p.id);if(i<0||i+1>=ps.length)throw Error('Último partido de la jornada.');await controlAbrir(ps[i+1].id,true,lm30Ubicacion());});
click('controlHorario',async()=>{const x=controlCtx();await jornadaLeerAgenda();x.sigue();$('jornadaFecha').value=String(x.p.fecha);jornadaPintar();$('jornadaHorarioPartido').value=x.p.id;const h=agendaJornada.find(a=>a.id===x.p.id);if(h)for(const k of ['fecha','hora','cancha','duracion','estado'])$('jornadaHorario').elements[k].value=h[k];$('jornadaHorario').closest('details').open=true;$('jornadaHorario').scrollIntoView({block:'start'});});
click('controlTribunal',async()=>{const x=controlCtx(),j=x.fichas.find(j=>j.clave===$('controlJugador').value);if(!j)throw Error('Elegí jugador.');$('tribunalEquipo').value=j.equipo;$('tribunalJugadores').replaceChildren(...x.fichas.filter(f=>f.equipo===j.equipo).map(f=>new Option(f.alias+' · N.º '+f.dorsal,f.id)));$('tribunalJugadores').value=j.id;uxIr('tribunalPanel');await tribunalConsultar();$('tribunalPanel').scrollIntoView({block:'start'});});
function resumenControl(h,v){if(!v)return 'Sin registro';return h.tipo==='resultado'?(v.jugado?v.gl+' – '+v.gv:'Pendiente'):(v.goles+' goles · '+v.amarillas+' amarillas · '+(v.roja?'roja':'sin roja'));}
click('controlHistorial',async()=>{const x=controlCtx(),root=$('controlHistLista');root.replaceChildren();const snap=await getDocsFromServer(query(subcol('partidos',x.p.id,'correccionesEnsayo'),orderBy('fecha','desc'),limit(30)));x.sigue();for(const d of snap.docs){const h=d.data(),el=node('div');el.className='control-evento';el.append(node('strong',h.tipo==='resultado'?'Marcador':'Ficha '+h.objeto),node('p',resumenControl(h,h.antes)+' → '+resumenControl(h,h.despues)),node('small',h.fecha.toDate().toLocaleString('es-AR')+' · Responsable: '+h.actor));const v=h.tipo==='resultado'?x.p:x.ev.find(e=>e.id===h.objeto);if(v){const {id,...actual}=v;if(iguales(h.despues,actual))el.append(node('small','Para restaurar valores, editá el acta completa.'));}root.append(el);}if(!snap.size)root.append(node('p','Sin correcciones realizadas desde este editor.'));});

// LM_INCORPORACIONES_V32: el acceso único usa lm27Delegados, con contexto de liga y torneo.

$('pvBuscar').addEventListener('input',pvFiltrar);
$('pvFiltroEstado').addEventListener('change',pvFiltrar);
for(const id of ['trasladarPadron','suspenderPadron']){
 const f=$(id),aviso=f.querySelector('.pv-seleccion');
 const limpiar=()=>{if(aviso)aviso.textContent='';if(id==='suspenderPadron')wipe('globalPadronSalida');};
 f.elements.codigo.addEventListener('input',limpiar);f.addEventListener('reset',()=>{if(aviso)aviso.textContent='';});
}


// LM_SELECTOR_LIGAS_V1
{
 const el=id=>document.getElementById(id), panel=el('lmSelectorLigas'), original=el('abrirLiga'), manual=el('lmAccesoDirecto');
 const cards=el('lmTarjetasLigas'), mensaje=el('lmEstadoLigas'), refresh=el('lmActualizarLigas'); // LM_SELECTOR_LIGAS_V2_TARJETAS
 let registros=[], generation=0, session=null, loading=false, failed=false;
 const norm=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
 const status=x=>!x.activo?'suspendida':(x.vence?.toMillis?.()??0)<=Date.now()?'vencida':'activa';
 const label=x=>({activa:'Activa',vencida:'Vencida',suspendida:'Suspendida'})[status(x)];
 const allowed=x=>owner()||status(x)==='activa';
 const n=(tag,txt,cls)=>{const a=document.createElement(tag);if(txt!==undefined)a.textContent=txt;if(cls)a.className=cls;return a;};
 const date=x=>{try{return aFecha(x.vence).split('-').reverse().join('/');}catch{return 'Sin fecha';}};

 function seleccionarLiga(id){if(loading||failed||session!==auth.currentUser?.uid||!registros.some(x=>x.id===id&&allowed(x)))return;original.elements.liga.value=id;original.requestSubmit();}
 function render(){
  const bus=norm(el('lmBuscarLiga').value), filtro=el('lmEstadoLiga').value;
  const list=registros.filter(x=>norm(x.nombre).includes(bus)&&(!filtro||status(x)===filtro));
  cards.replaceChildren();
  for(const x of list){
   const card=n('article',undefined,'lm-selector-card'), head=n('div',undefined,'lm-selector-card-head');head.append(n('h4',x.nombre),n('span',label(x),'lm-selector-status '+status(x)));
   card.append(head,n('p','Demo gratuita · Un campeonato editable y uno de consulta'));
   const b=n('button',allowed(x)?'Administrar liga':'Acceso no disponible');b.type='button';b.disabled=loading||failed||!allowed(x);b.addEventListener('click',()=>seleccionarLiga(x.id));card.append(b);cards.append(card);
  }

  if(!loading&&!failed)mensaje.textContent=registros.length?`${list.length} de ${registros.length} ligas disponibles.`:'No tenés ligas asignadas a esta cuenta. Si sos delegado, ingresá desde tu enlace de equipo o consultá al organizador.';
 }
 async function load(){
  const uid=auth.currentUser?.uid;if(!uid)return;const seq=++generation;session=uid;loading=true;failed=false;registros=[];refresh.disabled=true;mensaje.textContent='Consultando ligas…';render();
  const current=()=>seq===generation&&uid===auth.currentUser?.uid;
  try{
   const c=collection(db,'sparkCandidatas'), constraints=owner()?[]:[lmSelectorWhere('uid','==',uid)], all=[];let cursor=null;
   for(;;){const page=await getDocsFromServer(query(c,...constraints,orderBy(documentId()),...(cursor?[startAfter(cursor)]:[]),limit(100)));if(!current())return;
    for(const d of page.docs){const x=d.data();if((owner()||x.uid===uid)&&typeof x.nombre==='string'&&Number.isInteger(x.cupo))all.push({id:d.id,nombre:x.nombre,cupo:x.cupo,activo:x.activo,vence:x.vence});}
    if(page.size<100)break;cursor=page.docs.at(-1);
   }
   if(!current())return;registros=all.sort((a,b)=>a.nombre.localeCompare(b.nombre,'es',{sensitivity:'base'})||a.id.localeCompare(b.id));
   // Verify explicit legacy links independently from the normal league selector.
   let inv=null,esDelegado=false;
   if(!owner()&&new URLSearchParams(location.search).has('invitacion')){try{inv=await lm36ComprobarInv(uid);}catch{/* No vigente o sin permiso. */}if(!current())return;if(inv){lm36MostrarInv(inv);}else{$('lm36AvisoInv').textContent='Esta invitación no está disponible para tu cuenta. Pedí un enlace vigente al organizador.';$('lm36AvisoInv').hidden=false;}}
   if(!owner()&&!inv){try{const idx=await getDocsFromServer(query(collection(db,'delegadosEnsayo',uid,'equipos'),limit(100)));if(!current())return;for(const a of idx.docs){const x=a.data();if(!/^[a-z0-9][a-z0-9-]{0,39}$/.test(x.liga)||!/^([1-9]|[1-4][0-9]|50)$/.test(x.torneo)||!/^(0[1-9]|1[0-9]|2[0-4])$/.test(x.equipo))continue;try{const g=await getDocFromServer(doc(db,'sparkCandidatas',x.liga,'torneos',x.torneo,'delegadosEquipo',x.equipo));if(!current())return;if(g.data()?.activo&&g.data().uid===uid){esDelegado=true;break;}}catch{/* Índice sin permiso vigente. */}}}catch{/* No descartar las ligas si falla la consulta de delegados. */}}
   if(!current())return;$('lm36DelegadoNav').hidden=!esDelegado;
   if(lm36Destino({owner:owner(),demo:true,ligaDirecta:!!lm36Liga(location.search),invitacion:!!inv,ligas:all.length,delegado:esDelegado})==='delegado'){location.replace('delegado.html');return;}
  }catch(e){if(!current())return;failed=true;registros=[];mensaje.textContent='No se pudo consultar el listado. Actualizá o usá tu enlace de acceso.';console.warn('Selector de ligas:',e.code||e.message);}
  finally{if(current()){loading=false;refresh.disabled=false;render();}}
 }
 manual.querySelector('button').addEventListener('click',()=>{const direct=lm36Liga(location.search);if(direct)original.elements.liga.value=direct;});refresh.addEventListener('click',()=>void load());el('lmBuscarLiga').addEventListener('input',render);el('lmEstadoLiga').addEventListener('change',render);
 // Style the existing tournament list without replacing its buttons or behavior.
 el('listaTorneos')?.classList.add('lm-torneos-grid');
 onAuthStateChanged(auth,u=>{++generation;session=u?.uid??null;registros=[];loading=false;failed=false;el('lmBuscarLiga').value='';el('lmEstadoLiga').value='';panel.hidden=!u;const direct=lm36Liga(location.search);manual.hidden=!direct;manual.open=!!direct;if(direct)original.elements.liga.value=direct;mensaje.textContent='';render();if(u)void load();});
}


// LM_NAVEGACION_LIGAS_V3
const lmNavRoot=document.getElementById('sesion');
const lmNavLeague=document.getElementById('ligaPanel');
const lmNavTournament=document.getElementById('torneoPanel');
const lmNavSection=lmNavLeague.parentElement;
const lmNavSelector=document.getElementById('lmSelectorLigas');
lmNavSection.classList.add('lm-nav-league-section');
const lmNavBar=document.createElement('nav');
lmNavBar.className='lm-nav-bar';lmNavBar.setAttribute('aria-label','Navegación de ligas');
const lmNavText=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e;};
const lmNavButton=(text,action)=>{const b=lmNavText('button',text);b.type='button';b.addEventListener('click',action);return b;};
const lmNavBack=lmNavButton('← Todas las ligas',()=>{if(busy)return;clear();document.getElementById('abrirLiga').reset();document.getElementById('lmActualizarLigas').click();lmNavSelector.scrollIntoView({block:'start'});});
const lmNavBackLeague=lmNavButton('← Volver a la liga',()=>{if(!busy&&liga)void run(()=>abrir(liga));});
const lmNavTitle=lmNavText('h2','');
const lmNavTabs=document.createElement('div');lmNavTabs.className='lm-nav-tabs';
lmNavBar.append(lmNavBack,lmNavBackLeague);
const lmNavCentro=document.getElementById('uxInicio');
if(lmNavCentro){const b=lmNavButton('Centro de gestión',()=>{const open=lmNavRoot.dataset.lmCentro!=='si';lmNavRoot.dataset.lmCentro=open?'si':'no';b.setAttribute('aria-expanded',String(open));if(open)lmNavCentro.scrollIntoView({block:'start'});});b.id='lmNavCentroBoton';b.setAttribute('aria-expanded','false');lmNavBar.append(b);}
lmNavBar.append(lmNavTitle,lmNavTabs);
lmNavSection.before(lmNavBar);
// Keep existing sections and form event handlers; only change their presentation.
for(const e of lmNavSection.children)if(e!==lmNavLeague)e.classList.add('lm-nav-home-only');
for(const id of ['propietario','delegadoPanel','uxInicio'])document.getElementById(id)?.classList.add('lm-nav-home-extra');
const lmNavGroups={padronAdmin:'padron',gestionDocumental:'documentos',comercialPanel:'config',pagosPanel:'config',editarPlan:'config'};
for(const e of lmNavLeague.children){if(['ligaNombre','plan'].includes(e.id))continue;e.dataset.lmNavGroup=lmNavGroups[e.id]|| (e.id==='modoPadron'?'padron':'campeonatos');}
const lmNavForm=document.getElementById('crearTorneo');
const lmNavCreate=document.createElement('details');lmNavCreate.className='lm-nav-create';lmNavCreate.dataset.lmNavGroup='campeonatos';lmNavCreate.append(lmNavText('summary','+ Crear campeonato'));lmNavForm.before(lmNavCreate);lmNavCreate.append(lmNavForm);
// LM_GESTION_JUGADORES_V6: separar por contenido, incluso si el bloque local no tiene id.
function lmGestionTop(el){if(!el||!lmNavLeague.contains(el))return null;while(el.parentElement!==lmNavLeague){el=el.parentElement;if(!el||el===lmNavLeague)return null;}return el;}
function lmGestionAbrirDetalles(el){for(let p=el.parentElement;p&&p!==lmNavLeague;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;}
const lmGestionIds=['padronLista','verPadron','trasladarPadron','suspenderPadron','vincularPadron','uxBuscarDni','uxDniResultado','padronNav','modoPadron','pvBuscar','pvFiltroEstado','globalPadronSalida'];
const lmGestionBlocks=new Set(lmGestionIds.map(id=>lmGestionTop(document.getElementById(id))).filter(Boolean));
for(const block of lmGestionBlocks){
 // Do not hide a mixed container that also contains tournaments.
 if(block.contains(document.getElementById('listaTorneos'))||block.contains(document.getElementById('crearTorneo')))continue;
 block.dataset.lmNavGroup='padron';block.classList.add('lm-gestion-jugadores-v6');
}
const lmGestionPanel=lmGestionTop(document.getElementById('padronLista'));
if(lmGestionPanel&&lmGestionPanel.dataset.lmNavGroup==='padron'){
 const titulo=lmGestionPanel.querySelector('h3');if(titulo&&/padr[oó]n/i.test(titulo.textContent))titulo.textContent='Gestión de jugadores';
 // Preserve the exact original forms, event handlers and permissions. Collapse manual operations.
 const actions=new Set();
 for(const id of ['trasladarPadron','suspenderPadron','vincularPadron']){
  const f=document.getElementById(id);if(!f||!lmGestionPanel.contains(f))continue;
  let d=f.closest('details');
  if(!d||!lmGestionPanel.contains(d)){
   d=document.createElement('details');d.className='lm-gestion-avanzada';
   const summary=document.createElement('summary');summary.textContent=({trasladarPadron:'Transferencia manual',suspenderPadron:'Suspensión general manual',vincularPadron:'Vincular ficha manualmente'})[id];
   f.before(d);d.append(summary,f);
  }
  if(d.contains(document.getElementById('padronLista'))||d.contains(document.getElementById('verPadron')))continue;
  d.open=false;actions.add(d);
 }
 for(const d of actions)if(d.parentElement===lmGestionPanel)lmGestionPanel.append(d);
 const refresh=document.getElementById('verPadron');if(refresh)refresh.textContent='Actualizar listado de jugadores';
}

// LM_CUPOS_AUTOMATICOS_V8
const lmCupoForm=lmNavForm;
const lmCupoSlot=lmCupoForm.elements.slot;
const lmCupoSlotLabel=lmCupoSlot.closest('label');
if(lmCupoSlotLabel)lmCupoSlotLabel.hidden=true;
lmCupoSlot.required=false;lmCupoSlot.disabled=true;lmNavCreate.hidden=true;
const lmCupoBox=document.createElement('section');lmCupoBox.className='lm-cupo-v7';lmCupoBox.dataset.lmNavGroup='campeonatos';
const lmCupoTitle=lmNavText('h3','Campeonatos de la demo');
const lmCupoInfo=lmNavText('p','Consultando cupos…');lmCupoInfo.setAttribute('role','status');
const lmCupoProgress=document.createElement('progress');lmCupoProgress.max=1;lmCupoProgress.value=0;lmCupoProgress.setAttribute('aria-label','Cupos utilizados');
const lmCupoRefresh=lmNavButton('Actualizar cupos',()=>{if(!busy&&liga)void run(()=>abrir(liga));});
const lmCupoAsk=lmNavButton('Solicitar ampliación de cupo',()=>{
 if(!client||!liga||busy||owner())return;
 lmCupoMessage.value=`Hola, quisiera ampliar en un campeonato el cupo de mi liga ${client.nombre}. Actualmente tengo ${client.cupo} contratado(s). ¿Cómo puedo realizar la transferencia?`;
 lmCupoContact.hidden=false;lmCupoMessage.focus();lmCupoMessage.select();
});
const lmCupoContact=document.createElement('div');lmCupoContact.hidden=true;
const lmCupoMessage=document.createElement('textarea');lmCupoMessage.readOnly=true;lmCupoMessage.rows=4;lmCupoMessage.setAttribute('aria-label','Mensaje para solicitar ampliación');
const lmCupoCopy=lmNavButton('Copiar mensaje',async()=>{try{await navigator.clipboard.writeText(lmCupoMessage.value);lmCupoCopyStatus.textContent='Mensaje copiado. Envialo al propietario por tu medio habitual.';}catch{lmCupoMessage.focus();lmCupoMessage.select();lmCupoCopyStatus.textContent='Seleccioná y copiá el mensaje manualmente.';}});
const lmCupoCopyStatus=lmNavText('p','');lmCupoCopyStatus.setAttribute('role','status');
lmCupoContact.append(lmNavText('p','Copiá este mensaje y envialo al propietario del servicio por tu medio habitual. No registra un pago ni envía una solicitud automáticamente.'),lmCupoMessage,lmCupoCopy,lmCupoCopyStatus);
lmCupoBox.append(lmCupoTitle,lmCupoInfo,lmCupoProgress,lmCupoRefresh,lmCupoAsk,lmCupoContact);lmNavCreate.before(lmCupoBox);
function lmCupoLibre(ids,max){
 if(!Number.isInteger(max)||max<1||max>50)return null;
 const ocupados=new Set(ids.map(Number));for(let i=1;i<=max;i++)if(!ocupados.has(i))return i;return null;
}
async function torneos(){
 const l=liga,uid=auth.currentUser?.uid;
 lmNavCreate.hidden=true;lmNavCreate.open=false;lmCupoInfo.textContent='Consultando cupos…';lmCupoAsk.hidden=true;lmCupoContact.hidden=true;
 await lmCupoOriginalTorneos();
 const existentes=await list(colT(l),50);
 if(l!==liga||uid!==auth.currentUser?.uid||!client)throw Error('La sesión cambió.');
 lmCupoRender(existentes);
}
function lmCupoVigente(c){return owner()||(c?.activo===true&&c.vence?.toMillis?.()>Date.now());}
function lmCupoRender(existentes){
 const max=client.cupo, usados=existentes.filter(t=>Number(t.id)>=1&&Number(t.id)<=max).length;
 const disponible=Number.isInteger(max)&&max>=0&&max<=50?Math.max(0,max-usados):0;
 const libre=lmCupoLibre(existentes.map(t=>t.id),max);const vigente=lmCupoVigente(client);
 const habilitado=vigente&&libre!==null;
 lmCupoInfo.textContent='Un campeonato de ejemplo (solo consulta) y uno de prueba (editable). No requiere abono.';
 lmCupoProgress.hidden=true;lmCupoRefresh.hidden=true;
 lmNavCreate.hidden=!habilitado;if(!habilitado)lmNavCreate.open=false;
 lmCupoForm.querySelector('button[type="submit"],button:not([type])').disabled=!habilitado;
 lmCupoAsk.hidden=true;lmCupoContact.hidden=true;lmCupoCopyStatus.textContent='';
 lmNavCreate.querySelector('summary').textContent='+ Crear nuevo campeonato';
}
async function lmCupoCrear(f){
 const l=liga,uid=auth.currentUser?.uid;
 if(!l||!uid)throw Error('Abrí una liga.');
 const calendario=f.calendario||'clasico';if(!CALENDARIOS.includes(calendario))throw Error('Formato inválido.');
 const n=nombre(f.nombre,80), actual=await data(refL(l));
 if(uid!==auth.currentUser?.uid||l!==liga)throw Error('La sesión cambió.');
 if(!owner()&&actual.uid!==uid)throw Error('Liga no autorizada.');
 if(!lmCupoVigente(actual))throw Error('El abono no está vigente.');
 const existentes=await list(colT(l),50);
 const libre=lmCupoLibre(existentes.map(t=>t.id),actual.cupo);
 if(libre===null){await abrir(l);throw Error('No hay cupos disponibles. Solicitá una ampliación.');}
 const t=String(libre),ref=refT(l,t);
 try{await runTransaction(db,async tx=>{
   const [planSnap,torneoSnap]=await Promise.all([tx.get(refL(l)),tx.get(ref)]);
   const p=planSnap.data();
   if(!p||uid!==auth.currentUser?.uid||l!==liga||(!owner()&&p.uid!==uid)||!lmCupoVigente(p)||!Number.isInteger(p.cupo)||p.cupo<libre||p.cupo>50)throw Error('El cupo o la vigencia cambió. Actualizá los datos.');
   if(torneoSnap.exists())throw Error('El cupo acaba de ocuparse. Actualizá y volvé a intentar.');
   tx.set(ref,{nombre:n,pausado:false,cerrado:false,...(calendario==='clasico'?{}:{calendario}),revision:1});
 });}catch(e){if(uid===auth.currentUser?.uid&&l===liga){try{await abrir(l);}catch{}}throw e;}
 if(uid!==auth.currentUser?.uid||l!==liga)throw Error('La sesión cambió.');
 lmCupoForm.reset();await abrir(l);await abrirT(t);
}

const lmNavTabButtons=new Map();
for(const [k,label] of [['campeonatos','Campeonatos'],['padron','Gestión de jugadores'],['documentos','Autorizaciones'],['config','Configuración']]){
 const b=lmNavButton(label,()=>{lmNavShow('liga',k);if(k==='padron'&&!busy&&!document.getElementById('padronLista').children.length)document.getElementById('verPadron').click();});lmNavTabs.append(b);lmNavTabButtons.set(k,b);
}
function lmNavShow(view,tab='campeonatos',scroll=false){
 if(lmNavRoot.dataset.lmView!==view){lmNavRoot.dataset.lmCentro='no';document.getElementById('lmNavCentroBoton')?.setAttribute('aria-expanded','false');}
 lmNavRoot.dataset.lmView=view;lmNavRoot.dataset.lmTab=tab;
 lmNavBar.hidden=view==='inicio';lmNavBackLeague.hidden=view!=='torneo';lmNavTabs.hidden=view!=='liga';
 lmNavTitle.textContent=view==='torneo'?(client?.nombre||'Liga')+' / '+(champ?.nombre||'Campeonato'):(client?.nombre||'Liga');
 for(const [k,b] of lmNavTabButtons){b.setAttribute('aria-pressed',String(k===tab));b.hidden=!Array.from(lmNavLeague.children).some(e=>e.dataset.lmNavGroup===k&&!e.hidden);}
 document.body.dataset.lm24View=view;
 if(scroll)lmNavBar.scrollIntoView({block:'start'});
}
function clear(){lm47Reset();lmNavOriginalClear();lmNavCreate.open=false;lm22Limpiar();lmNavShow('inicio');}
async function abrir(l){
 seleccionarTorneoDemo(null);
 const uid=auth.currentUser?.uid,prev=lmNavRoot.dataset.lmView==='liga'&&liga===l?lmNavRoot.dataset.lmTab:null;
 try{await lmNavOriginalAbrir(l);if(!uid||uid!==auth.currentUser?.uid||liga!==l||!client||lmNavLeague.hidden){clear();throw Error('No se pudo confirmar la liga.');}lmNavShow('liga',prev||'campeonatos',!prev);}
 catch(e){lmNavShow('inicio');throw e;}
}
async function abrirT(t){seleccionarTorneoDemo(t);lm47Reset();
 const uid=auth.currentUser?.uid,l=liga,same=lmNavRoot.dataset.lmView==='torneo'&&torneo===t;
 try{await lmNavOriginalAbrirT(t);if(!uid||uid!==auth.currentUser?.uid||liga!==l||torneo!==t||!champ||lmNavTournament.hidden)throw Error('No se pudo confirmar el campeonato.');lmNavShow('torneo','campeonatos',!same);lm23AbrirMenu(lmNavTournament,document,!same);await lm22ActualizarEquipos();}
 catch(e){if(uid===auth.currentUser?.uid&&client&&!lmNavLeague.hidden)lmNavShow('liga');else lmNavShow('inicio');throw e;}
}
function lmNavReveal(id){
 const el=document.getElementById(id);if(!el)return;
 if(['trasladarPadron','suspenderPadron'].includes(id))lmGestionAbrirDetalles(el);
 if(lmNavLeague.contains(el)&&!lmNavLeague.hidden){const group=el.closest('[data-lm-nav-group]')?.dataset.lmNavGroup||'campeonatos';lmNavShow('liga',group);}
 else if(lmNavTournament.contains(el)&&!lmNavTournament.hidden){lmNavShow('torneo');lm23SeleccionarMenu(lmNavTournament,document,id);}
 else if(id==='abrirLiga'||id==='inicioPanel'){lmNavShow('inicio');}
}
// LM_PANEL_V24
// Sidebar navigation is explicit; no legacy screen or URL is opened.
function lm24MenuClick(e){const a=e.target.closest?.('.admin-sidebar a[href^="#"]');if(!a)return false;e.preventDefault();e.stopImmediatePropagation();if(busy)return true;const id=a.getAttribute('href').slice(1),el=document.getElementById(id);if(!el)return true;
 if(id==='lmSelectorLigas'){if(liga)lmNavBack.click();else{lmNavShow('inicio');lmNavSelector.scrollIntoView({block:'start'});}}
 else if(id==='propietario'||id==='delegadoPanel'){lmNavShow('inicio');el.scrollIntoView({block:'start'});}
 else{lmNavReveal(id);if(id==='lm29Transferencias')void run(lm29Cargar);if(id==='seccionPlantilla'&&!lm28Datos)void run(lm28Cargar);if(id!=='seccionPlantilla'){limpiarIdentidad();$('lm28Ficha').open=false;}if(id==='padronLista'||id==='padronAdmin'){const b=lmNavTabButtons.get('padron');if(b&&!b.hidden)b.click();}for(let x=el;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;el.scrollIntoView({block:'start'});}
 document.querySelector('.admin-sidebar')?.classList.remove('ux-open');document.getElementById('uxMenu')?.setAttribute('aria-expanded','false');
 for(const x of document.querySelectorAll('.admin-sidebar a[aria-current]'))x.removeAttribute('aria-current');a.setAttribute('aria-current','true');return true;}
 document.addEventListener('click',e=>{if(lm24MenuClick(e))return;const a=e.target.closest?.('a[href^="#"]');if(a)lmNavReveal(a.getAttribute('href').slice(1));},true);
 document.getElementById('lm24Salir').addEventListener('click',()=>document.getElementById('salir').click());
 const lm24Mobile=document.getElementById('uxMenu');if(!lm24Mobile.onclick)lm24Mobile.addEventListener('click',()=>{const open=lm24Mobile.getAttribute('aria-expanded')!=='true';lm24Mobile.setAttribute('aria-expanded',String(open));document.querySelector('.admin-sidebar').classList.toggle('ux-open',open);});
 document.getElementById('lmNavCentroBoton')?.remove();
 const lm24Soporte=document.getElementById('soporteGestion');if(lm24Soporte)lm24Soporte.dataset.lmNavGroup='config';
lmNavShow('inicio');


// LM_PORTAL_PUBLICO_V9: keep the existing login event and role checks.
{
 const toggle=document.getElementById('verClave'),pass=document.getElementById('clavePreview');
 toggle?.addEventListener('click',()=>{const reveal=pass.type==='password';pass.type=reveal?'text':'password';toggle.setAttribute('aria-label',reveal?'Ocultar contraseña':'Mostrar contraseña');});
 const root=document.getElementById('portalAdmin') || document.getElementById('controlDetalles');
 if(root){
  const card=document.createElement('section');card.hidden=true;card.id='lmDirectorioGestion';
  const title=document.createElement('h3');title.textContent='Listado general de ligas';
  const note=document.createElement('p');note.textContent='Primero habilitá la publicación completa del campeonato. Después podés agregarlo al directorio público. Al pausar, vencer u ocultar el portal, el directorio deja de mostrar su ficha.';
  const add=document.createElement('button');add.type='button';add.textContent='Mostrar en el listado público';
  const del=document.createElement('button');del.type='button';del.textContent='Quitar del listado público';
  card.append(title,note,add,del);root.append(card);
  async function changeDirectory(visible){
   const uid=auth.currentUser?.uid,l=liga,t=torneo;
   if(!owner()||!uid||!l||!t)throw Error('Solo el propietario puede administrar el listado público.');
   const key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(l+'|'+t)))).map(x=>x.toString(16).padStart(2,'0')).join('');
   const a=doc(db,'lmDirectorioIndices',key),b=doc(db,'lmDirectorioFichas',key);
   await runTransaction(db,async tx=>{
    if(!owner()||uid!==auth.currentUser?.uid||l!==liga||t!==torneo)throw Error('Cambió la sesión o el campeonato.');
    if(!visible){tx.delete(a);tx.delete(b);return;}
    const [ls,ts,ms,ps]=await Promise.all([tx.get(refL(l)),tx.get(refT(l,t)),tx.get(doc(db,'sparkCandidatas',l,'torneos',t,'vista','marcadores')),tx.get(doc(db,'sparkCandidatas',l,'torneos',t,'vista','publicacion'))]);
    if(!ls.exists()||!ts.exists()||!ms.exists()||!ps.exists()||!ms.data().visible||!ps.data().visible||!ls.data().activo||ls.data().vence.toMillis()<=Date.now()||+t>ls.data().cupo||ts.data().pausado)throw Error('Habilitá primero la publicación completa de un campeonato activo.');
    tx.set(b,{liga:l,torneo:t,nombreLiga:ls.data().nombre,nombreTorneo:ts.data().nombre});tx.set(a,{version:1});
   });
   if(uid!==auth.currentUser?.uid)return;
   note.textContent=visible?'Campeonato incorporado al listado público.':'Campeonato retirado del listado público.';
  }
  add.addEventListener('click',()=>void run(()=>changeDirectory(true)));del.addEventListener('click',()=>void run(()=>changeDirectory(false)));
  onAuthStateChanged(auth,()=>{card.hidden=!owner();});
 }
}


// LM_EQUIPOS_V22: same UI for organizer and isolated demo; existing rules remain authoritative.
const lm22Nuevo=$('lm22Nuevo'),lm22Existente=$('lm22Existente'),lm22Seleccion=$('lm22EquipoOrigen');
let lm22Origenes=[],lm22ListaReserva=[];
const lm22Contexto=()=>{const l=liga,t=torneo,u=auth.currentUser?.uid;return {l,t,u,sigue:()=>{if(!l||!t||!u||l!==liga||t!==torneo||u!==auth.currentUser?.uid)throw Error('Cambió la sesión o el campeonato.');}};};
const lm22Reservas=async(l,t)=>true ? list(collection(db,'sparkCandidatas',l,'torneos',t,'inscripcionesEquipo'),24):[];
function lm22Limpiar(){lm22Nuevo.open=false;lm22Existente.open=false;lm22Origenes=[];lm22ListaReserva=[];lm22Seleccion.replaceChildren(new Option('Seleccioná un equipo',''));$('crearEquipo').reset();$('lm22Reutilizar').reset();$('lm22GestionEquipo').hidden=true;$('lm22GestionAcciones').replaceChildren();$('lm22Estado').textContent='';}
async function lm22ActualizarEquipos(){
 lm22Limpiar();const {l,t,sigue}=lm22Contexto();let p=lugaresEquipos(champ.calendario,equipos);let permitido=false,razon='';
 try{validarCreacionEquipo({plan:client,campeonato:champ,torneo:t,uid:auth.currentUser?.uid,esOwner:owner()});lm22ListaReserva=await lm22Reservas(l,t);sigue();p=lugaresEquipos(champ.calendario,equipos,lm22ListaReserva);permitido=!!p.primero;if(!permitido)razon='No hay lugares disponibles.';}catch(e){razon=e.message||'No se pudieron comprobar los lugares.';}
 sigue();$('lm22Estado').textContent=`${p.inscritos} de ${p.max} equipos inscritos · ${p.reservados} lugares reservados · ${p.libres.length} libres`+(razon?' · '+razon:'');
 lm22Nuevo.hidden=lm22Existente.hidden=true;$('crearEquipo').querySelector('button').disabled=true;$('lm22Reutilizar').querySelector('button').disabled=true;$('lm25Invitar').hidden=$('lm25Existente').hidden=!permitido;
 if(!true){wipe('equipos');for(const e of equipos){const c=node('article');c.className='lm22-card';c.dataset.equipo=e.id;c.append(node('h4',e.nombre),boton('Administrar equipo',()=>lm22Administrar(e.id)));$('equipos').append(c);}}
 else for(const c of $('equipos').children){const b=c.querySelector('.ux-team-actions button');if(b)b.textContent='Administrar equipo';}
}
async function lm22CrearNombre(){throw Error('Los equipos nuevos se crean al aprobar una inscripción por enlace.');}
async function lm22Administrar(id){
 const {sigue}=lm22Contexto();sigue();const e=equipos.find(x=>x.id===id);if(!e)throw Error('Equipo no disponible.');
 $('verJugadores').elements.equipo.value=id;$('jugador').elements.equipo.value=String(+id);
 await verJ(id);sigue();$('lm22GestionEquipo').hidden=false;$('lm22GestionNombre').textContent=e.nombre;
 const acciones=$('lm22GestionAcciones');acciones.replaceChildren(boton('Ver plantilla aprobada',()=>lm22Ir('seccionPlantilla')),boton('Gestión de jugadores y transferencias',async()=>{const l=liga;await abrir(l);lmNavShow('liga','padron',true);if(!$('padronLista').children.length)await verPadron();}));
 if($('crearInvEquipo'))acciones.append(boton('Enlace de inscripción',()=>{$('crearInvEquipo').elements.equipo.value=id;lm22Ir('inscripcionEquipoPanel');}));
 $('lm22GestionEquipo').scrollIntoView({block:'nearest'});
}
function lm22Ir(id){lmNavReveal(id);const el=$(id);if(el){for(let x=el;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;el.scrollIntoView({block:'start'});}}
async function lm22CargarOrigen(){
 const {l,t,sigue}=lm22Contexto();const ts=await list(colT(l),50);sigue();const otros=ts.filter(x=>x.id!==t);const todos=[];
 for(const x of otros){const eq=await list(colE(l,x.id),24);sigue();for(const e of eq)if(!equipos.some(y=>claveNombreV22(y.nombre)===claveNombreV22(e.nombre)))todos.push({t:x.id,e:e.id,n:e.nombre,c:x.nombre});}
 lm22Origenes=todos;lm22Seleccion.replaceChildren(new Option('Seleccioná un equipo',''),...todos.map((x,i)=>new Option(x.n+' · '+x.c,String(i))));$('lm22OrigenEstado').textContent=todos.length?'Elegí un equipo. Se reutiliza su nombre; los jugadores se gestionan desde el padrón.':'No hay otros equipos disponibles para incorporar.';
}
$('lm22CargarOrigen').addEventListener('click',()=>void run(lm22CargarOrigen));
form('lm22Reutilizar',async f=>{const i=f.origen;if(!/^\d+$/.test(i||'')||!lm22Origenes[+i])throw Error('Seleccioná un equipo.');const x=lm22Origenes[+i],{l,sigue}=lm22Contexto(),e=await data(doc(colE(l,x.t),x.e));sigue();if(e.nombre!==x.n)throw Error('El equipo de origen cambió. Volvé a consultar.');await lm22CrearNombre(e.nombre);});
$('lm22Cancelar').addEventListener('click',()=>{lm22Nuevo.open=false;$('crearEquipo').reset();});

// LM_INSCRIPCIONES_V25
function lm25Cupos(rows){const p=lugaresEquipos(champ.calendario,equipos,rows);let permitido=false;try{validarCreacionEquipo({plan:client,campeonato:champ,torneo,uid:auth.currentUser?.uid,esOwner:owner()});permitido=!!p.primero;}catch{}$('lm25Invitar').hidden=$('lm25Existente').hidden=!permitido;$('lm22Estado').textContent=p.inscritos+' de '+p.max+' equipos inscritos · '+p.reservados+' lugares reservados · '+p.libres.length+' libres'+(!permitido?' · No se admiten equipos nuevos en este momento.':'');}
async function lm25Abrir(tipo){if(torneo==='2'){location.assign('equipos-v66.html');return;}throw Error('El campeonato de ejemplo es de consulta.');/* LM66 */const {l,t,sigue}=lm22Contexto();sigue();lm22Ir('inscripcionEquipoPanel');if(tipo==='revisar'||tipo==='enlaces'){await verInvEquipos(tipo==='revisar'?'pendientes':'enlaces');sigue();return;}if(tipo==='requisitos'){await consultarRequisitos();sigue();$('requisitosEquipo').closest('details').open=true;return;}validarCreacionEquipo({plan:client,campeonato:champ,torneo:t,uid:auth.currentUser?.uid,esOwner:owner()});const [eq,res]=await Promise.all([list(colE(l,t),24),lm22Reservas(l,t)]);sigue();if(!primerCupoLibre(maxEquipos(champ.calendario),eq,res))throw Error('No hay cupos disponibles.');const f=$('crearInvEquipo'),sel=f.elements.equipo;sel.replaceChildren(new Option('Nuevo equipo (reservar cupo)','nuevo'),...eq.map(x=>new Option(x.nombre,x.id)));sel.value='nuevo';await consultarRequisitos();sigue();if(!requisitosConsultados.revision||!requisitosConsultados.digital){$('requisitosEquipo').closest('details').open=true;$('estadoRequisitos').textContent='Guardá los requisitos y la aceptación digital antes de generar el primer enlace.';}if(tipo==='existente')$('estadoRequisitos').textContent+=' · Enviá este enlace al delegado anterior para que vuelva a inscribir su equipo; no se copian fichas ni autorizaciones.';(requisitosConsultados.revision&&requisitosConsultados.digital?f:$('requisitosEquipo')).scrollIntoView({block:'center'});}
click('lm25Invitar',()=>lm25Abrir('nuevo'));click('lm25Revisar',()=>lm25Abrir('revisar'));click('lm31Enlaces',()=>lm25Abrir('enlaces'));click('lm25Existente',()=>lm25Abrir('existente'));click('lm25Requisitos',()=>lm25Abrir('requisitos'));

// LM_JUGADORES_V26
// LM_JUGADORES_V28
function lm28Reset(){$('lm43FichaStats')?.remove();lm28Generacion++;lm28Datos=null;plantelExportado=null;$('jugadores').replaceChildren();$('exportarPlantel').disabled=true;for(const id of ['lm28Inscritos','lm28Pendientes','lm28Suspendidos'])$(id).textContent='—';$('lm26Estado').textContent='';$('uxJugadorEstado').textContent='';$('uxBuscarJugador').value='';$('lm28EstadoFiltro').value='';$('lm28Ficha').open=false;$('lm28FichaAcciones').replaceChildren();limpiarIdentidad();}
function lm26Equipos(){lm28Reset();const f=$('verJugadores'),s=f.elements.equipo;s.replaceChildren(new Option('Todos los equipos',''),...equipos.map(e=>new Option(e.nombre,e.id)));$('lm26Estado').textContent=equipos.length?'Abrí Jugadores para consultar el listado.':'Todavía no hay equipos aprobados. Las altas se aprueban desde Equipos.';}
async function lm28Cargar(){
 const {l,t,u,sigue}=lm22Contexto(),gen=++lm28Generacion,actual=()=>{sigue();if(gen!==lm28Generacion)throw Error('La consulta fue reemplazada.');};
 lm28Datos=null;$('jugadores').replaceChildren();$('exportarPlantel').disabled=true;limpiarIdentidad();$('lm28Ficha').open=false;for(const id of ['lm28Inscritos','lm28Pendientes','lm28Suspendidos'])$(id).textContent='—';$('lm26Estado').textContent='Consultando jugadores…';
 try{actual();const eq=await list(colE(l,t),24);actual();const sel=$('verJugadores').elements.equipo,prev=sel.value;sel.replaceChildren(new Option('Todos los equipos',''),...eq.map(e=>new Option(e.nombre,e.id)));sel.value=eq.some(e=>e.id===prev)?prev:'';
 const regs=[];let cursor=null;for(let i=0;i<16;i++){const q=await getDocsFromServer(query(collection(db,'sparkCandidatas',l,'padron'),lmSelectorWhere('torneo','==',t),orderBy(documentId()),...(cursor?[startAfter(cursor)]:[]),limit(50)));actual();regs.push(...q.docs.map(d=>({id:d.id,...d.data()})));if(q.size<50)break;if(i===15)throw Error('Listado supera el límite de consulta; revisá el padrón.');cursor=q.docs.at(-1).id;}
 const plantillas=new Map();for(let i=0;i<eq.length;i+=4){const lote=eq.slice(i,i+4);const ps=await Promise.all(lote.map(e=>list(colJ(l,t,e.id),30)));actual();lote.forEach((e,j)=>plantillas.set(e.id,ps[j]));}
 const {filas,omitidas}=lm28Armar(t,eq,regs,plantillas);actual();lm28Datos={l,t,u,filas};const r=lm28Resumen(filas);$('lm28Inscritos').textContent=String(r.inscritos);$('lm28Suspendidos').textContent=String(r.suspendidos);$('lm26Estado').textContent=filas.length?'Listado consultado. Los estados corresponden a suspensiones generales, no a la habilitación para un partido.':'Todavía no hay jugadores aprobados.';if(omitidas)$('lm26Estado').textContent+=' · '+omitidas+' fichas históricas, retiradas o sin vínculo vigente no incluidas.';lm28Render();
 try{const ins=await list(collection(db,'sparkCandidatas',l,'torneos',t,'inscripcionesEquipo'),24);actual();let pendientes=0;for(let i=0;i<ins.length;i+=4){const ps=await Promise.all(ins.slice(i,i+4).map(x=>getDocsFromServer(query(collection(refInvEquipo(l,t,x.id),'jugadores'),lmSelectorWhere('estado','==','pendiente'),limit(30)))));actual();pendientes+=ps.reduce((n,p)=>n+p.size,0);} $('lm28Pendientes').textContent=String(pendientes);}catch{actual();$('lm28Pendientes').textContent='—';$('lm26Estado').textContent+=' No se pudo consultar el total de solicitudes pendientes.';}
 }catch(e){if(gen===lm28Generacion&&l===liga&&t===torneo&&u===auth.currentUser?.uid){lm28Datos=null;$('jugadores').replaceChildren();$('exportarPlantel').disabled=true;$('lm26Estado').textContent='No se pudo completar la consulta. Usá Actualizar listado.';}throw e;}
}
function lm28Filas(){const x=lm28Datos;if(!x||x.l!==liga||x.t!==torneo||x.u!==auth.currentUser?.uid)return [];return lm28Filtrar(x.filas,{equipo:$('verJugadores').elements.equipo.value,busqueda:$('uxBuscarJugador').value,estado:$('lm28EstadoFiltro').value});}
function lm28Render(){const out=$('jugadores');out.replaceChildren();const rows=lm28Filas(),x=lm28Datos;if(!x||x.l!==liga||x.t!==torneo||x.u!==auth.currentUser?.uid){$('exportarPlantel').disabled=true;return;}for(const p of rows){const card=node('article');card.className='lm28-fila';const info=node('div'),estado=node('p',p.estado==='suspendido'?'Suspendido en la liga':'Sin suspensión general');estado.className=p.estado==='suspendido'?'lm28-susp':'lm28-vigente';info.append(node('h4',lm28Nombre(p)),node('p',p.team),estado);const actions=node('div');actions.append(boton('Ver ficha',()=>lm28Ficha(p,x)));card.append(info,actions);out.append(card);}if(!rows.length)out.append(node('p','No hay jugadores que coincidan con la consulta.'));$('uxJugadorEstado').textContent=rows.length+' de '+x.filas.length+' jugadores';$('exportarPlantel').disabled=!rows.length;}
function lm28Contexto(x){if(!x||x!==lm28Datos||x.l!==liga||x.t!==torneo||x.u!==auth.currentUser?.uid)throw Error('Consultá nuevamente el listado.');}
async function lm28Comprobar(p,x){lm28Contexto(x);const loc={torneo:x.t,equipo:p.equipo,jugador:p.jugador};const v=await data(refVinculo(x.l,loc)),reg=await data(refPadron(x.l,p.codigo));lm28Contexto(x);if(v.codigo!==p.codigo||!cierre.coincide(reg,loc)||reg.retirado)throw Error('La ficha cambió. Actualizá el listado.');return {loc,reg};}
async function lm28Ficha(p,x){await lm28Comprobar(p,x);$('lm28FichaTitulo').textContent=lm28Nombre(p)+' · '+p.team;const f=$('identidad');f.elements.equipo.value=String(+p.equipo);f.elements.jugador.value=String(+p.jugador);$('estadoIdentidad').textContent='Código privado disponible en el carnet y padrón.';lm28Contexto(x);$('lm43FichaStats')?.remove();const a=$('lm28FichaAcciones');a.replaceChildren(boton('Autorizaciones',async()=>{await lm28Comprobar(p,x);limpiarIdentidad();$('lm28Ficha').open=false;await uxAbrirAutorizacion(p.codigo);}),boton('Disciplina y sanciones',async()=>{await lm28Comprobar(p,x);const js=await list(colJ(x.l,x.t,p.equipo),30);lm28Contexto(x);$('tribunalEquipo').value=p.equipo;$('tribunalJugadores').replaceChildren(...js.map(j=>new Option(lm28Nombre({nombre:j.alias,dorsal:j.dorsal}),j.id)));$('tribunalJugadores').value=p.jugador;limpiarIdentidad();$('lm28Ficha').open=false;uxIr('tribunalPanel');await tribunalConsultar();}));if(p.estado==='vigente')a.append(boton('Carnet de ensayo',async()=>{const {reg,loc}=await lm28Comprobar(p,x);if(estadoPlantel(reg,loc)!=='sin suspensión global')throw Error('Ficha no vigente o suspendida.');const ficha=await data(refJugador(x.l,loc));lm28Contexto(x);descargar('carnet-ensayo-'+p.jugador+'.svg',carnetSVG({liga:client.nombre,equipo:p.team,alias:ficha.alias,dorsal:ficha.dorsal,codigo:p.codigo,estado:'sin suspensión global'}),'image/svg+xml');}));const info=node('section');info.append(node('p','Consultá el historial acumulado del jugador en este campeonato.'));a.after(info);info.id='lm43FichaStats';a.append(boton('Estadísticas e historial',()=>lm43FichaEstadisticas(p,x,info)));$('lm28Ficha').open=true;uxIr('lm28Ficha');}
async function verJ(e){const sel=$('verJugadores').elements.equipo;sel.value=e;if(!lm28Datos)await lm28Cargar();sel.value=e;lm28Render();}
form('verJugadores',()=>lm28Cargar());
$('verJugadores').elements.equipo.addEventListener('change',()=>{if(!lm28Datos)void run(lm28Cargar);else lm28Render();});
$('lm28EstadoFiltro').addEventListener('change',lm28Render);
$('lm28CerrarFicha').addEventListener('click',()=>{limpiarIdentidad();$('lm28Ficha').open=false;});
click('lm26Revisar',()=>lm25Abrir('revisar'));


// LM_DELEGADOS_V27
click('lm27Delegados',()=>{const {l,t,sigue}=lm22Contexto();sigue();location.href='gestionar-delegados.html?'+new URLSearchParams({liga:l,torneo:t});});

// LM_TRANSFERENCIAS_V29
const lm29Manual=$('trasladarPadron');const lm29Detalle=lm29Manual.closest('details');if(lm29Detalle&&lm29Detalle.querySelectorAll('form').length===1)lm29Detalle.classList.add('lm29-oculto');else lm29Manual.classList.add('lm29-oculto');
async function lm29Cargar(){const {l,t,sigue}=lm22Contexto();await lm29Montar({db,x:{liga:l,torneo:t},root:$('lm29Lista'),sigue,msg});}
click('lm29Cargar',lm29Cargar);

// LM_GOLES_V30
function lm30RenderPartidos(){const f=$('lm30Fecha'),s=$('lm30Partido'),prev=f.value,ant=s.value,ps=lm30Partidos(partidos),fechas=[...new Set(ps.map(p=>p.fecha))];f.replaceChildren(new Option('Todas las fechas',''),...fechas.map(n=>new Option('Fecha '+n,String(n))));if(fechas.some(n=>String(n)===prev))f.value=prev;else if(fechas.length)f.value=String(fechas.at(-1));lm30Opciones(ant);}
function lm30Opciones(prev=''){const s=$('lm30Partido'),ps=lm30Partidos(partidos,$('lm30Fecha').value);s.replaceChildren(new Option('Seleccioná un partido',''),...ps.map(p=>new Option('Fecha '+p.fecha+' · '+nombreJornada(p.local)+' '+p.gl+' – '+p.gv+' '+nombreJornada(p.visitante),p.id)));if(ps.some(p=>p.id===prev))s.value=prev;else if(ps.length===1)s.value=ps[0].id;$('lm30Abrir').disabled=!s.value;$('lm30Estado').textContent=ps.length?'Elegí un partido finalizado y cargá los goles y tarjetas por jugador.':'No hay partidos finalizados en esta selección. Guardá el resultado desde Fixture y resultados.';}
function lm30Ubicacion(){return $('controlPartido').parentElement===$('lm30Editor')?'goles':'fixture';}
function lm30Colocar(ubicacion){const el=$('controlPartido');if(ubicacion==='goles')$('lm30Editor').append(el);else $('lm30Home').after(el);el.classList.toggle('lm30-solo-eventos',ubicacion==='goles');}
function lm30Reset(){lm30Colocar('fixture');$('lm30Equipo').replaceChildren(new Option('Ambos equipos',''));$('lm30Buscar').value='';$('lm30Jugadores').replaceChildren();$('lm30JugadorActivo').textContent='Elegí un jugador.';}
function lm30Preparar(){const x=controlCtx();$('lm30Equipo').replaceChildren(new Option('Ambos equipos',''),...([x.p.local,x.p.visitante].map(e=>new Option(nombreJornada(e),e))));$('lm30Buscar').value='';lm30Pintar();}
function lm30Pintar(){const root=$('lm30Jugadores');root.replaceChildren();if(!editor)return;const x=controlCtx(),ev=new Map(x.ev.map(e=>[e.id,e])),sel=$('controlJugador').value;for(const j of lm30Filtrar(x.fichas,$('lm30Equipo').value,$('lm30Buscar').value)){const e=ev.get(j.clave),b=boton('',()=>{controlCtx();$('controlJugador').value=j.clave;controlSeleccion();$('controlEvento').scrollIntoView({block:'nearest'});});b.className='lm30-jugador';b.setAttribute('aria-pressed',String(sel===j.clave));b.append(node('strong',lm30Nombre(j)),node('small',nombreJornada(j.equipo)),node('span','⚽ '+(e?.goles??0)+'   🟨 '+(e?.amarillas??0)+'   🟥 '+Number(e?.roja??false)));b.disabled=!x.p.jugado;root.append(b);}if(!root.children.length)root.append(node('p','No se encontraron jugadores.'));const j=x.fichas.find(j=>j.clave===sel);$('lm30JugadorActivo').textContent=j?lm30Nombre(j)+' · '+nombreJornada(j.equipo):'Elegí un jugador.';}
$('lm30Fecha').addEventListener('change',()=>{if(lm30Ubicacion()==='goles')controlReset();lm30Opciones();});$('lm30Partido').addEventListener('change',()=>{if(lm30Ubicacion()==='goles')controlReset();$('lm30Abrir').disabled=!$('lm30Partido').value;});
click('lm30Abrir',async()=>{const id=$('lm30Partido').value;if(!lm30Partidos(partidos).some(p=>p.id===id))throw Error('Elegí un partido finalizado.');await controlAbrir(id,true,'goles');});
$('lm30Equipo').addEventListener('change',lm30Pintar);$('lm30Buscar').addEventListener('input',lm30Pintar);


// LM_IDENTIDAD_VISUAL_V34
const lm34Demo = true;
function lm34Contexto(){const sigue=contextoJornada(),r=rutasIdentidad(liga,torneo);return {sigue,r,puedeAprobar:owner()||lm34Demo};}
function lm34Refs(c,scope){return {pendiente:doc(db,...c.r[scope],'pendiente'),publicada:doc(db,...c.r[scope],'publicada')};}
function lm34Reset(){for(const scope of ['liga','torneo']){const p='lm34-'+scope;$(`${p}-form`).reset();mostrarImagen($(`${p}-prev`),'');mostrarImagen($(`${p}-publica`),'');$(`${p}-estado`).textContent='Consultá las imágenes guardadas.';$(`${p}-aprobar`).hidden=true;}}
async function lm34Consultar(c,scope){const r=lm34Refs(c,scope),[a,b]=await Promise.all([getDocFromServer(r.pendiente),getDocFromServer(r.publicada)]);c.sigue();const p='lm34-'+scope,s=a.exists()?a.data():null,v=b.exists()?b.data():null;mostrarImagen($(`${p}-prev`),s?.imagen);mostrarImagen($(`${p}-publica`),v?.imagen);$(`${p}-estado`).textContent=s?(v?.revisionSolicitud===s.revision&&v.imagen===s.imagen?'Imagen aprobada.':'Nueva imagen pendiente de aprobación.'):(v?'Imagen publicada.':'Sin imagen propia.');$(`${p}-aprobar`).hidden=!c.puedeAprobar||!s||(v?.revisionSolicitud===s.revision&&v.imagen===s.imagen);}
click('lm34Consultar',async()=>{const c=lm34Contexto();await Promise.all(['liga','torneo'].map(s=>lm34Consultar(c,s)));});
for(const scope of ['liga','torneo']){const p='lm34-'+scope;
 form(`${p}-form`,async f=>{const c=lm34Contexto(),r=lm34Refs(c,scope);const imagen=await comprimirIdentidad(f.archivo);c.sigue();await runTransaction(db,async tx=>{const a=await tx.get(r.pendiente);c.sigue();tx.set(r.pendiente,prepararSolicitud(imagen,f.referencia,f.confirmado==='si',a.exists()?a.data().revision+1:1));});c.sigue();$(`${p}-form`).reset();await lm34Consultar(c,scope);});
 click(`${p}-aprobar`,async()=>{const c=lm34Contexto(),r=lm34Refs(c,scope);if(!c.puedeAprobar)throw Error('Solo el propietario puede aprobar imágenes.');if(!lm53Confirmar('¿Confirmás que revisaste la imagen ficticia, sin personas reales y con derechos de uso?'))return;await runTransaction(db,async tx=>{const [a,b]=await Promise.all([tx.get(r.pendiente),tx.get(r.publicada)]);c.sigue();if(!a.exists())throw Error('No hay solicitud.');tx.set(r.publicada,prepararPublicacion(a.data(),b.exists()?b.data().revision+1:1));});await lm34Consultar(c,scope);});
 click(`${p}-retirar`,async()=>{const c=lm34Contexto(),r=lm34Refs(c,scope);if(!lm53Confirmar('¿Retirar la imagen pública y la solicitud de '+scope+'?'))return;await runTransaction(db,async tx=>{const [a,b]=await Promise.all([tx.get(r.pendiente),tx.get(r.publicada)]);c.sigue();if(a.exists())tx.delete(r.pendiente);if(b.exists())tx.delete(r.publicada);});await lm34Consultar(c,scope);});
}

// LM_ESTADISTICAS_V43: solo lecturas privadas; se conservan eventos por partido y ficha histórica.
async function lm43LeerEstadisticas(){
 const {l,t,sigue}=lm22Contexto();const ps=await list(colP(l,t),552),ev={};sigue();
 const played=ps.filter(p=>p.jugado);for(let i=0;i<played.length;i+=6){await Promise.all(played.slice(i,i+6).map(async p=>{ev[p.id]=await list(collection(db,'sparkCandidatas',l,'torneos',t,'partidos',p.id,'estadisticas'),60);}));sigue();}
 const z=extra.goleadores(ps,ev),eq=await list(colE(l,t),24),historicas=new Map(),actuales=[],regs=new Map();sigue();
 const filas=z.filas.filter(r=>r.goles||r.amarillas||r.rojas);
 for(let i=0;i<filas.length;i+=8){await Promise.all(filas.slice(i,i+8).map(async r=>{const [equipo,jugador]=r.id.split('-'),loc={torneo:t,equipo,jugador};const [j,v]=await Promise.all([getDocFromServer(refJugador(l,loc)),getDocFromServer(refVinculo(l,loc))]);const h={...j.data(),equipo,id:jugador,codigo:v.data()?.codigo||null};historicas.set(r.id,h);}));sigue();}
 const codigos=[...new Set([...historicas.values()].map(h=>h.codigo).filter(Boolean))];
 for(let i=0;i<codigos.length;i+=8){await Promise.all(codigos.slice(i,i+8).map(async codigo=>{const reg=(await getDocFromServer(refPadron(l,codigo))).data();regs.set(codigo,reg);if(!reg||reg.retirado||reg.torneo!==t)return;const loc={torneo:t,equipo:reg.equipo,jugador:reg.jugador};const [j,v]=await Promise.all([getDocFromServer(refJugador(l,loc)),getDocFromServer(refVinculo(l,loc))]);if(j.exists()&&v.data()?.codigo===codigo)actuales.push({...j.data(),id:loc.jugador,equipo:loc.equipo,codigo,reg});}));sigue();}
 return {rows:lm43Agrupar(filas,historicas,actuales,eq,t),incompletos:z.incompletos,eq,l,t,sigue};
}
function lm43Nombre(r){return r.nombre+(Number.isInteger(r.dorsal)?' ('+r.dorsal+')':'')+(r.vigente?'':' · histórico');}
async function lm43Resumen(){const {l,t,sigue}=lm22Contexto(),root=$('estadisticas');root.replaceChildren(node('p','Consultando estadísticas por jugador…'));try{const z=estadisticasDemo(readAll(),'sparkCandidatas/'+l,t);sigue();const tabs=node('div');tabs.className='lm66-fases';const out=node('div');let modo='total';function render(){sigue();for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.modo===modo));out.replaceChildren(node('p',etiquetasFases[modo]+' · Partidos sin conciliar excluidos: '+z.incompletos[modo]+'. Los goles históricos conservan su equipo de origen.'));const rows=z.estadisticas[modo];if(!rows.length){out.append(node('p','Todavía no hay estadísticas conciliadas.'));return;}const table=node('table'),head=node('thead'),tr=node('tr');for(const h of ['Jugador','Equipo','⚽ Goles','🟨 Amarillas','🟥 Rojas'])tr.append(node('th',h));head.append(tr);table.append(head);const body=node('tbody');for(const r of rows){const tr=node('tr');for(const v of [lm43Nombre(r),r.equipo,r.goles,r.amarillas,r.rojas])tr.append(node('td',v));body.append(tr);}table.append(body);out.append(table);}for(const k of z.modos){const b=boton(etiquetasFases[k],()=>{modo=k;render();});b.dataset.modo=k;tabs.append(b);}root.replaceChildren(tabs,out);render();}catch(e){sigue();root.replaceChildren(node('p','No se pudo completar la consulta. No se muestran totales parciales.'));throw e;}}
async function lm43FichaEstadisticas(p,x,out){await lm28Comprobar(p,x);const z=await lm43LeerEstadisticas();await lm28Comprobar(p,x);if(!out.isConnected)return;const r=z.rows.find(r=>r.codigo===p.codigo);out.replaceChildren(node('h3','Estadísticas de fase de liga'),node('p',p.team+' · dorsal '+p.dorsal),node('p','Goles: '+(r?.goles??0)+' · Amarillas: '+(r?.amarillas??0)+' · Rojas: '+(r?.rojas??0)),node('p','Partidos excluidos por goles sin conciliar: '+z.incompletos+'. Las sanciones se consultan en Disciplina y sanciones.'));if(r?.historial.length){out.append(node('h4','Estadísticas por ficha histórica'));for(const h of r.historial)out.append(node('p',h.equipo+' · dorsal '+(h.dorsal??'—')+' · '+h.goles+' goles · '+h.amarillas+' amarillas · '+h.rojas+' rojas'));}
 const pases=[];try{for(const e of z.eq){const q=await getDocsFromServer(query(collection(db,'sparkCandidatas',z.l,'torneos',z.t,'delegadosEquipo',e.id,'traspasosV29'),lmSelectorWhere('codigo','==',p.codigo),limit(100)));lm28Contexto(x);for(const d of q.docs){const a=d.data();if(a.estado==='aprobada')pases.push({origen:e.nombre,...a});}}await lm28Comprobar(p,x);if(!out.isConnected)return;out.append(node('h4','Transferencias aprobadas'));pases.sort((a,b)=>a.revisionPadron-b.revisionPadron);for(const a of pases)out.append(node('p',a.origen+' → '+a.destino+' · dorsal '+a.dorsal));if(!pases.length)out.append(node('p','No hay pases registrados por el sistema de solicitudes.'));}catch(e){if(out.isConnected)out.append(node('p','No se pudo completar el historial de transferencias.'));}}

// LM_ACTA_V45
const lm45Borradores=new Map();
function lm45Key(x){return JSON.stringify([auth.currentUser?.uid,liga,torneo,x.p.id,x.p.revision,x.ev.map(e=>[e.id,e.revision]).sort()]);}
function lm45Limpiar(){$('lm45Acta')?.remove();}
function lm45ScoreRapido(id){const d=[...$('jornadaPartidos').children].find(x=>x.dataset.partido===id),i=d?.querySelectorAll('.jornada-score input');return i?.length===2?{gl:i[0].value,gv:i[1].value}:null;}
async function lm45Rapido(){const p=partidosJornada().find(p=>!p.jugado&&Object.values(lm45ScoreRapido(p.id)||{}).some(v=>v!==''));if(!p)throw Error('Elegí Cargar partido completo en el encuentro que quieras registrar.');await controlAbrir(p.id);}
async function lm45Montar(x){
 lm45Limpiar();const root=node('section');root.id='lm45Acta';$('controlMarcador').after(root);root.append(node('p','Consultando fichas vigentes e históricas…'));
 const previo=new Map(x.ev.map(e=>[e.id,e])),key=lm45Key(x),borrador=lm45Borradores.get(key),rapido=lm45ScoreRapido(x.p.id),fichas=[];
 for(const j of x.fichas){x.sigue();if(editor!==x)return;const loc={torneo,equipo:j.equipo,jugador:j.id};const vs=await getDocFromServer(refVinculo(liga,loc));let vigente=false;if(vs.exists()){const rs=await getDocFromServer(refPadron(liga,vs.data().codigo));vigente=rs.exists()&&cierre.coincide(rs.data(),loc)&&!rs.data().retirado;}if(vigente||previo.has(j.clave))fichas.push({...j,historica:!vigente});}
 for(const e of x.ev)if(!fichas.some(j=>j.clave===e.id))fichas.push({id:e.jugador,equipo:e.equipo,clave:e.id,alias:'Ficha histórica '+e.jugador,historica:true});x.sigue();if(editor!==x)return;root.replaceChildren();
 const el=(tag,text,cl)=>{const d=node(tag,text);if(cl)d.className=cl;return d;};const input=(v,max,aria)=>{const i=node('input');i.type='number';i.min=0;i.max=max;i.step=1;i.value=v;i.setAttribute('aria-label',aria);return i;};
 const title=el('h4','Acta del partido · resultado y estadísticas');const note=el('p','Completá el marcador, asigná todos los goles y revisá las tarjetas de ambos equipos. Las correcciones conservan el historial.');const score=el('div',undefined,'lm45-score');const a=input(borrador?.gl??(x.p.jugado?x.p.gl:rapido?.gl??''),99,'Goles local'),b=input(borrador?.gv??(x.p.jugado?x.p.gv:rapido?.gv??''),99,'Goles visitante');score.append(el('strong',nombreJornada(x.p.local)),a,el('span','–'),b,el('strong',nombreJornada(x.p.visitante)));root.append(title,note,score);
 const rows=[],counts=new Map(),teams=el('div',undefined,'lm45-teams');root.append(teams);
 for(const equipo of [x.p.local,x.p.visitante]){const card=el('section',undefined,'lm45-team'),sum=el('p','','lm45-count');counts.set(equipo,sum);card.append(el('h4',nombreJornada(equipo)),sum);const table=el('div',undefined,'lm45-table');const header=el('div',undefined,'lm45-row lm45-head');for(const h of ['Jugador','⚽ Goles','🟨 Amar.','🟥 Roja'])header.append(el('span',h));table.append(header);for(const j of fichas.filter(j=>j.equipo===equipo).sort((a,b)=>Number(a.dorsal??100)-Number(b.dorsal??100))){const old=previo.get(j.clave),d=borrador?.rows?.find(r=>r.equipo===equipo&&r.jugador===j.id),r=el('div',undefined,'lm45-row'),name=el('div');name.append(el('strong',(j.dorsal===undefined?'':j.dorsal+' · ')+j.alias));if(j.historica)name.append(el('small','Ficha histórica'));const g=input(d?.goles??old?.goles??0,99,'Goles de '+j.alias),y=input(d?.amarillas??old?.amarillas??0,2,'Amarillas de '+j.alias),red=node('input');red.type='checkbox';red.checked=d?.roja??old?.roja??false;red.setAttribute('aria-label','Roja de '+j.alias);r.append(name,g,y,red);table.append(r);rows.push({equipo,jugador:j.id,g,y,red});}if(!fichas.some(j=>j.equipo===equipo))card.append(el('p','No hay jugadores consultables.'));card.append(table);teams.append(card);}
 const check=node('input');check.type='checkbox';check.checked=borrador?.reviewed??false;const label=el('label',undefined,'lm45-review');label.append(check,document.createTextNode(' Confirmo que revisé las tarjetas de ambos equipos, incluso si no hubo ninguna.'));const estado=el('p','','lm45-status');estado.setAttribute('role','status');const actions=el('div',undefined,'lm45-actions');const save=boton('Guardar partido completo',async()=>{try{const plan=lm45Plan(x,{gl:a.value,gv:b.value},values(),check.checked);const ok=await lm45Guardar(x,plan);if(ok)lm45Borradores.delete(key);}catch(e){estado.textContent='No se guardó el acta: '+(e.message||e.code);throw e;}});const draft=boton('Guardar borrador (esta sesión)',()=>{remember();estado.textContent='Borrador conservado en esta pantalla hasta recargar o cerrar la página. No se publicó el resultado.';});actions.append(save,draft);root.append(label,estado,actions,el('small','Los goles en contra y resultados administrativos requieren una modalidad especial todavía no disponible. No los atribuyas a otro jugador. Revisá el tribunal después de guardar.'));
 function values(){return rows.map(r=>({equipo:r.equipo,jugador:r.jugador,goles:r.g.value,amarillas:r.y.value,roja:r.red.checked}));}
 function remember(){lm45Borradores.set(key,{gl:a.value,gv:b.value,rows:values(),reviewed:check.checked});}
 function render(){const v=values();for(const [e,s] of counts){const n=v.filter(r=>r.equipo===e).reduce((acc,r)=>acc+(Number(r.goles)||0),0),m=e===x.p.local?a.value:b.value;s.textContent=n+' de '+(m===''?'–':m)+' goles asignados';s.classList.toggle('lm45-ok',m!==''&&n===Number(m));}try{lm45Plan(x,{gl:a.value,gv:b.value},v,check.checked);save.disabled=false;estado.textContent='Acta conciliada y lista para guardar.';}catch(e){save.disabled=true;estado.textContent=e.message;}}
 root.addEventListener('input',()=>{remember();render();});root.addEventListener('change',()=>{remember();render();});render();
}
function lm45Plan(x,score,rows,checked){return lm45Validar(x.p,score,rows,checked);}
async function lm45Guardar(x,plan){x.sigue();if(editor!==x)throw Error('Cambió el partido.');const pr=sub('partidos',x.p.id);const actor=auth.currentUser.uid;const delta=lm45Cambios(x.p,x.ev,plan);if(!delta.marcador&&!delta.cambios.length){$('controlEstado').textContent='El acta ya está guardada y conciliada.';return true;}if(!lm53Confirmar('¿Confirmar el acta completa? Se guardará como una sola operación.'))throw Error('Operación cancelada.');
 await runTransaction(db,async tx=>{x.sigue();const snap=await tx.get(pr);if(!snap.exists()||snap.data().revision!==x.p.revision)throw Error('Cambió el partido. Actualizá.');const p={id:x.p.id,...snap.data()},ss=await Promise.all(idsEventos(p).map(k=>tx.get(doc(pr,'estadisticas',k)))),ev=ss.filter(s=>s.exists()).map(s=>({id:s.id,...s.data()}));if(ev.length!==x.ev.length||ev.some(e=>!x.ev.some(o=>o.id===e.id&&o.revision===e.revision)))throw Error('Cambiaron las estadísticas. Actualizá.');const d=lm45Cambios(p,ev,plan);const hist=(tipo,objeto,antes,despues)=>tx.set(doc(collection(pr,'correccionesEnsayo')),{tipo,objeto,antes,despues,actor,fecha:serverTimestamp()});if(d.marcador){const antes=snap.data(),despues={...antes,...plan.score,revision:antes.revision+1};tx.update(pr,despues);hist('resultado','',antes,despues);}for(const c of d.cambios){const ref=doc(pr,'estadisticas',c.id);if(c.antes){const {id,...antes}=c.antes;tx.update(ref,c.despues);hist('evento',c.id,antes,c.despues);}else{tx.set(ref,c.despues);hist('evento',c.id,null,c.despues);}}});
 lm46Invalidar();try{x.sigue();const p={id:x.p.id,...await data(pr)};x.sigue();partidos=partidos.map(q=>q.id===p.id?p:q);const ubicacion=lm30Ubicacion(),otros=[...$('jornadaPartidos').children].filter(d=>d.dataset.partido!==p.id).map(d=>[d.dataset.partido,lm45ScoreRapido(d.dataset.partido)]);renderResultados();for(const [id,v] of otros){const d=[...$('jornadaPartidos').children].find(d=>d.dataset.partido===id),i=d?.querySelectorAll('.jornada-score input');if(v&&i?.length===2&&!i[0].disabled){i[0].value=v.gl;i[1].value=v.gv;}}await controlAbrir(p.id,false,ubicacion);$('controlEstado').textContent='Acta completa guardada. Revisá sanciones y publicación.';}catch(e){if(editor===x){$('controlEstado').textContent='Acta guardada, pero no se pudo actualizar la pantalla. Recargá antes de editar de nuevo.';$('lm45Acta')?.querySelectorAll('button').forEach(b=>b.disabled=true);}else msg('Acta guardada; actualizá la pantalla antes de continuar.');}return true;
}

// LM_TRIBUNAL_V46 — bandeja de lectura y resolución reutilizando las transacciones existentes.
var lm46Datos=null,lm46Vista='pendientes',lm46Rapida=false,lm46Pospuestas=new Set(),lm46Seleccion=new Map();
function lm46Reset(){lm46Datos=null;lm46Pospuestas?.clear();lm46Seleccion?.clear();if($('lm46Lista')){ $('lm46Lista').replaceChildren(node('p','Consultá la bandeja para detectar las infracciones del campeonato.'));$('lm46Estado').textContent='Sin consultar';$('lm46Resultado').textContent='';for(const id of ['lm46Pend','lm46Vig','lm46Reg'])$(id).textContent='—';lm46Tab('pendientes');}}
function lm46Invalidar(){lm46Datos=null;lm46Seleccion?.clear();if($('lm46Estado')){$('lm46Estado').textContent='Datos modificados. Actualizá la bandeja.';lm46Render();}}
function lm46Tab(v){lm46Vista=v;for(const el of $('lm46Tabs').querySelectorAll('button')){const on=el.dataset.v===v;el.classList.toggle('lm46-on',on);el.setAttribute('aria-pressed',String(on));}for(const [id,on] of [['lm46Consulta',!['manual','reglamento'].includes(v)],['lm46Manual',v==='manual'],['lm46Reglamento',v==='reglamento']])$(id).hidden=!on;if(!['manual','reglamento'].includes(v))lm46Render();}
async function lm46Paginas(c,filters,sigue){const a=[];let cursor=null;for(let i=0;i<20;i++){const q=await getDocsFromServer(query(c,...filters,orderBy(documentId()),...(cursor?[startAfter(cursor)]:[]),limit(50)));sigue();a.push(...q.docs.map(d=>({id:d.id,...d.data()})));if(q.size<50)return a;cursor=q.docs.at(-1).id;}throw Error('Consulta superior al límite; no se muestra una bandeja parcial.');}
async function lm46Lotes(a,n,fn,sigue){for(let i=0;i<a.length;i+=n){await Promise.all(a.slice(i,i+n).map(fn));sigue();}}
async function lm46Cargar(){
 const l=liga,t=torneo,u=auth.currentUser?.uid,sigue=contextoJornada();lm46Datos=null;lm46Seleccion.clear();$('lm46Estado').textContent='Consultando actas y resoluciones…';lm46Render();
 try{
 const [ps,eq,regs,disc,r]=await Promise.all([list(colP(l,t),552),list(colE(l,t),24),lm46Paginas(collection(db,'sparkCandidatas',l,'padron'),[lmSelectorWhere('torneo','==',t)],sigue),lm46Paginas(collection(db,'sparkCandidatas',l,'torneos',t,'tribunalLiga'),[],sigue),tribunalRegla()]);sigue();
 const eventos={},plantillas=new Map();await lm46Lotes(ps.filter(p=>p.jugado),5,async p=>{eventos[p.id]=await list(collection(db,'sparkCandidatas',l,'torneos',t,'partidos',p.id,'estadisticas'),60);},sigue);
 const tarjetas=lm46Indexar(ps,eventos);await lm46Lotes(eq,4,async e=>{plantillas.set(e.id,await list(colJ(l,t,e.id),30));},sigue);
 const dmap=new Map(disc.map(d=>[d.id,d])),filas=[],claves=new Set();let omitidas=0;
 const candidatos=regs.filter(p=>!p.retirado&&p.torneo===t);
 await lm46Lotes(candidatos,6,async p=>{const key=lm46Clave(p.equipo,p.jugador);const j=plantillas.get(p.equipo)?.find(j=>j.id===p.jugador);if(!j){omitidas++;return;}if(claves.has(key))throw Error('Dos registros vigentes para una ficha. Revisá el padrón.');claves.add(key);const ev=tarjetas.get(key)||{},actual=dmap.get(p.id)||null;if(!Object.keys(ev).length&&!actual)return;
 const v=await getDocFromServer(refVinculo(l,{torneo:t,equipo:p.equipo,jugador:p.jugador}));if(!v.exists()||v.data().codigo!==p.id){omitidas++;return;}
 const h=actual?await list(collection(db,'sparkCandidatas',l,'torneos',t,'tribunalLiga',p.id,'historial'),201):[];h.sort((a,b)=>a.revision-b.revision);const z=lm46Fila({regla:r,partidos:ps,equipo:p.equipo,eventos:ev,historial:h,actual});filas.push({codigo:p.id,equipo:p.equipo,jugador:p.jugador,nombre:j.alias,dorsal:j.dorsal,team:eq.find(e=>e.id===p.equipo)?.nombre||p.equipo,actual,h,...z});},sigue);
 const historicas=[...tarjetas.keys()].filter(k=>!claves.has(k)).length;const sinConciliar=ps.filter(p=>p.jugado).filter(p=>{const v=totales(p,eventos[p.id]);return v.local!==p.gl||v.visitante!==p.gv;}).map(p=>p.id);
 sigue();filas.sort((a,b)=>a.team.localeCompare(b.team)||a.nombre.localeCompare(b.nombre)||a.codigo.localeCompare(b.codigo));lm46Datos={l,t,u,ps,filas,regla:r,omitidas,historicas,sinConciliar,editable:champ.cerrado&&!champ.pausado};$('lm46Estado').textContent='Consulta actualizada. Fase de liga · '+ps.filter(p=>p.jugado).length+' partidos registrados.'+(historicas||omitidas?' Atención: '+historicas+' fichas históricas con tarjetas y '+omitidas+' fichas sin verificación; revisar por separado.':'')+(sinConciliar.length?' '+sinConciliar.length+' actas sin conciliar; revisar antes de resolver.':'');lm46Render();
 }catch(e){lm46Datos=null;$('lm46Estado').textContent='No se completó la consulta. Volvé a intentar; no se muestran totales parciales.';lm46Render();throw e;}
}
function lm46Propuestas(x){return x.filas.flatMap(f=>f.propuestas.map(p=>({f,p,key:f.codigo+'|'+p.origen}))).sort((a,b)=>a.p.fecha-b.p.fecha||a.f.nombre.localeCompare(b.f.nombre));}
function lm46Card(f){const a=node('article');a.className='lm46-card';const head=node('div');head.className='lm46-head';const inf=node('div');inf.append(node('h4',f.nombre+' · N.º '+f.dorsal),node('p',f.team));head.append(inf);a.append(head);return {a,head};}
function lm46AccionManual(f,p=null){return boton('Ver detalle / resolver manualmente',async()=>{await lm46ConsultarFicha(f,false);if(p&&trib?.editable){const form=$('tribunalAccion');form.elements.motivo.value=p.tipo;trib.origen=p.origen;$('tribunalOrigen').textContent='Propuesta: '+MOTIVOS_TRIB[p.tipo];for(const c of $('tribunalFechas').querySelectorAll('input'))c.checked=p.fechas.includes(+c.value);lm66EstadoJornadas();}});}
async function lm46ConsultarFicha(f,rapida){const sigue=contextoJornada();const x=lm46Datos;if(!x||x.l!==liga||x.t!==torneo||x.u!==auth.currentUser?.uid)throw Error('Actualizá la bandeja.');$('tribunalEquipo').value=f.equipo;const js=await list(colJ(x.l,x.t,f.equipo),30);sigue();$('tribunalJugadores').replaceChildren(...js.map(j=>new Option(j.alias+' · N.º '+j.dorsal,j.id)));$('tribunalJugadores').value=f.jugador;lm46Rapida=rapida;try{await tribunalConsultar();sigue();if(trib.k!==f.codigo)throw Error('Cambió la identidad. Actualizá.');}finally{lm46Rapida=false;}}
function lm46Render(){const root=$('lm46Lista'),x=lm46Datos;root.replaceChildren();for(const id of ['lm46Pend','lm46Vig','lm46Reg'])$(id).textContent='—';$('lm46Lote').hidden=true;if(!x){root.append(node('p','Presioná Consultar bandeja para ver las propuestas y sanciones.'));return;}
 const propuestas=lm46Propuestas(x),pend=propuestas.filter(q=>!lm46Pospuestas.has(q.key));$('lm46Pend').textContent=String(pend.length);$('lm46Vig').textContent=String(x.filas.filter(f=>f.vigentes.length).length);$('lm46Reg').textContent=String(x.filas.filter(f=>f.registradas.length&&!f.vigentes.length&&!f.revisar.length).length);
 const v=lm46Vista;let count=0;
 if(v==='pendientes'||v==='pospuestas'){for(const q of (v==='pendientes'?pend:propuestas.filter(q=>lm46Pospuestas.has(q.key)))){const {f,p,key}=q,{a,head}=lm46Card(f),mot=node('p',MOTIVOS_TRIB[p.tipo]+' · Fecha '+p.fecha);mot.className='lm46-motivo';head.append(node('span','Propuesta'));a.append(mot);const disponibles=lm46Fechas(x.ps,f.equipo,p.fecha,f.actual?.fechas||[]),permitida=x.editable&&p.fechas.length>0&&!x.sinConciliar.includes(p.origen.replace(/-(amarillas|doble|roja)$/,''));
 if(permitida&&v==='pendientes'){const sel=lm46Seleccion.get(key)||{marcada:false,fechas:[...p.fechas]};lm46Seleccion.set(key,sel);const lab=node('label'),c=node('input');c.type='checkbox';c.checked=sel.marcada;c.addEventListener('change',()=>{sel.marcada=c.checked;lm46LoteEstado();});lab.append(c,document.createTextNode(' Seleccionar para aprobar en lote'));a.append(lab);const box=node('div');box.className='lm46-fechas';for(const n of disponibles){const l=node('label'),ck=node('input');ck.type='checkbox';ck.checked=sel.fechas.includes(n);ck.addEventListener('change',()=>{sel.fechas=ck.checked?[...sel.fechas,n]:sel.fechas.filter(i=>i!==n);res.textContent='Fechas seleccionadas: '+(sel.fechas.sort((a,b)=>a-b).join(', ')||'ninguna');});l.append(ck,document.createTextNode(' Fecha '+n));box.append(l);}const res=node('p','Fechas seleccionadas: '+sel.fechas.join(', '));const detalles=node('details');detalles.append(node('summary','Modificar jornadas · propuesta de '+p.requeridas+' fecha(s)'),box);a.append(res,detalles);a.append(boton('Aprobar sanción',()=>lm46Aprobar([q])));}else a.append(node('p',p.fechas.length?'Jornadas sugeridas: '+p.fechas.join(', ')+' · revisar antes de resolver.':'No hay suficientes jornadas pendientes. Requiere revisión manual.'));
 a.append(lm46AccionManual(f,p),boton(v==='pendientes'?'Posponer (esta sesión)':'Volver a pendientes',()=>{if(v==='pendientes'){lm46Pospuestas.add(key);lm46Seleccion.delete(key);}else lm46Pospuestas.delete(key);lm46Render();}));root.append(a);count++;}
 if(v==='pendientes'&&count){$('lm46Lote').hidden=false;lm46LoteEstado();}}
 else if(['vigentes','registradas','alertas','revisar'].includes(v)){for(const f of x.filas){let arr=v==='vigentes'?f.vigentes:v==='registradas'&&!f.vigentes.length&&!f.revisar.length?f.registradas:v==='revisar'?f.revisar:[];if(v==='alertas'?!f.alerta:!arr.length)continue;const {a}=lm46Card(f);if(v==='alertas')a.append(node('p',f.amarillas+' amarillas simples en ficha actual · faltan '+f.restan+' para el próximo umbral'));else a.append(node('p',arr.map(p=>'Fecha '+p.fecha+' · '+p.estado).join(' / ')));a.append(lm46AccionManual(f));root.append(a);count++;}}
 if(!count)root.append(node('p','No hay registros en esta vista según la consulta realizada.'));}
function lm46LoteEstado(){const n=[...lm46Seleccion.values()].filter(s=>s.marcada).length;$('lm46AprobarLote').disabled=n===0;$('lm46AprobarLote').textContent='Aprobar seleccionadas ('+n+')';}
async function lm46Aprobar(qs){const x=lm46Datos,sigue=contextoJornada();if(!x||!qs.length)return;const items=qs.map(q=>({...q,fechas:[...(lm46Seleccion.get(q.key)?.fechas||q.p.fechas)]}));if(new Set(items.map(q=>q.f.codigo)).size!==items.length)throw Error('Seleccioná una propuesta por jugador en cada lote; después actualizá para resolver las restantes.');
 for(const q of items)lm46Verificar(q.fechas,lm46Fechas(x.ps,q.f.equipo,q.p.fecha,q.f.actual?.fechas||[]));if(!lm53Confirmar('¿Confirmar '+items.length+' resolución(es) de ensayo?\n'+items.map(q=>q.f.nombre+' · '+q.f.team+' · fechas '+q.fechas.join(', ')).join('\n')+'\nSe guarda una por vez, no es una operación atómica de todo el lote.'))return;
 let ok=0;const errores=[];for(const q of items){try{sigue();await lm46ConsultarFicha(q.f,true);const fresh=proponer(trib.regla,trib.ps,trib.loc.equipo,trib.ev,trib.h,trib.actual?.fechas||[]).propuestas.find(p=>p.origen===q.p.origen&&p.tipo===q.p.tipo);if(!fresh||trib.regla.revision!==x.regla.revision||!trib.editable)throw Error('Cambió la propuesta o el reglamento.');lm46Verificar(q.fechas,lm46Fechas(trib.ps,trib.loc.equipo,fresh.fecha,trib.actual?.fechas||[]));trib.origen=fresh.origen;for(const c of $('tribunalFechas').querySelectorAll('input'))c.checked=q.fechas.includes(+c.value);lm46Rapida=true;try{if(!await lm46Resolver({accion:'aplicar',motivo:fresh.tipo},false))throw Error('No se confirmó la resolución.');}finally{lm46Rapida=false;}ok++;}catch(e){errores.push(q.f.nombre+': '+(e.message||e.code));}}
 sigue();try{await lm46Cargar();}finally{$('lm46Resultado').textContent=ok+' de '+items.length+' resoluciones confirmadas.'+(errores.length?' No confirmadas: '+errores.join(' / '):'');}if(errores.length)throw Error('Lote parcialmente confirmado; revisá el detalle de la bandeja.');}
for(const b of $('lm46Tabs').querySelectorAll('button'))b.addEventListener('click',()=>lm46Tab(b.dataset.v));
click('lm46Actualizar',lm46Cargar);click('lm46AprobarLote',()=>lm46Aprobar(lm46Propuestas(lm46Datos).filter(q=>lm46Seleccion.get(q.key)?.marcada&&!lm46Pospuestas.has(q.key))));
click('lm46GlobalIr',()=>{uxIr('suspenderPadron');});
lm46Reset();

// LM_REPORTES_V47: solo lectura, exportaciones deportivas explícitas.
const lm47Catalogo=[['posiciones','Tabla de posiciones','Puntos, partidos, goles y diferencia de gol.'],['fixture','Fixture y resultados','Todas las jornadas y marcadores registrados.'],['planteles','Equipos y planteles','Fichas vigentes, nombres deportivos y dorsales.'],['goleadores','Goleadores','Totales conciliados por identidad, incluso después de un pase.'],['disciplina','Tarjetas y sanciones','Tarjetas conciliadas, jornadas asignadas y suspensiones generales.']];
let lm47Encuentros=null;
function lm47Reset() {lm47Encuentros=null;$('lm47Fecha').replaceChildren(new Option('Todas las fechas',''));$('lm47Partido').replaceChildren(new Option('Consultá los partidos',''));$('lm47PlanXlsx').disabled=$('lm47PlanPdf').disabled=true;$('lm47Estado').textContent='Elegí un reporte.';}
async function lm47Fichas(l,t,eq,conDisc,sigue){
 const regs=await lm46Paginas(collection(db,'sparkCandidatas',l,'padron'),[lmSelectorWhere('torneo','==',t)],sigue),map=new Map(eq.map(e=>[e.id,e.nombre])),fichas=[],seen=new Set();let omitidas=0;
 await lm46Lotes(regs.filter(r=>!r.retirado&&r.torneo===t),6,async r=>{const loc={torneo:t,equipo:r.equipo,jugador:r.jugador},[j,v]=await Promise.all([getDocFromServer(refJugador(l,loc)),getDocFromServer(refVinculo(l,loc))]);sigue();if(!map.has(r.equipo)||!j.exists()||!v.exists()||v.data().codigo!==r.id){omitidas++;return;}const key=r.equipo+'-'+r.jugador;if(seen.has(key))throw Error('Dos vínculos vigentes para una ficha.');seen.add(key);const x=j.data();let legado=null;if(conDisc){const d=await getDocFromServer(doc(db,'sparkCandidatas',l,'torneos',t,'equipos',r.equipo,'jugadores',r.jugador,'disciplina','sancion'));legado=d.exists()?d.data():null;}sigue();fichas.push({codigo:r.id,equipo:r.equipo,team:map.get(r.equipo),alias:nombre(x.alias,50),dorsal:x.dorsal,suspendido:!!r.suspendido,legado});},sigue);
 return {fichas,omitidas};
}
async function lm47Modelo(tipo){const l=liga,t=torneo,sigue=contextoJornada();const meta={liga:nombre(client.nombre,80),torneo:nombre(champ.nombre,80),fecha:new Date().toLocaleString('es-AR'),categoria:lm47Catalogo.find(x=>x[0]===tipo)?.[1]||'Informe completo',notas:['Ensayo: solo fase de liga. No incluye copas ni datos privados de identidad.']};const all=tipo==='completo',out=[];
 if(all||tipo==='posiciones'||tipo==='fixture'||tipo==='planteles'||tipo==='disciplina'){const [eq,ps]=await Promise.all([list(colE(l,t),24),list(colP(l,t),552)]);sigue();if(all||tipo==='posiciones'||tipo==='fixture'){const base=extra.hojasReporte(eq,ps);if(all||tipo==='posiciones')out.push(lm47Hoja('Posiciones',['Pos.','Equipo','PJ','PG','PE','PP','GF','GC','DG','Pts'],base[0].rows.slice(1).map((r,i)=>[i+1,...r])));if(all||tipo==='fixture')out.push(lm47Hoja('Fixture',base[1].rows[0],base[1].rows.slice(1)));}
 if(all||tipo==='planteles'||tipo==='disciplina'){const f=await lm47Fichas(l,t,eq,all||tipo==='disciplina',sigue);if(f.omitidas)meta.notas.push('Fichas vigentes sin vínculo verificable excluidas: '+f.omitidas+'.');if(all||tipo==='planteles'){out.push(lm47Hoja('Equipos',['Equipo','Jugadores vigentes'],eq.map(e=>[e.nombre,f.fichas.filter(j=>j.equipo===e.id).length]).sort((a,b)=>a[0].localeCompare(b[0],'es'))),lm47Planteles(f.fichas));meta.notas.push('Planteles: solo fichas vigentes verificadas; el estado general no certifica habilitación por partido.');}if(all||tipo==='disciplina'){const disc=await lm46Paginas(collection(db,'sparkCandidatas',l,'torneos',t,'tribunalLiga'),[],sigue),s=lm47Sanciones(f.fichas,disc,ps,progreso);out.push(s.hoja);meta.notas.push('Sanciones: jornadas asignadas y estado de calendario, no cumplimiento efectivo. Se incluyen suspensiones generales y sanciones anteriores de fichas vigentes; no propuestas ni historial completo.');if(s.omitidas)meta.notas.push('Resoluciones sin ficha vigente verificable: '+s.omitidas+'; revisar por separado.');}}}
 if(all||tipo==='goleadores'||tipo==='disciplina'){const z=await lm43LeerEstadisticas();sigue();const [g,ta]=lm47Stats(z.rows);if(all||tipo==='goleadores')out.push(g);if(all||tipo==='disciplina')out.push(ta);meta.notas.push('Goles y tarjetas: actas conciliadas; partidos excluidos '+z.incompletos+'. Identidad acumulada según V43; no incluye copas.');}
 const orden=['Posiciones','Fixture','Equipos','Planteles','Goleadores','Tarjetas','Sanciones'];out.sort((a,b)=>orden.indexOf(a.nombre)-orden.indexOf(b.nombre));sigue();return {meta,hojas:[lm47Portada(meta),...out],sigue};}
function lm47Descargar(hojas,n){const b=lm47Xlsx(hojas),url=URL.createObjectURL(b),a=node('a');a.href=url;a.download='LigaManager-'+n+'-ensayo.xlsx';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
// LM_PLANILLAS_V48: planillas PDF/XLSX con diseño de impresión limpio.
function lm48Txt(v,fallback='—'){const s=String(v??'').trim();return s||fallback;}
function lm48Num(v){return v===0?'0':(v===null||v===undefined||v==='')?'':String(v);}
function lm48El(tag,cls,texto){const el=document.createElement(tag);if(cls)el.className=cls;if(texto!==undefined)el.textContent=texto;return el;}
function lm48Linea(label,valor){const row=lm48El('div','lm48-meta-item');row.append(lm48El('span','lm48-meta-label',label),lm48El('span','lm48-meta-value',valor));return row;}
function lm48Suspendido(estado){const s=String(estado||'').toLowerCase();return !s.includes('sin bloqueo')&&(s.includes('sanción')||s.includes('suspend'));}
function lm48Box(valor){const box=lm48El('span','lm48-score-box',valor);if(valor==='—')box.classList.add('lm48-score-empty');return box;}
function lm48Firma(titulo){const wrap=lm48El('div','lm48-firma');wrap.append(lm48El('div','lm48-firma-linea'),lm48El('div','lm48-firma-texto',titulo));return wrap;}
function lm48Observaciones(){const box=lm48El('div','lm48-obs-box');box.append(lm48El('div','lm48-obs-titulo','Observaciones'));for(let i=0;i<3;i++)box.append(lm48El('div','lm48-obs-linea'));return box;}
function lm48PlanillaTabla(h,m){
  const sec=lm48El('section','lm48-equipo');
  const top=lm48El('div','lm48-equipo-top');
  const head=lm48El('div','lm48-equipo-head');
  head.append(lm48El('div','lm48-lado',lm48Txt(h.lado,'')),lm48El('h3','lm48-equipo-nombre',lm48Txt(h.equipo,'')));
  const ficha=lm48El('div','lm48-equipo-ficha');
  ficha.append(lm48Linea('Planilla', (h.index+1)+' / '+h.total), lm48Linea('Acta', m.conciliado===false?'Pendiente de conciliar':'Lista para impresión'));
  top.append(head,ficha);
  sec.append(top);

  const table=lm48El('table','lm48-tabla');
  table.innerHTML='<thead><tr><th class="c-dorsal">N.º</th><th class="c-jugador">Jugador</th><th class="c-estado">Estado actual</th><th class="c-mini">Tit.</th><th class="c-mini">Supl.</th><th class="c-mini">G</th><th class="c-mini">TA</th><th class="c-mini">TR</th></tr></thead>';
  const tbody=lm48El('tbody');
  for(const j of h.filas){
    const tr=lm48El('tr',lm48Suspendido(j.estado)?'lm48-alerta':'');
    const titular = !m.jugado && j.estado!=='Sin bloqueo registrado' ? 'NO' : '';
    const suplente = !m.jugado && j.estado!=='Sin bloqueo registrado' ? 'NO' : '';
    const cells=[j.dorsal??'',j.alias??'',j.estado??'',titular,suplente,lm48Num(j.goles),lm48Num(j.amarillas),lm48Num(j.roja)];
    cells.forEach((v,ix)=>{const td=lm48El('td',ix>=3?'ta-c':'', v=== '' ? '' : String(v));tr.append(td);});
    tbody.append(tr);
  }
  if(!h.filas.length){const tr=lm48El('tr');const td=lm48El('td','lm48-vacio','Sin jugadores listados.');td.colSpan=8;tr.append(td);tbody.append(tr);}
  table.append(tbody);
  sec.append(table);

  const notas=lm48El('div','lm48-notas');
  notas.append(
    lm48El('p','', 'G: goles · TA: amarillas · TR: roja.'),
    lm48El('p','', 'Los estados reflejan la situación registrada al momento de imprimir y no certifican asistencia ni habilitación histórica.'),
    lm48El('p','', 'Las anotaciones en papel no actualizan el sistema y deben transcribirse luego si corresponde.')
  );
  sec.append(notas,lm48Observaciones());
  const firmas=lm48El('div','lm48-firmas');
  firmas.append(lm48Firma('Árbitro'),lm48Firma('Delegado local'),lm48Firma('Delegado visitante'));
  sec.append(firmas);
  return sec;
}
function lm48DibujarPlanilla(root,m,meta){
  root.replaceChildren();
  const doc=lm48El('section','lm48-planilla-doc');
  const lados=(m.hojas||[]).map((h,i)=>({...h,index:i,total:(m.hojas||[]).length||1}));
  const [local,visitante]=lados;
  const scoreParts=String(m.marcador||'').split(/\s*[\-–—]\s*/);
  const lScore=m.jugado && scoreParts[0] ? scoreParts[0] : '—';
  const vScore=m.jugado && scoreParts[1] ? scoreParts[1] : '—';
  const horario = m.horario || m.programado || '________________';
  const cancha = m.cancha || '________________';
  lados.forEach((h,ix)=>{
    const page=lm48El('article','lm48-page');
    const mast=lm48El('div','lm48-mast');
    mast.append(lm48El('div','lm48-brand','Gestión deportiva · Documento ficticio'),lm48El('div','lm48-tag','Planilla mejorada V48'));
    const titulo=lm48El('div','lm48-titulos');
    titulo.append(lm48El('h1','', 'Planilla de partido'), lm48El('p','', [meta.liga, meta.torneo, 'Fecha '+lm48Txt(m.fecha,'—')].filter(Boolean).join(' · ')));
    const duelo=lm48El('div','lm48-duelo');
    duelo.append(
      lm48El('div','lm48-equipo-label', lm48Txt(local?.equipo,'')),
      lm48Box(lScore),
      lm48El('div','lm48-sep','—'),
      lm48Box(vScore),
      lm48El('div','lm48-equipo-label right', lm48Txt(visitante?.equipo,''))
    );
    const sub=lm48El('div','lm48-submeta');
    sub.append(lm48Linea('Encuentro', lm48Txt(m.encuentro,'Partido de liga')), lm48Linea('Horario', horario), lm48Linea('Cancha', cancha));
    page.append(mast,titulo,duelo,sub,lm48PlanillaTabla(h,m));
    const foot=lm48El('div','lm48-foot');
    foot.append(lm48El('div','', 'Ensayo local · Sin datos reales · Hoja '+(ix+1)+'/'+lados.length), lm48El('div','', 'Datos deportivos ficticios · Impresión pensada para A4'));
    page.append(foot);
    doc.append(page);
  });
  root.append(doc);
}
function lm48PlanillaHojas(meta,m){
  const hojas=[lm47Portada(meta)];
  for(const h of m.hojas||[]){
    const nombre=(String(h.lado||'Equipo')+' - '+String(h.equipo||'').slice(0,20)).slice(0,31);
    hojas.push(lm47Hoja(nombre,['Dorsal','Jugador','Estado actual','Titular','Suplente','Goles','Amarillas','Rojas','Observaciones'],(h.filas||[]).map(j=>[
      j.dorsal??'',
      j.alias??'',
      j.estado??'',
      !m.jugado&&j.estado!=='Sin bloqueo registrado'?'NO':'',
      !m.jugado&&j.estado!=='Sin bloqueo registrado'?'NO':'',
      j.goles===''?'':j.goles,
      j.amarillas===''?'':j.amarillas,
      j.roja===''?'':j.roja,
      ''
    ])));
  }
  return hojas;
}
async function lm47Imprimir(hojas,meta,sigue,modelo){const root=$('reporteImpresion');try{sigue();root.replaceChildren();if(modelo)lm48DibujarPlanilla(root,modelo,meta);else{dibujarReporte(root,hojas,{liga:meta.liga,torneo:meta.torneo});await prepararLogo(root);}sigue();window.addEventListener('afterprint',()=>root.replaceChildren(),{once:true});window.print();}catch(e){root.replaceChildren();throw e;}}

async function lm47Exportar(tipo,formato){$('lm47Estado').textContent='Consultando datos deportivos…';try{const z=await lm47Modelo(tipo);z.sigue();if(formato==='xlsx')lm47Descargar(z.hojas,tipo);else await lm47Imprimir(z.hojas,z.meta,z.sigue);$('lm47Estado').textContent='Reporte preparado: '+z.meta.categoria+'.';}catch(e){$('lm47Estado').textContent='No se pudo completar el reporte. No se generó un archivo parcial.';throw e;}}
function lm47PintarPartidos(){const f=$('lm47Fecha').value,sel=$('lm47Partido'),old=sel.value,rows=lm47Encuentros?.ps.filter(p=>!f||String(p.fecha)===f)||[];sel.replaceChildren(new Option('Seleccioná un partido',''),...rows.map(p=>new Option('Fecha '+p.fecha+' · '+lm47Encuentros.names.get(p.local)+' — '+lm47Encuentros.names.get(p.visitante),p.id)));if(rows.some(p=>p.id===old))sel.value=old;lm47Habilitar();}
function lm47Habilitar(){$('lm47PlanXlsx').disabled=$('lm47PlanPdf').disabled=!$('lm47Partido').value;}
async function lm47CargarPartidos(){const l=liga,t=torneo,sigue=contextoJornada();lm47Reset();const [ps,eq]=await Promise.all([list(colP(l,t),552),list(colE(l,t),24)]);sigue();ps.sort((a,b)=>a.fecha-b.fecha||a.id.localeCompare(b.id));lm47Encuentros={l,t,ps,names:new Map(eq.map(e=>[e.id,e.nombre]))};$('lm47Fecha').replaceChildren(new Option('Todas las fechas',''),...[...new Set(ps.map(p=>p.fecha))].map(f=>new Option('Fecha '+f,String(f))));lm47PintarPartidos();$('lm47Estado').textContent=ps.length+' partidos consultados.';}
async function lm47ExportarPlanilla(formato){const id=$('lm47Partido').value,sigue=contextoJornada();if(!lm47Encuentros||lm47Encuentros.l!==liga||lm47Encuentros.t!==torneo||!lm47Encuentros.ps.some(p=>p.id===id))throw Error('Consultá los partidos nuevamente.');$('lm47Estado').textContent='Preparando planilla…';try{const m=await modeloPlanillaJornada(id);sigue();const meta={liga:m.liga,torneo:m.torneo,categoria:'Planilla de partido',fecha:new Date().toLocaleString('es-AR'),partido:'Fecha '+m.fecha+' · '+m.encuentro+' · '+m.marcador,notas:['Estados actuales, no habilitación histórica ni asistencia. Sin DNI ni contactos.',m.conciliado===false?'Acta sin conciliar. Revisar estadísticas.':'Las anotaciones del archivo no modifican el sistema.']};if(formato==='xlsx')lm47Descargar(lm48PlanillaHojas(meta,m),'planilla-fecha-'+m.fecha+'-'+id);else await lm47Imprimir([],meta,sigue,m);$('lm47Estado').textContent='Planilla preparada.';}catch(e){$('lm47Estado').textContent='No se pudo preparar la planilla.';throw e;}}
for(const [tipo,titulo,detalle] of lm47Catalogo){const c=node('article');c.className='lm47-card';const a=node('div');a.className='lm47-acciones';a.append(boton('Descargar Excel',()=>lm47Exportar(tipo,'xlsx')),boton('Imprimir / PDF',()=>lm47Exportar(tipo,'pdf')));c.append(node('h4',titulo),node('p',detalle),a);$('lm47Categorias').append(c);}
click('exportarReporte',()=>lm47Exportar('completo','xlsx'));click('imprimirReporte',()=>lm47Exportar('completo','pdf'));click('lm47ConsultarPartidos',lm47CargarPartidos);$('lm47Fecha').addEventListener('change',lm47PintarPartidos);$('lm47Partido').addEventListener('change',lm47Habilitar);click('lm47PlanXlsx',()=>lm47ExportarPlanilla('xlsx'));click('lm47PlanPdf',()=>lm47ExportarPlanilla('pdf'));

// LM_TRIBUNAL_V59
