// Renderizador exclusivamente deportivo, sin consultas ni escrituras.
export function dibujarReporte(root,hojas,{liga,torneo}){
  const d=root.ownerDocument, el=(tag,txt='',cls='')=>{const n=d.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n;};
  root.replaceChildren();
  const top=el('div','','reporte-top'),brand=el('div','','documento-marca'),logo=el('img');
  logo.src='./liga-192.png';logo.alt='';logo.width=36;logo.height=36;
  brand.append(logo,el('p','Gestión deportiva · Reporte ficticio','planilla-marca'));
  top.append(brand,el('h1','Reporte deportivo'),el('p',`${liga} · ${torneo}`),el('p','Ensayo local · Sin datos reales','planilla-nota'));root.append(top);
  for(const h of hojas){
    const block=el('div','','reporte-bloque'),tb=el('table','','reporte-tabla'),thead=el('thead'),tbody=el('tbody');
    const kind=h.nombre==='Posiciones'?'posiciones':h.nombre==='Fixture'?'fixture':'general';tb.classList.add('reporte-'+kind);
    const caption=el('caption',h.nombre);tb.append(caption);
    h.rows.forEach((row,i)=>{const tr=el('tr');row.forEach(v=>{const c=el(i?'td':'th',v??'');if(!i)c.scope='col';tr.append(c);});(i?tbody:thead).append(tr);});
    tb.append(thead,tbody);block.append(tb);root.append(block);
  }
}
