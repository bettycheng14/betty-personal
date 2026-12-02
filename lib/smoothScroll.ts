/**
 * Eased page scrolling for in-page navigation (side menu, back to top).
 * The browser's own smooth scroll is short and fast; this one glides for
 * 500–1000ms depending on distance. With "reduce motion" on, it jumps.
 */

let frame = 0;
const STOP_EVENTS = ["wheel", "touchstart", "keydown"] as const;

/** Ends the running glide and removes every listener it added. */
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  for (const type of STOP_EVENTS) window.removeEventListener(type, stop);
}

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scrolls the window to `top` (px). Cancels any glide already running. */
export function glideTo(top: number) {
  stop();
  const start = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const end = Math.max(0, Math.min(top, max));
  const distance = end - start;
  if (prefersReducedMotion() || Math.abs(distance) < 2) {
    window.scrollTo({ top: end, behavior: "instant" });
    return;
  }
  const duration = Math.min(1000, Math.max(500, 450 + Math.abs(distance) * 0.15));
  const t0 = performance.now();
  // A user scroll (wheel/touch/keys) takes over from the glide.
  for (const type of STOP_EVENTS) window.addEventListener(type, stop, { passive: true });
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / duration);
    window.scrollTo({ top: start + distance * easeInOutCubic(t), behavior: "instant" });
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  frame = requestAnimationFrame(step);
}

/**
 * Glides to an element (respecting its scroll-margin-top), updates the URL
 * hash, and moves keyboard focus there without a second jump.
 */
export function glideToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  glideTo(el.getBoundingClientRect().top + window.scrollY - margin);
  history.pushState(null, "", `#${id}`);
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
