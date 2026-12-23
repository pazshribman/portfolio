/* Decrypts the site's files in the browser once the visitor has entered the password. */
var DB = 'gate', ST = 'k';
var base = new URL(self.registration.scope).pathname;
var KEY = null, MAN = null, CACHE = new Map(), SIZE = 0, MAX = 320 * 1024 * 1024;

function idb() { return new Promise(function (res, rej) { var r = indexedDB.open(DB, 1); r.onupgradeneeded = function () { r.result.createObjectStore(ST); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
function kget(k) { return idb().then(function (d) { return new Promise(function (res) { var q = d.transaction(ST).objectStore(ST).get(k); q.onsuccess = function () { res(q.result); }; q.onerror = function () { res(); }; }); }); }
function kset(k, v) { return idb().then(function (d) { return new Promise(function (res) { var t = d.transaction(ST, 'readwrite'); if (v === undefined) t.objectStore(ST).delete(k); else t.objectStore(ST).put(v, k); t.oncomplete = function () { res(); }; t.onerror = function () { res(); }; }); }); }

function getKey() {
  if (KEY) return Promise.resolve(KEY);
  return kget('jwk').then(function (jwk) {
    if (!jwk) return null;
    return crypto.subtle.importKey('jwk', jwk, { name: 'AES-CBC' }, false, ['decrypt']).then(function (k) { KEY = k; return k; });
  });
}
function dec(buf, key) { var u = new Uint8Array(buf); return crypto.subtle.decrypt({ name: 'AES-CBC', iv: u.slice(0, 16) }, key, u.slice(16)); }
function manifest(key) {
  if (MAN) return Promise.resolve(MAN);
  return fetch(base + 'm.bin', { cache: 'no-cache' }).then(function (r) { return r.arrayBuffer(); }).then(function (b) {
    return dec(new Uint8Array(b).slice(16).buffer, key);
  }).then(function (p) { MAN = JSON.parse(new TextDecoder().decode(p)); return MAN; });
}
// Many videos ask for their file at the same moment, and a video asks for it in several pieces.
// Each file is downloaded and decrypted once (the pieces wait for the same work), and only a few
// files are downloaded at a time, so that none of them times out.
var PENDING = new Map(), WAITING = [], ACTIVE = 0, LIMIT = 3;
function slot() {
  return new Promise(function (res) { if (ACTIVE < LIMIT) { ACTIVE++; res(); } else WAITING.push(res); });
}
function release() { var next = WAITING.shift(); if (next) next(); else ACTIVE--; }
function load(ent, key) {
  var item = CACHE.get(ent.id); if (item) return Promise.resolve(item);
  var p = PENDING.get(ent.id); if (p) return p;
  p = slot().then(function () {
    return fetch(base + 'd/' + ent.id, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('missing');
      return r.arrayBuffer();
    }).then(function (b) { return dec(b, key); }).then(function (buf) {
      var it = { buf: buf, type: ent.type }; remember(ent.id, it); return it;
    }).then(function (it) { release(); PENDING.delete(ent.id); return it; }, function (err) { release(); PENDING.delete(ent.id); throw err; });
  });
  PENDING.set(ent.id, p);
  return p;
}
function remember(id, item) {
  CACHE.set(id, item); SIZE += item.buf.byteLength;
  while (SIZE > MAX && CACHE.size > 1) { var first = CACHE.keys().next().value; SIZE -= CACHE.get(first).buf.byteLength; CACHE.delete(first); }
}

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('message', function (e) {
  var d = e.data || {}, port = e.ports && e.ports[0];
  if (d.jwk) {
    e.waitUntil(crypto.subtle.importKey('jwk', d.jwk, { name: 'AES-CBC' }, false, ['decrypt']).then(function (k) {
      KEY = k; MAN = null; CACHE.clear(); SIZE = 0; return kset('jwk', d.jwk);
    }).then(function () { return self.clients.claim().catch(function () {}); }).then(function () { if (port) port.postMessage('ok'); }));
  } else if (d.ping) {
    // (If the key is there, take this page over, so that it can be filled in place.)
    e.waitUntil(getKey().then(function (k) {
      return (k ? self.clients.claim().catch(function () {}) : Promise.resolve()).then(function () { if (port) port.postMessage(k ? 'unlocked' : 'locked'); });
    }, function () { if (port) port.postMessage('locked'); }));
  } else if (d.lock) {
    KEY = null; MAN = null; CACHE.clear(); SIZE = 0;
    e.waitUntil(kset('jwk', undefined).then(function () { if (port) port.postMessage('ok'); }));
  }
});

self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.indexOf(base) !== 0) return;
  // A page load (also a refresh) starts from nothing: forget what was decrypted and the file list,
  // so that every refresh shows the files as they are on the server now.
  if (req.mode === 'navigate') { MAN = null; CACHE.clear(); SIZE = 0; }
  e.respondWith(handle(req, url));
});

function handle(req, url) {
  var rel = decodeURIComponent(url.pathname.slice(base.length));
  if (rel === '' || rel.slice(-1) === '/') rel += 'index.html';
  if (rel === 'sw.js' || rel === 'm.bin' || rel.indexOf('d/') === 0) return fetch(req);
  return getKey().then(function (key) {
    if (!key) return fetch(req);
    return manifest(key).then(function (man) {
      var ent = man[rel]; if (!ent) return fetch(req);
      return load(ent, key).then(function (it) { return respond(req, it); });
    });
  }).catch(function (err) {
    if (err && err.name === 'OperationError') { KEY = null; MAN = null; kset('jwk', undefined); }
    return fetch(req);
  });
}

function respond(req, it) {
  var len = it.buf.byteLength, h = { 'Content-Type': it.type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' };
  var m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (m) {
    var s = m[1] === '' ? Math.max(0, len - +m[2]) : +m[1];
    var e = m[1] === '' || m[2] === '' ? len - 1 : Math.min(+m[2], len - 1);
    h['Content-Range'] = 'bytes ' + s + '-' + e + '/' + len; h['Content-Length'] = String(e - s + 1);
    return new Response(it.buf.slice(s, e + 1), { status: 206, headers: h });
  }
  h['Content-Length'] = String(len);
  return new Response(it.buf, { status: 200, headers: h });
}
