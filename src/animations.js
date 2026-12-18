// The shared framer-motion settings (the CSS animations are in animations.css).

export const soft = { duration: 0.5, ease: [0.22, 1, 0.36, 1] };
export const bouncy = { type: "spring", duration: 0.8, bounce: 0.4 };
const leaving = { duration: 0.12, ease: "easeOut" };

export const once = { once: true };

export const cardIn = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: soft },
  gone: { opacity: 0, transition: leaving },
};

export const popUp = {
  hidden: { opacity: 0, y: "25%" },
  shown: {
    opacity: 1,
    y: "0%",
    transition: {
      y: { ...bouncy, delay: 0.15 },
      opacity: { duration: 0.45, ease: "easeOut", delay: 0.15 },
    },
  },
  gone: { opacity: 0, transition: leaving },
};

export function slideIn(isGoingBack) {
  return {
    initial: { opacity: 0, x: isGoingBack ? -30 : 30 },
    animate: { opacity: 1, x: 0, transition: soft },
    exit: { opacity: 0, transition: leaving },
  };
}

const TOP = 78; // the height of the header, with its line (px)
let endGlide = null;

// Scrolls an opened row up to the header with native smooth scrolling: a per-frame script lags on
// phones. Until it stops, the header stays ("glide" event) and scroll anchoring is off (isGliding).
export function glideToTop(row) {
  if (endGlide) endGlide();

  const root = document.documentElement;
  const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;

  const end = () => {
    clearTimeout(timer);
    window.removeEventListener("scrollend", endIfArrived);
    root.classList.remove("isGliding");
    window.dispatchEvent(new CustomEvent("glide", { detail: false }));
    if (endGlide === end) endGlide = null;
  };
  // "scrollend" also follows the scrollBy of useOpenRow: end only once the row has arrived
  const endIfArrived = () => {
    if (Math.abs(row.getBoundingClientRect().top - TOP) < 2) end();
  };

  endGlide = end;
  root.classList.add("isGliding");
  window.dispatchEvent(new CustomEvent("glide", { detail: true }));
  row.style.scrollMarginTop = `${TOP}px`;
  row.scrollIntoView({ behavior: isStill ? "auto" : "smooth", block: "start" });
  window.addEventListener("scrollend", endIfArrived);
  timer = setTimeout(end, 1000); // no "scrollend" support, or the row cannot reach the top
}
