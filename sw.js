// Ne jamais mettre les salons ni les versions du jeu en cache hors ligne.
self.addEventListener("install", (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode === "navigate")
    e.respondWith(
      fetch(e.request).catch(
        () =>
          new Response(
            '<meta charset="utf-8"><h1>Culture Clash</h1><p>Connexion nécessaire pour rejoindre le salon.</p><button onclick="location.reload()">Réessayer</button>',
            { headers: { "Content-Type": "text/html" } },
          ),
      ),
    );
});
