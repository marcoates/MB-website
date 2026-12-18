// The motion of the website made with framer-motion (the one made with CSS is in animations.css).
// The same idea everywhere: what arrives moves a short way and settles softly, what leaves makes room at
// once, and the mascot has a small bounce.

export const soft = { duration: 0.5, ease: [0.22, 1, 0.36, 1] };
export const bouncy = { type: "spring", duration: 0.8, bounce: 0.4 };
const leaving = { duration: 0.12, ease: "easeOut" };

// What comes in while the page scrolls does it once, not every time it is seen again.
export const once = { once: true };

// The details of a step (Education) or of a job (Work): first the card...
export const cardIn = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: soft },
  gone: { opacity: 0, transition: leaving },
};

// ...then its picture fades in, rising a little with a small bounce. Its size never changes.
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

// A card of a carousel comes from the side of the arrow that was pressed.
export function slideIn(isGoingBack) {
  return {
    initial: { opacity: 0, x: isGoingBack ? -30 : 30 },
    animate: { opacity: 1, x: 0, transition: soft },
    exit: { opacity: 0, transition: leaving },
  };
}

const TOP = 78; // the height of the header, with its line (px)
let endGlide = null; // ends the glide under way, if any

// Small screens: the row that opens goes up, right under the header. The browser scrolls the page with its
// own smooth scrolling, as the first version of the site did: a script that moved the page at every frame
// while the list changed height ran late on real phones, and the list shook. Until the page stops the
// header stays (event "glide", see Header) and the browser does not shift the page on its own (class
// isGliding, see animations.css).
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
  // "scrollend" also comes from the small jump that put the row back under the finger (useOpenRow)
  const endIfArrived = () => {
    if (Math.abs(row.getBoundingClientRect().top - TOP) < 2) end();
  };

  endGlide = end;
  root.classList.add("isGliding");
  window.dispatchEvent(new CustomEvent("glide", { detail: true }));
  row.style.scrollMarginTop = `${TOP}px`;
  row.scrollIntoView({ behavior: isStill ? "auto" : "smooth", block: "start" });
  window.addEventListener("scrollend", endIfArrived);
  timer = setTimeout(end, 1000); // without "scrollend", or when the page cannot bring the row that far up
}
