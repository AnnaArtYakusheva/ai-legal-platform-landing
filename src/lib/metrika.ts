export const YANDEX_METRIKA_COUNTER_ID = 111823671;

type YandexMetrikaMethod = (
  counterId: number,
  method: 'init',
  options: {
    webvisor: boolean;
    clickmap: boolean;
    accurateTrackBounce: boolean;
    trackLinks: boolean;
  }
) => void;

interface YandexMetrikaQueue extends YandexMetrikaMethod {
  a?: unknown[];
  l?: number;
}

declare global {
  interface Window {
    ym?: YandexMetrikaQueue;
  }
}

const SCRIPT_ID = 'yandex-metrika-tag';
let initRequested = false;

function ensureYmQueue() {
  if (window.ym) {
    return;
  }

  const queue = function (...args: Parameters<YandexMetrikaMethod>) {
    queue.a = queue.a || [];
    queue.a.push(args);
  } as YandexMetrikaQueue;

  queue.l = Date.now();
  window.ym = queue;
}

export function loadYandexMetrika() {
  if (typeof window === 'undefined' || typeof document === 'undefined' || initRequested) {
    return;
  }

  initRequested = true;
  ensureYmQueue();

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://mc.yandex.ru/metrika/tag.js?id=${YANDEX_METRIKA_COUNTER_ID}`;
    document.head.appendChild(script);
  }

  window.ym?.(YANDEX_METRIKA_COUNTER_ID, 'init', {
    webvisor: true,
    clickmap: true,
    accurateTrackBounce: true,
    trackLinks: true,
  });
}
