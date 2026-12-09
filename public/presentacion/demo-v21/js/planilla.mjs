// Planilla A4 adaptada del formato original de Gestión deportiva al esquema tipado Spark.
// Solo consume proyecciones deportivas y estados de habilitación. No consulta ni exporta DNI.
import {partidoId,resumenEventos,suspendido} from './ampliacion.mjs';
import {nombre,clavePartido} from './modelo.mjs';
const equipoId=/^(0[1-9]|1[0-9]|2[0-4])$/;
const jugadorId=/^(0[1-9]|[12][0-9]|30)$/;
export function estadoFicha(registro,ubicacion,sancion,fecha){
  if(!registro) return 'Sin vínculo';
  if(registro.torneo!==ubicacion.torneo||registro.equipo!==ubicacion.equipo||registro.jugador!==ubicacion.jugador)return 'Histórica';
  if(registro.retirado)return 'Identidad retirada';
  if(registro.suspendido)return 'Suspendida en liga';
  if(suspendido(sancion,fecha))return 'Sanción por jornada';
  return 'Sin bloqueo registrado';
}
export function planillaModelo({liga,torneo,partido,equipos,plantillas,eventos=[],fase=false}){
  if(fase){if(!/^(G[1-9][0-9]?-[0-9]{2}-[0-9]{2}|C[1-3]-(R[1-9][0-9]?-L[1-9][0-9]?|TERCERO)-[12])$/.test(partido.id))throw Error('Partido de fase inválido.');}else partidoId(partido.id);
  if(!equipoId.test(partido.local)||!equipoId.test(partido.visitante)||partido.local===partido.visitante||(!fase&&partido.id!==clavePartido(partido.local,partido.visitante))||!Number.isInteger(partido.fecha)||partido.fecha<1||partido.fecha>(fase?200:46)||typeof partido.jugado!=='boolean'||(partido.jugado&&![partido.gl,partido.gv].every(x=>Number.isInteger(x)&&x>=0&&x<=99)))throw Error('Partido inválido para planilla.');
  const ev=partido.jugado?resumenEventos(partido,eventos):null;
  if(!partido.jugado&&eventos.length)throw Error('Partido pendiente con estadísticas registradas: revisar.');
  const equiposMap=new Map(equipos.map(e=>[e.id,e]));
  const hojas=[];
  for(const [lado,id] of [['Local',partido.local],['Visitante',partido.visitante]]){
    const e=equiposMap.get(id), jugadores=plantillas[id];
    if(!e||!Array.isArray(jugadores)||jugadores.length>30)throw Error('Plantilla no disponible.');
    const seen=new Set(), filas=[];
    for(const j of jugadores){
      if(!jugadorId.test(j.id)||seen.has(j.id)||!Number.isInteger(j.dorsal)||j.dorsal<0||j.dorsal>99||!['Histórica','Identidad retirada','Suspendida en liga','Sanción por jornada','Sin bloqueo registrado','Sin vínculo'].includes(j.estado))throw Error('Ficha inválida.');
      seen.add(j.id); const evento=ev?.rows.find(x=>x.equipo===id&&x.jugador===j.id);
      // Históricas se conservan cuando hay un evento del encuentro; en pendientes no se alinean.
      if(j.estado==='Histórica'&&!evento)continue;
      filas.push({dorsal:j.dorsal,alias:nombre(j.alias,50),estado:j.estado,goles:evento?.goles??'',amarillas:evento?.amarillas??'',roja:evento?Number(evento.roja):''});
    }
    if(ev?.rows.some(x=>x.equipo===id&&!seen.has(x.jugador)))throw Error('Estadística sin ficha disponible: revisar el historial.');
    filas.sort((a,b)=>a.dorsal-b.dorsal||a.alias.localeCompare(b.alias,'es'));
    const total=Math.max(1,Math.ceil(filas.length/16));
    for(let i=0;i<total;i++)hojas.push({lado,equipo:nombre(e.nombre,60),pagina:i+1,total,filas:filas.slice(i*16,i*16+16)});
  }
  return {liga:nombre(liga,80),torneo:nombre(torneo,80),fecha:partido.fecha,encuentro:`${nombre(equiposMap.get(partido.local).nombre,60)} — ${nombre(equiposMap.get(partido.visitante).nombre,60)}`,marcador:partido.jugado?`${partido.gl} — ${partido.gv}`:'_____ — _____',jugado:partido.jugado,conciliado:ev?.completo??null,hojas};
}
export function dibujarPlanilla(root,m){
  const d=root.ownerDocument, el=(tag,txt='',cls='')=>{const n=d.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n;};
  root.replaceChildren();
  for(const [indice,h] of m.hojas.entries()){
    const sheet=el('div','','planilla-hoja'), top=el('div','','planilla-top');
    const brand=el('div','','documento-marca'), logo=el('img');logo.src='./liga-192.png';logo.alt='';logo.width=36;logo.height=36;brand.append(logo,el('p','Gestión deportiva · Documento ficticio','planilla-marca'));
    top.append(brand,el('h1','Planilla de partido'),el('p',`${m.liga} · ${m.torneo} · Fecha ${m.fecha}`));
    const score=el('div','','planilla-marcador');score.append(el('p',m.encuentro),el('h2',m.marcador),el('p',m.jugado?'Resultado registrado':'Resultado a completar'));
    sheet.append(top,score,el('h2',`${h.lado}: ${h.equipo} · Hoja ${h.pagina}/${h.total}`),el('p','Horario: ____________________   Cancha: ____________________'));
    if(!h.filas.length)sheet.append(el('p','Sin jugadores registrados para mostrar en esta hoja.','planilla-vacia'));
    const tb=el('table','','planilla-tabla'),head=el('thead'),tr=el('tr');
    for(const col of ['N.º','Jugador','Estado actual','Tit.','Supl.','G','TA','TR']){const th=el('th',col);th.scope='col';tr.append(th);}head.append(tr);tb.append(head);const body=el('tbody');
    for(const j of h.filas){const row=el('tr');const bloqueada=j.estado!=='Sin bloqueo registrado'&&!m.jugado;for(const v of [j.dorsal,j.alias,j.estado,bloqueada?'NO':'',bloqueada?'NO':'',j.goles,j.amarillas,j.roja])row.append(el('td',String(v)));body.append(row);}
    if(h.pagina===h.total&&!m.jugado){for(let i=h.filas.length;i<Math.min(16,Math.max(10,h.filas.length+2));i++){const row=el('tr');for(let j=0;j<8;j++)row.append(el('td','\u00a0'));body.append(row);}}
    tb.append(body);sheet.append(tb,el('p','G: goles · TA: amarillas · TR: roja. Los estados son los registrados actualmente; no prueban asistencia ni habilitación histórica. Las celdas sin eventos no certifican ausencia de tarjetas.','planilla-nota'));
    if(m.conciliado===false)sheet.append(el('p','Advertencia: los goles individuales no coinciden con el marcador. Revisar estadísticas.','planilla-nota'));
    if(h.pagina===h.total){const cierre=el('div','','planilla-cierre');cierre.append(el('p','Observaciones','planilla-observaciones'),el('div','','planilla-linea'),el('div','','planilla-linea'),el('div','','planilla-linea'));const sig=el('div','','planilla-firmas');for(const t of ['Árbitro','Delegado local','Delegado visitante'])sig.append(el('div',t));cierre.append(sig);sheet.append(cierre);}
    sheet.append(el('p',`Ensayo local · Sin datos reales · Las anotaciones en papel no actualizan el sistema. · Hoja ${indice+1}/${m.hojas.length}`,'planilla-pie'));root.append(sheet);
  }
}
