self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open("j1").then(function(c){return c.addAll(["./","manifest.json","192.png","512.png"])}))});
self.addEventListener("activate",function(e){e.waitUntil(clients.claim())});
self.addEventListener("fetch",function(e){var r=e.request;
 if(r.method!="GET"||r.url.indexOf("api.github.com")>0)return;
 e.respondWith(fetch(r).then(function(x){if(x.ok||x.type=="opaque"){var y=x.clone();caches.open("j1").then(function(c){c.put(r,y)})}return x},function(){return caches.match(r,{ignoreSearch:true})}))});