/* 📜 매일국어 전용 서비스 워커
 * 범위(scope): /daily-korean/  — 2026-12-12 독립 앱 배포
 *
 * 원칙
 *  - 앱 껍데기(HTML·지문 데이터·그림 스크립트·설치 스크립트·아이콘)만 담아 둔다.
 *  - 온라인이면 항상 네트워크에서 새 파일을 받고(Network-First), 오프라인일 때만
 *    마지막으로 본 화면을 보여 준다. 그래서 지문을 고쳐도 폰에서 옛 화면에
 *    묶이는 일이 없다.
 *  - 같은 출처(seyeonac4-cell.github.io)의 다른 경로(/pokemon-quest/ 등)는 절대
 *    가로채지 않는다.
 */
const CACHE_NAME = 'daily-korean-shell-v10';   /* v10: 2026-12-19 매일국어 완료 시 웁스튜브 보너스 +10분(oopsBonus/korean) 기록 */

/* 오프라인에서도 '앱이 열리게' 하는 최소 껍데기 — 전부 상대경로(sw.js 위치 기준) */
const SHELL_FILES = [
  './',
  './index.html',
  './daily-korean-data.js',
  './daily-korean-art.js',
  './study-key.js',
  './pwa-install.js',
  './live-watch.js',
  './manifest.json',
  './favicon.ico',
  './assets/daily-korean/hanji-han.png',
  './assets/daily-korean/dk-icon-180.png',
  './assets/daily-korean/dk-icon-192.png',
  './assets/daily-korean/dk-icon-512.png',
  './assets/daily-korean/dk-icon-512-maskable.png',
  /* 낱말 삽화 72장 (256×256 webp, 약 1MB) */
  './assets/daily-korean/art/h01-1.webp',
  './assets/daily-korean/art/h01-2.webp',
  './assets/daily-korean/art/h01-3.webp',
  './assets/daily-korean/art/h02-1.webp',
  './assets/daily-korean/art/h02-2.webp',
  './assets/daily-korean/art/h02-3.webp',
  './assets/daily-korean/art/h03-1.webp',
  './assets/daily-korean/art/h03-2.webp',
  './assets/daily-korean/art/h03-3.webp',
  './assets/daily-korean/art/h04-1.webp',
  './assets/daily-korean/art/h04-2.webp',
  './assets/daily-korean/art/h04-3.webp',
  './assets/daily-korean/art/h05-1.webp',
  './assets/daily-korean/art/h05-2.webp',
  './assets/daily-korean/art/h05-3.webp',
  './assets/daily-korean/art/h06-1.webp',
  './assets/daily-korean/art/h06-2.webp',
  './assets/daily-korean/art/h06-3.webp',
  './assets/daily-korean/art/h07-1.webp',
  './assets/daily-korean/art/h07-2.webp',
  './assets/daily-korean/art/h07-3.webp',
  './assets/daily-korean/art/h08-1.webp',
  './assets/daily-korean/art/h08-2.webp',
  './assets/daily-korean/art/h08-3.webp',
  './assets/daily-korean/art/y01-1.webp',
  './assets/daily-korean/art/y01-2.webp',
  './assets/daily-korean/art/y01-3.webp',
  './assets/daily-korean/art/y01-4.webp',
  './assets/daily-korean/art/y02-1.webp',
  './assets/daily-korean/art/y02-2.webp',
  './assets/daily-korean/art/y02-3.webp',
  './assets/daily-korean/art/y02-4.webp',
  './assets/daily-korean/art/y03-1.webp',
  './assets/daily-korean/art/y03-2.webp',
  './assets/daily-korean/art/y03-3.webp',
  './assets/daily-korean/art/y03-4.webp',
  './assets/daily-korean/art/y04-1.webp',
  './assets/daily-korean/art/y04-2.webp',
  './assets/daily-korean/art/y04-3.webp',
  './assets/daily-korean/art/y04-4.webp',
  './assets/daily-korean/art/y05-1.webp',
  './assets/daily-korean/art/y05-2.webp',
  './assets/daily-korean/art/y05-3.webp',
  './assets/daily-korean/art/y05-4.webp',
  './assets/daily-korean/art/y06-1.webp',
  './assets/daily-korean/art/y06-2.webp',
  './assets/daily-korean/art/y06-3.webp',
  './assets/daily-korean/art/y06-4.webp',
  './assets/daily-korean/art/y07-1.webp',
  './assets/daily-korean/art/y07-2.webp',
  './assets/daily-korean/art/y07-3.webp',
  './assets/daily-korean/art/y07-4.webp',
  './assets/daily-korean/art/y08-1.webp',
  './assets/daily-korean/art/y08-2.webp',
  './assets/daily-korean/art/y08-3.webp',
  './assets/daily-korean/art/y08-4.webp',
  './assets/daily-korean/art/y09-1.webp',
  './assets/daily-korean/art/y09-2.webp',
  './assets/daily-korean/art/y09-3.webp',
  './assets/daily-korean/art/y09-4.webp',
  './assets/daily-korean/art/y10-1.webp',
  './assets/daily-korean/art/y10-2.webp',
  './assets/daily-korean/art/y10-3.webp',
  './assets/daily-korean/art/y10-4.webp',
  './assets/daily-korean/art/y11-1.webp',
  './assets/daily-korean/art/y11-2.webp',
  './assets/daily-korean/art/y11-3.webp',
  './assets/daily-korean/art/y11-4.webp',
  './assets/daily-korean/art/y12-1.webp',
  './assets/daily-korean/art/y12-2.webp',
  './assets/daily-korean/art/y12-3.webp',
  './assets/daily-korean/art/y12-4.webp'
];

