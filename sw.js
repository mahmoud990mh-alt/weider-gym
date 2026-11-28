var C='weider-v22',F=['./','index.html','app.js','data.js','manifest.webmanifest'];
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
