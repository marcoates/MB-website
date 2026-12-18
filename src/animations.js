import { animate } from "framer-motion";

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

// Small screens: a row opens while the one that was open, perhaps above it, closes. The page follows the
// two movements, so the row goes softly towards the top instead of being dragged off the screen.
export function glideToTop(row) {
  const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const glide = animate(row.getBoundingClientRect().top, TOP, {
    ...soft,
    duration: isStill ? 0 : soft.duration,
    onUpdate: (top) => window.scrollBy(0, row.getBoundingClientRect().top - top),
  });

  // the visitor who scrolls takes over
  const stop = () => glide.stop();
  window.addEventListener("wheel", stop, { once: true, passive: true });
  window.addEventListener("touchstart", stop, { once: true, passive: true });
}
