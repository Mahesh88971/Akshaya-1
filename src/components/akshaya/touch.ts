/** Places with moving water of their own answer a touch themselves. */
const WATER = ".hero, .finale, .opening";
const MOST = 10;

/**
 * Leaves soft rings of water under a finger as it taps or moves, on every page.
 * This is the touch screen's answer to the pointer effects on a computer.
 */
export function followTouch(): () => void {
  const pool = document.createElement("div");
  pool.className = "touch-water";
  pool.setAttribute("aria-hidden", "true");
  document.body.append(pool);
  let x = 0;
  let y = 0;

  const ring = (finger: Touch | PointerEvent | undefined, tap: boolean) => {
    if (!finger) return;
    if (!tap && Math.hypot(finger.clientX - x, finger.clientY - y) < 44) return;
    x = finger.clientX;
    y = finger.clientY;
    if (finger.target instanceof Element && finger.target.closest(WATER)) return;
    if (pool.childElementCount >= MOST) pool.firstElementChild?.remove();
    const drop = document.createElement("i");
    if (tap) drop.className = "is-tap";
    drop.style.left = `${x}px`;
    drop.style.top = `${y}px`;
    drop.addEventListener("animationend", (event) => {
      if (event.target === drop && !event.pseudoElement) drop.remove();
    });
    pool.append(drop);
  };
  const onStart = (event: TouchEvent) => ring(event.touches[0], true);
  const onMove = (event: TouchEvent) => ring(event.touches[0], false);
  // A phone preview on a computer has a mouse where the finger would be.
  const preview = window.matchMedia("(hover: none)").matches;
  const onMouse = (event: PointerEvent) => {
    if (preview && event.pointerType === "mouse") ring(event, event.type === "pointerdown");
  };
  document.addEventListener("pointerdown", onMouse);
  document.addEventListener("pointermove", onMouse);
  document.addEventListener("touchstart", onStart, { passive: true });
  document.addEventListener("touchmove", onMove, { passive: true });
  return () => {
    document.removeEventListener("pointerdown", onMouse);
    document.removeEventListener("pointermove", onMouse);
    document.removeEventListener("touchstart", onStart);
    document.removeEventListener("touchmove", onMove);
    pool.remove();
  };
}
