import { useRef } from "react";

// A tap counts only on the element where it started: rows move while a list opens, so a finger can
// come down on one row and lift on another. Clicks from the keyboard (detail 0) always count.
export function useSteadyTap() {
  const pressed = useRef(null);

  return (onTap) => ({
    onPointerDown: (event) => {
      pressed.current = event.currentTarget;
    },
    onClick: (event) => {
      const hasSlipped =
        event.detail > 0 && pressed.current && pressed.current !== event.currentTarget;
      pressed.current = null;
      if (!hasSlipped) onTap(event);
    },
  });
}
