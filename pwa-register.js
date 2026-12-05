(() => {
  window.__cyclieDeferredPrompt = window.__cyclieDeferredPrompt || null;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    window.__cyclieDeferredPrompt = event;
    window.dispatchEvent(new CustomEvent('cyclie:pwa-prompt-ready'));
  });

  window.addEventListener('appinstalled', () => {
    window.__cyclieDeferredPrompt = null;
    window.dispatchEvent(new CustomEvent('cyclie:pwa-installed'));
  });

  if ('serviceWorker' in navigator) {
    const registerSw = () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .catch(() => {});
    };

    if (document.readyState === 'complete') {
      registerSw();
    } else {
      window.addEventListener('load', registerSw, { once: true });
    }
  }
})();
