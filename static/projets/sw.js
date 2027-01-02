// Notifications de Projets : « Margaux a une idée ! ». Ne garde rien en cache et ne touche pas aux pages.
// Volontairement la même sur Samsung et iPhone (Paul, 02/01/2027) : texte seul, l'iPhone n'affiche pas d'image.
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('push',e=>e.waitUntil((()=>{
 const d=e.data.json(),l=d.idees;
 return registration.showNotification(`${d.nom} a ${d.n>1?d.n+' idées':'une idée'} !`,{body:l.map(i=>(i.emo&&!i.titre.includes(i.emo)?i.emo+' ':'')+i.titre).join('\n')+(d.n>l.length?`\n… et ${d.n-l.length} de plus`:''),tag:'idee-'+l[0].id,lang:'fr',badge:'notif.png',data:{id:l[0].id}})})()));
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{
 const id=e.notification.data.id,c=(await clients.matchAll({type:'window',includeUncontrolled:true})).find(c=>new URL(c.url).pathname=='/projets/');
 if(c){c.postMessage({voir:id});return c.focus()}
 return clients.openWindow('/projets/?voir='+encodeURIComponent(id))})())});