const BASE = new URL('./', self.location).pathname;            // '/daily-korean/'
const SHELL_URLS = SHELL_FILES.map(function (p) { return new URL(p, self.location).href; });
const SHELL_PATHS = {};
SHELL_URLS.forEach(function (u) { SHELL_PATHS[new URL(u).pathname] = u; });

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      // 하나가 실패해도 설치는 끝나게 파일별로 담는다
      return Promise.all(SHELL_URLS.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (n) {
        if (n !== CACHE_NAME && n.indexOf('daily-korean-shell-') === 0) return caches.delete(n);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;        // 폰트·Firebase 등 외부는 손대지 않는다
  if (url.pathname.indexOf(BASE) !== 0) return;           // /daily-korean/ 밖(다른 앱)은 그대로 네트워크

  const isDoc = req.mode === 'navigate' || req.destination === 'document';
  const canon = SHELL_PATHS[url.pathname];
  if (isDoc) { event.respondWith(networkFirst(req, SHELL_PATHS[BASE] || SHELL_URLS[1])); return; }
  if (!canon) return;
  event.respondWith(networkFirst(req, canon));
});

/* 네트워크 우선 + 실패 시 캐시 폴백 (쿼리 스트링은 무시) */
function networkFirst(req, canonUrl) {
  return caches.open(CACHE_NAME).then(function (cache) {
    return fetch(req).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        cache.put(canonUrl, copy).catch(function () {});
      }
      return res;
    }).catch(function () {
      return cache.match(canonUrl, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        return cache.match(req, { ignoreSearch: true }).then(function (hit2) {
          if (hit2) return hit2;
          return offlineResponse(req);
        });
      });
    });
  });
}

function offlineResponse(req) {
  const isDoc = req.mode === 'navigate' || req.destination === 'document';
  if (isDoc) {
    return new Response(
      '<!doctype html><html lang="ko"><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>오프라인 · 매일국어</title><body style="margin:0;display:grid;place-items:center;min-height:100vh;' +
      'font-family:system-ui,\'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif;background:#F0E6D5;color:#202A32;text-align:center">' +
      '<div><div style="font-size:44px">📴</div><p style="font-size:18px;font-weight:800;margin:12px 0 6px">인터넷이 없어요</p>' +
      '<p style="font-size:14px;color:#4B5860;margin:0;line-height:1.6">매일국어는 처음 한 번만 열면<br>' +
      '와이파이 없이도 열려요. 와이파이나 데이터를 켜고 다시 열어 주세요.</p></div></body></html>',
      { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
  return new Response('offline', { status: 504, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
