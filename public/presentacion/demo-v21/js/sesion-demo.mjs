import {UID,OWNER} from './almacen-demo.mjs';
const delegado='delegado-demo-v21',persona='jugador-demo-v21';
const page=typeof location!=='undefined'?location.pathname.split('/').at(-1):'';
const defaultUid=page==='delegado.html'||page==='inscripcion-equipo.html'?delegado:page==='aceptacion-jugador.html'?persona:UID;
const user=(uid=defaultUid)=>({uid,email:uid===OWNER?'propietario@demo.invalid':uid===delegado?'delegado@demo.invalid':uid===persona?'jugador@demo.invalid':'organizador@demo.invalid',getIdToken:async()=> 'token-ficticio-no-valido'});
const auth={currentUser:user(),listeners:new Set()};
export const initializeApp=(_config,name='principal')=>({name});export const deleteApp=async()=>{};
export const getAuth=()=>auth;export const initializeAuth=()=>({currentUser:null,listeners:new Set()});
export const browserSessionPersistence='demo',inMemoryPersistence='demo';export const setPersistence=async()=>{};
export function onAuthStateChanged(a,fn){a.listeners.add(fn);setTimeout(()=>{if(a.listeners.has(fn))fn(a.currentUser);},0);return()=>a.listeners.delete(fn);}
function notify(a){for(const f of a.listeners)f(a.currentUser);}
export async function signInWithEmailAndPassword(a,email){if(!String(email).endsWith('.invalid'))throw Error('Solo cuentas ficticias en la demo');a.currentUser=user();notify(a);return {user:a.currentUser};}
export async function createUserWithEmailAndPassword(a,email){if(!String(email).endsWith('.invalid'))throw Error('No se crean cuentas reales en la demo');a.currentUser=user(a===auth?defaultUid:'cuenta-demo-'+crypto.randomUUID());notify(a);return {user:a.currentUser};}
export async function signOut(a){if(a===auth&&typeof location!=='undefined'){location.assign('entrada.html');return;}a.currentUser=null;notify(a);}
export const sendPasswordResetEmail=async()=>{throw Error('No se envían correos en la demostración.');};export const connectAuthEmulator=()=>{throw Error('La demo no admite conexiones.');};
