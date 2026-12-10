export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts a number element from the value it shows to `to` (600 ms, ease-out cubic). */
export function countTo(el: HTMLElement, to: number, format: (n: number) => string) {
  const from = Number(el.dataset.v ?? to);
  el.dataset.v = String(to);
  if (reducedMotion() || from === to) {
    el.textContent = format(to);
    return;
  }
  const t0 = performance.now();
  const step = (t: number) => {
    if (Number(el.dataset.v) !== to) return;
    const k = Math.min(1, (t - t0) / 600);
    el.textContent = format(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Arrow-key movement inside a radiogroup / tablist. */
export function arrowNav(e: React.KeyboardEvent, count: number, i: number, go: (n: number) => void) {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!d) return;
  e.preventDefault();
  go((i + d + count) % count);
}

export const AV = ["", " av--a", " av--l", " av--r"];
