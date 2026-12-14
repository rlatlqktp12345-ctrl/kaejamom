// 홈 화면 추가(앱 설치)를 위한 서비스 워커
// 저장(캐시)은 하지 않고 항상 인터넷에서 최신 내용을 가져옵니다.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request));
});
