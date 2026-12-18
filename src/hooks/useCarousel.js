import { useCallback, useState } from "react";

// A position in a list that goes round: after the last item comes the first, and the other way round.
// "isGoingBack" tells the animations from which side the new item comes in.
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
