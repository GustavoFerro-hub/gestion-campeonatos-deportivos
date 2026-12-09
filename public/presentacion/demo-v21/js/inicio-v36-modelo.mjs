// Pure presentation helpers. Authorization remains with Firestore.
export function enlaceIndividual(search){
 const q=new URLSearchParams(search),l=q.get('liga'),t=q.get('torneo'),i=q.get('invitacion');
 if(!/^[a-z0-9][a-z0-9-]{0,39}$/.test(l??'')||!/^([1-9]|[1-4][0-9]|50)$/.test(t??'')||!/^(0[1-9]|[1-9][0-9]|[1-6][0-9]{2}|7[01][0-9]|720)$/.test(i??''))return null;
 if(['liga','torneo','invitacion'].some(k=>q.getAll(k).length!==1))return null;
 return {l,t,i};
}
export function enlaceLiga(search){const q=new URLSearchParams(search),l=q.get('liga');return !q.has('invitacion')&&q.getAll('liga').length===1&&/^[a-z0-9][a-z0-9-]{0,39}$/.test(l??'')?l:null;}
export function invitacionAsignada(data,uid,now=Date.now()){return !!uid&&data?.uid===uid&&typeof data.vence?.toMillis==='function'&&data.vence.toMillis()>now;}
export function destinoInicio({owner=false,demo=false,ligaDirecta=false,invitacion=false,ligas=0,delegado=false}={}){
 if(owner)return !demo&&!ligaDirecta?'propietario':'ligas';
 if(invitacion)return 'invitacion';
 if(delegado&&ligas===0)return 'delegado';
 return 'ligas';
}
