const J='https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/';
const C='racer-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png',
'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
J+'objects/Reflector.js',
J+'shaders/CopyShader.js',
J+'shaders/LuminosityHighPassShader.js',
J+'postprocessing/EffectComposer.js',
J+'postprocessing/RenderPass.js',
J+'postprocessing/ShaderPass.js',
J+'postprocessing/UnrealBloomPass.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,u.startsWith('http')?{mode:'no-cors'}:{}).then(r=>c.put(u,r)))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
