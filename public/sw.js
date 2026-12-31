// O PWA foi trocado pelo APK. Este arquivo só remove o service worker de quem já tinha instalado.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.registration.unregister()));
