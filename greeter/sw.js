/*
  sw.js: the "service worker". This is what lets the app open with no signal.

  Think of it as a gatekeeper that sits between the app and the internet:
    - Every time the app asks for a file, the gatekeeper tries the internet first
      (so you always get the newest version when you have signal).
    - It saves a copy of each file it gets into a local storage box (the "cache").
    - If the internet is down, it hands back the saved copy instead.

  You normally never need to edit this file. If you add a NEW file the app needs
  (say, a picture), add its name to the FILES list below.
*/

// The name of the storage box. Changing this name throws out the old saved copies.
const CACHE_NAME = "phrases-v1";

// Files to save the first time the app is opened, so it works offline right away.
// "./" means "this folder", and "../style.css" means "style.css one folder up".
const FILES = [
  "./",
  "./index.html",
  "./greeter.css",
  "./greeter.js",
  "./manifest.webmanifest",
  "../style.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

// STEP 1, "install": runs once when the phone first sees this file. Fill the box.
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES);
    })
  );
  self.skipWaiting(); // start working right away instead of waiting for a restart
});

// STEP 2, "activate": clean out any old boxes with a different name.
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names
          .filter(function (name) { return name !== CACHE_NAME; })
          .map(function (name) { return caches.delete(name); })
      );
    })
  );
  self.clients.claim();
});

// STEP 3, "fetch": runs every time the app asks for a file.
// Try the internet first. If that works, save a fresh copy. If not, use the saved copy.
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return; // only handle normal page/file requests

  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy);
        });
        return response;
      })
      .catch(function () {
        return caches.match(event.request, { ignoreSearch: true });
      })
  );
});
