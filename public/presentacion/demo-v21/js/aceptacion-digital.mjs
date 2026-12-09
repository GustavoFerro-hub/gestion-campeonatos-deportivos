import {nombre,entero} from './modelo.mjs';
import {normalizarDni} from './padron.mjs';
export const VERSION_AVISO='privacidad-digital-ensayo-v1';
export const AVISO='ENSAYO: el organizador usa los datos ficticios de inscripción para gestionar el campeonato. El DNI y los adjuntos se revisan en privado. La difusión deportiva y la publicación de imágenes son decisiones separadas y no se activan automáticamente. Esta prueba no es un aviso legal definitivo ni verifica identidad.';
export const tokenNuevo=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
export function identidadFila(f){return {id:String(entero(f.posicion,1,30)).padStart(2,'0'),alias:nombre(f.alias,50),dni:normalizarDni(f.dni)};}
export function nuevaAceptacion(f,r,token,referencia){const {alias,dni}=identidadFila(f);if(r.digital!==true||! /^[a-f0-9]{64}$/.test(token)||!/^PRUEBA-[A-Z0-9-]{1,32}$/.test(referencia))throw Error('Configuración de aceptación inválida.');return {uid:'',token,referencia,alias,dni,version:VERSION_AVISO,revisionReglamento:r.revision,reglamentoPdf:r.reglamentoPdf,reglamentoObligatorio:r.constanciaObligatoria,estado:'pendiente'};}
export function coincide(a,f,r){const {alias,dni}=identidadFila(f);return !!a&&a.estado==='aceptada'&&a.privado===true&&a.alias===alias&&a.dni===dni&&a.version===VERSION_AVISO&&a.revisionReglamento===r.revision&&(!r.constanciaObligatoria||a.reglamento===true)&&(!f.foto||a.fotoPrivada===true);}
export function completarAceptacion(a,f,r){if(!coincide(a,f,r))throw Error('El jugador debe aceptar con sus datos exactos antes de enviar.');return {...f,referencia:a.referencia,autorizacion:'si',constancia:a.reglamento?a.referencia:''};}
export function leerToken(s){const m=/^#aceptar=([a-f0-9]{64})$/.exec(s);return m?m[1]:null;}
