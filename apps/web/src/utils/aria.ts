/**
 * A11y helpers: live region, announce (stub).
 */

export function getAriaLiveRegion(): HTMLElement | null {
  let el = document.getElementById("aria-live-region");
  if (!el) {
    el = document.createElement("div");
    el.id = "aria-live-region";
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-atomic", "true");
    el.className = "sr-only";
    document.body.appendChild(el);
  }
  return el;
}

export function announce(message: string): void {
  const el = getAriaLiveRegion();
  if (el) {
    el.textContent = message;
  }
}
