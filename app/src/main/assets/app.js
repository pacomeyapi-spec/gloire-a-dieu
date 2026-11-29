/* Enregistrement du service worker - uniquement sur le web (pas dans l'APK) */
(function () {
  if (location.protocol.indexOf('http') !== 0) return;
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
})();
