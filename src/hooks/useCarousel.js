import { useCallback, useState } from "react";

// A position that goes round a list; "isGoingBack" tells the animations which side to come in from.
export function useCarousel(length) {
  const [index, setIndex] = useState(0);
  const [isGoingBack, setIsGoingBack] = useState(false);

  const next = useCallback(() => {
    setIsGoingBack(false);
    setIndex((current) => (current + 1) % length);
  }, [length]);

  const previous = useCallback(() => {
    setIsGoingBack(true);
    setIndex((current) => (current - 1 + length) % length);
  }, [length]);

  return { index, isGoingBack, next, previous, goTo: setIndex };
}
