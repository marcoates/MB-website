import { useLayoutEffect, useRef, useState } from "react";
import { glideToTop } from "../animations";
import { useSteadyTap } from "./useSteadyTap";

// One open row at a time (Education, Work). On small screens the row that opens glides to the top,
// and a row open above it closes at once: animating both would make the list jump.
export function useOpenRow(isSmallScreen) {
  const [openIndex, setOpenIndex] = useState(null);
  const [instantIndex, setInstantIndex] = useState(null);
  const glide = useRef(null);
  const tap = useSteadyTap();

  const toggle = (event, index) => {
    const isClosing = isSmallScreen && index === openIndex;
    if (isSmallScreen && !isClosing) {
      const row = event.currentTarget;
      glide.current = { row, top: row.getBoundingClientRect().top };
      if (openIndex !== null && openIndex < index) setInstantIndex(openIndex);
    }
    setOpenIndex(isClosing ? null : index);
  };

  // Once the list has changed: the row goes back under the finger, then glides
  useLayoutEffect(() => {
    if (!glide.current) return;
    const { row, top } = glide.current;
    glide.current = null;
    window.scrollBy(0, row.getBoundingClientRect().top - top);
    glideToTop(row);
    setInstantIndex(null);
  }, [openIndex]);

  return { openIndex, instantIndex, toggleProps: (index) => tap((event) => toggle(event, index)) };
}
