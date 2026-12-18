import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

// The theme lives on <html data-theme="light|dark">. The first value is set by the
// small script in public/index.html, before the page is painted: saved choice
// first, otherwise the system preference. All the colours are in styles.css.

const STORAGE_KEY = "theme";
const listeners = new Set();

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch (error) {
    return null;
  }
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function setTheme(theme) {
  const root = document.documentElement;
  // Many elements have a CSS transition on their colours: switched off for a moment,
  // so the whole page changes at once instead of fading piece by piece.
  root.setAttribute("data-theme-switching", "");
  root.setAttribute("data-theme", theme);
  listeners.forEach((listener) => listener());
  window.setTimeout(() => root.removeAttribute("data-theme-switching"), 120);
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Until the visitor picks a theme, follow the system when it changes.
if (typeof window !== "undefined" && window.matchMedia) {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const followSystem = (event) => {
    if (!readSavedTheme()) setTheme(event.matches ? "dark" : "light");
  };
  if (system.addEventListener) system.addEventListener("change", followSystem);
  else if (system.addListener) system.addListener(followSystem);
}

// Every component that calls useTheme() is redrawn when the theme changes.
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, currentTheme);

  useEffect(() => {
    // Mobile browsers colour their toolbar with the header colour.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta)
      meta.setAttribute(
        "content",
        getComputedStyle(document.documentElement).getPropertyValue("--headerBg").trim(),
      );
  }, [theme]);

  const toggleTheme = useCallback((event) => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    const commit = () => {
      setTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        // Private mode: the choice simply lasts for this visit.
      }
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reducedMotion) {
      commit();
      return;
    }

    // The new theme opens as a circle from the button that was pressed.
    const button =
      event && event.currentTarget ? event.currentTarget.getBoundingClientRect() : null;
    const x = button ? button.left + button.width / 2 : window.innerWidth / 2;
    const y = button ? button.top + button.height / 2 : 0;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => flushSync(commit));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 500, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  }, []);

  return { theme, toggleTheme };
}

/* Pictures that have a version for each theme (the mascot animations).
   The dark ones are named <Name>.dark.png: same drawing, with a light line around it. */

const loaded = new Set(); // addresses the browser has already downloaded
const onPage = new Set(); // the light/dark pairs shown at the moment

function load(src, onDone) {
  if (loaded.has(src)) {
    if (onDone) onDone();
    return;
  }
  const image = new Image();
  image.onload = image.onerror = () => {
    loaded.add(src);
    if (onDone) onDone();
  };
  image.src = src;
}

// Returns the picture to show for the current theme. When the theme is switched,
// the picture of the old theme stays in place until the new one has been downloaded.
export function useThemedImage(light, dark) {
  const { theme } = useTheme();
  const wanted = theme === "dark" ? dark : light;
  const [shown, setShown] = useState(wanted);

  useEffect(() => {
    const pair = { light, dark };
    onPage.add(pair);
    return () => onPage.delete(pair);
  }, [light, dark]);

  useEffect(() => {
    if (wanted === shown) return undefined;
    let cancelled = false;
    load(wanted, () => {
      if (!cancelled) setShown(wanted);
    });
    return () => {
      cancelled = true;
    };
  }, [wanted, shown]);

  return loaded.has(wanted) ? wanted : shown;
}

// Downloads in advance the pictures of the other theme. The theme button calls it
// when the pointer gets near, so the switch finds them ready.
export function preloadOtherTheme() {
  const other = currentTheme() === "dark" ? "light" : "dark";
  onPage.forEach((pair) => load(pair[other]));
}
