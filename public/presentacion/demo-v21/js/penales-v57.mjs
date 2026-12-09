// Los penales pertenecen a la llave, y el editor solo aparece en su partido decisivo.
import {elegibles} from './penales-v56.mjs?v=56';
export function llaveDelPartido(s,llaves,id){return elegibles(s,llaves).find(l=>l.partidos.at(-1)?.id===id)||null;}
export function partidoParaPenales(s,llaves,id){const l=elegibles(s,llaves).find(l=>!l.penales&&l.partidos.some(p=>p.id===id));return l?.partidos.at(-1)?.id??null;}
