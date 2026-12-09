import {participacion} from './reuso-local-v66.mjs';
import {sancionar,sancionado,partidosTodos} from './motor-fases-demo.mjs?v=54';
import {validarFechas} from './tribunal-fases-v59.mjs?v=59';
export function ficha(d,l,t,e,j){const ref=t+'/equipos/'+e+'/jugadores/'+j,player=d[ref],code=d[ref+'/vinculo/padron']?.codigo,reg=participacion(d,code,t);if(!player||!reg||!/^([a-f0-9]{32})$/.test(code)||reg.retirado||reg.torneo!==t.split('/').at(-1)||reg.equipo!==e||reg.jugador!==j)throw Error('Ficha histórica, retirada o sin vínculo.');return {player,code,reg};}
export function resolverFase(d,l,t,s,b){validarFechas(s,b.desde,b.hasta);const {player,code}=ficha(d,l,t,b.equipo,b.jugador);if((s.sanciones[code]||[]).some(x=>x.desde<=b.hasta&&b.desde<=x.hasta))throw Error('Ya existe una sanción que coincide con esas fechas.');sancionar(s,code,b.desde,b.hasta);(s.historialSanciones??=[]).push({alias:player.alias,equipo:b.equipo,desde:b.desde,hasta:b.hasta});}
export function verificarEventosFase(d,l,t,s,p,ev){for(const x of ev){const {reg,code}=ficha(d,l,t,x.equipo,x.jugador);if(reg.suspendido||sancionado(s,code,p.fecha))throw Error('Hay eventos de un jugador suspendido.');}}
