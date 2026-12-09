'use strict';
// Exportación local XLSX (Open XML, ZIP sin compresión). No necesita servidor ni CDN.
const LigaExcel = (() => {
    const enc = new TextEncoder();
    const xml = x => String(x ?? '').replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
    const decl = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    const ns = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    const pkg = 'http://schemas.openxmlformats.org/package/2006/relationships';
    const col = n => {let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;};
    const crcTable = Uint32Array.from({length:256},(_,n)=>{for(let j=0;j<8;j++)n=(n&1)?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
    const crc32 = b => {let c=0xffffffff;for(const v of b)c=crcTable[(c^v)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
    function zip(files){
        const chunks=[],central=[];let offset=0, sizeCentral=0;
        const header=(n)=>{const a=new Uint8Array(n),v=new DataView(a.buffer);return {a,u16:(o,x)=>v.setUint16(o,x,true),u32:(o,x)=>v.setUint32(o,x,true)};};
        for(const [name,text] of Object.entries(files)){
            const fn=enc.encode(name),data=enc.encode(text),crc=crc32(data),h=header(30),c=header(46);
            h.u32(0,0x04034b50);h.u16(4,20);h.u16(6,0x800);h.u16(12,33);h.u32(14,crc);h.u32(18,data.length);h.u32(22,data.length);h.u16(26,fn.length);
            c.u32(0,0x02014b50);c.u16(4,20);c.u16(6,20);c.u16(8,0x800);c.u16(14,33);c.u32(16,crc);c.u32(20,data.length);c.u32(24,data.length);c.u16(28,fn.length);c.u32(42,offset);
            chunks.push(h.a,fn,data);central.push(c.a,fn);offset+=h.a.length+fn.length+data.length;sizeCentral+=c.a.length+fn.length;
        }
        const end=header(22),n=Object.keys(files).length;end.u32(0,0x06054b50);end.u16(8,n);end.u16(10,n);end.u32(12,sizeCentral);end.u32(16,offset);
        return new Blob([...chunks,...central,end.a],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    }
    const estilos = decl+`<styleSheet xmlns="${ns}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF166534"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF0F5F2"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="3" borderId="0" xfId="0" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
    function hoja({rows,widths}){
        const last=col(rows[0].length-1)+(rows.length||1), cols=widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('');
        const sheetData=rows.map((row,i)=>`<row r="${i+1}"${i===0?' ht="30" customHeight="1"':` ht="${Math.min(120,Math.max(20,...row.map((v,j)=>Math.ceil(String(v??'').length/Math.max(8,widths[j]-3))*15+5)))}" customHeight="1"`}>${row.map((v,j)=>{const r=col(j)+(i+1),s=i===0?' s="1"':i%2===0?' s="3"':' s="2"';if(v===null||v===undefined||v==='')return `<c r="${r}"${s}/>`;if(typeof v==='number'&&Number.isFinite(v))return `<c r="${r}"${s}><v>${v}</v></c>`;return `<c r="${r}"${s} t="inlineStr"><is><t xml:space="preserve">${xml(String(v).slice(0,32767))}</t></is></c>`;}).join('')}</row>`).join('');
        return decl+`<worksheet xmlns="${ns}"><dimension ref="A1:${last}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A2" sqref="A2"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="16"/><cols>${cols}</cols><sheetData>${sheetData}</sheetData>${rows.length>1?`<autoFilter ref="A1:${last}"/>`:''}</worksheet>`;
    }
    function generar(hojas){
        const files={};
        files['[Content_Types].xml']=decl+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${hojas.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`;
        files['_rels/.rels']=decl+`<Relationships xmlns="${pkg}"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
        files['xl/workbook.xml']=decl+`<workbook xmlns="${ns}" xmlns:r="${rel}"><bookViews><workbookView/></bookViews><sheets>${hojas.map((h,i)=>`<sheet name="${xml(h.nombre)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`;
        files['xl/_rels/workbook.xml.rels']=decl+`<Relationships xmlns="${pkg}">${hojas.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${rel}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${hojas.length+1}" Type="${rel}/styles" Target="styles.xml"/></Relationships>`;
        files['xl/styles.xml']=estilos;hojas.forEach((h,i)=>files[`xl/worksheets/sheet${i+1}.xml`]=hoja(h));return zip(files);
    }
    return {generar};
})();
// LM_DEMO_V61
export const generarXlsx = hojas => LigaExcel.generar([{nombre:'DEMO - SIN VALIDEZ',rows:[['Gestión deportiva - DEMOSTRACIÓN'],['Datos ficticios. Sin validez oficial.'],['Contratá el servicio para un campeonato real.']],widths:[52]},...hojas]);
