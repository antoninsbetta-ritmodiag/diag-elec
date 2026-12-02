// Service worker : met l'application en cache pour un fonctionnement hors ligne.
// Changer VERSION à chaque mise en ligne pour forcer la mise à jour.
const VERSION = "diag-elec-v2";
const FICHIERS = [
  "./", "./index.html", "./styles.css", "./app.js", "./onglets.js", "./referentiel.js", "./db.js", "./export.js", "./zip.js",
  "./manifest.webmanifest", "./icones/icone-180.png", "./icones/icone-192.png", "./icones/icone-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== VERSION).map((x) => caches.delete(x))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
