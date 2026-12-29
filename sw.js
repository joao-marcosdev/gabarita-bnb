// Deixa o site funcionar sem internet depois da primeira visita.
const VERSAO = 'gabarita-1';
const ARQUIVOS = ['./', 'index.html', 'css/site.css', 'js/core.js', 'js/store.js', 'js/nuvem.js', 'js/app.js', 'js/dados/concurso.js', 'js/dados/provas.js', 'js/dados/teoria.js', 'js/dados/questoes.js', 'manifest.webmanifest', 'icones/icone.svg', 'icones/icone-192.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gabarita-') && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));

const guardar = async (pedido, resposta) => { if (resposta.ok || resposta.type === 'opaque') (await caches.open(VERSAO)).put(pedido, resposta.clone()); return resposta; };
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // Fontes: usa a cópia guardada. Arquivos do site: tenta a rede, para pegar atualizações, e cai na cópia se não houver conexão.
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(x => guardar(e.request, x))));
  else if (u.origin === location.origin) e.respondWith(fetch(e.request).then(x => guardar(e.request, x)).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
