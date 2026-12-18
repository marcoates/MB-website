import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

// The theme is the data-theme attribute of <html>. The script in public/index.html sets it before
// the first paint: the saved choice, otherwise the system preference.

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
  // pauses the colour transitions, so the whole page switches at once
  root.setAttribute("data-theme-switching", "");
  root.setAttribute("data-theme", theme);
  listeners.forEach((listener) => listener());
  window.setTimeout(() => root.removeAttribute("data-theme-switching"), 120);
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

if (typeof window !== "undefined" && window.matchMedia) {
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const followSystem = (event) => {
    if (!readSavedTheme()) setTheme(event.matches ? "dark" : "light");
  };
  if (system.addEventListener) system.addEventListener("change", followSystem);
  else if (system.addListener) system.addListener(followSystem);
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, currentTheme);

  useEffect(() => {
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
        // storage blocked (private mode): the choice lasts for this visit only
      }
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reducedMotion) {
      commit();
      return;
    }

    // the new theme opens as a circle from the pressed button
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

// Pictures with a light and a dark version (<Name>.dark.png, with a light outline).

const loaded = new Set();
const onPage = new Set(); // light/dark pairs currently shown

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

// After a theme switch, the old picture stays until the new one has loaded.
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

export function preloadOtherTheme() {
  const other = currentTheme() === "dark" ? "light" : "dark";
  onPage.forEach((pair) => load(pair[other]));
}
