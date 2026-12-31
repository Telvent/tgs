/* 收手機通知用。只處理通知，不攔網頁、不存網頁，所以不會讓大家看到舊畫面 */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){
  var m={};try{if(e.data)m=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(m.t||'體管賽提醒',{body:m.b||'點這裡打開看看',icon:'icon-192.png',badge:'icon-192.png',data:{e:String(m.e||'1')}}))});
/* 點通知：系統開著就切過去，沒開就打開。先留記號，因為有的手機打開時不會照網址走 */
self.addEventListener('notificationclick',function(e){
  e.notification.close();var id=(e.notification.data||{}).e||'1',S=self.registration.scope;
  e.waitUntil(caches.open('tgs-go').then(function(c){return c.put('go',new Response(JSON.stringify({e:id,t:Date.now()})))}).catch(function(){}).then(function(){return self.clients.matchAll({type:'window',includeUncontrolled:true})}).then(function(l){
    l=l.filter(function(c){return new URL(c.url).pathname.replace(/index\.html$/,'')===new URL(S).pathname});
    if(l.length){l[0].postMessage({tgs:1,type:'go',e:id});return l[0].focus()}
    return self.clients.openWindow(S+'#remind-'+id)}))});
