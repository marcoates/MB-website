import { useRef } from "react";

// While a list opens on a small screen its rows move, so a finger can come down on one row and lift on
// another: the browser would send the tap to the second one and open it. A tap counts only on the element
// where it started. Taps from the keyboard (detail 0) always count.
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
