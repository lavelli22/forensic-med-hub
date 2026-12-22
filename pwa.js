// Modo offline da versão publicada fora do Claude.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Modo offline indisponível', e));
navigator.storage?.persist?.().catch(() => {});
