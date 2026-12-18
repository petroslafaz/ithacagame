// Sample presented game frames with the raw animation timestamp. Simulation
// time is capped for movement and would overstate FPS on slower phones.
export function frameCounter(button: HTMLElement, display: HTMLElement) {
  const key = "ithaca-show-fps";
  let enabled = false,
    start: number | undefined,
    count = 0;
  try {
    enabled = localStorage.getItem(key) === "1";
  } catch {}
  function reset() {
    start = undefined;
    count = 0;
    display.textContent = "— FPS";
  }
  function sync() {
    reset();
    display.hidden = !enabled;
    button.setAttribute("aria-pressed", String(enabled));
    button.textContent = "Show frame rate · " + (enabled ? "On" : "Off");
  }
  sync();
  button.onclick = () => {
    enabled = !enabled;
    sync();
    try {
      localStorage.setItem(key, enabled ? "1" : "0");
    } catch {}
  };
  document.addEventListener("visibilitychange", reset);
  return (now: number, paused: boolean) => {
    if (!enabled) return;
    if (paused || document.hidden) {
      if (start !== undefined) reset();
      return;
    }
    if (start === undefined) {
      start = now;
      return;
    }
    count++;
    const elapsed = now - start;
    if (elapsed >= 600) {
      display.textContent = Math.round((count * 1000) / elapsed) + " FPS";
      start = now;
      count = 0;
    }
  };
}
