var C='weider-v29',F=['./','index.html','app.js','data.js','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var u=e.request.url;
 if(u.indexOf('version.json')>-1)return;
 var net=function(){return fetch(e.request).then(function(n){var cp=n.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return n})};
 var core=(u.indexOf('app.js')>-1||u.indexOf('data.js')>-1||u.indexOf('index.html')>-1||u.indexOf('manifest.webmanifest')>-1||u.indexOf('download.html')>-1||/\/weider-gym\/?(\?|$)/.test(u));
 if(core){e.respondWith(net().catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('index.html')})}));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||net().catch(function(){return caches.match('index.html')})}));
});

self.addEventListener('push',function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){}
 e.waitUntil(self.registration.showNotification(d.title||'وقت التمرين 💪',{body:d.body||'يلا نتمرن',icon:'logo.jpg',badge:'logo.jpg',tag:'weider-rem',renotify:true,data:{url:'./'}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){for(var i=0;i<l.length;i++){if(l[i].url.indexOf('weider-gym')>=0)return l[i].focus()}return self.clients.openWindow('./')}))});
