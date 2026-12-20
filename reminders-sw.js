// Only notification clicks. No request interception, offline caching or task storage.
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  const target=new URL('room.html?app=planner',self.registration.scope);
  event.waitUntil((async()=>{
    const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=list.find(t=>t.url===target.href);
    return tab?tab.focus():self.clients.openWindow(target.href);
  })());
});
