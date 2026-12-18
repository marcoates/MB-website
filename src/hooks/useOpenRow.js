import { useLayoutEffect, useRef, useState } from "react";
import { glideToTop } from "../animations";
import { useSteadyTap } from "./useSteadyTap";

// A list where one row at a time opens (Education, Work). On small screens the details open inside the
// list and a second tap closes them; the row that opens glides to the top of the page. A row open ABOVE
// it closes at once, without the movement: closing it in time with the glide made the list jump.
// "rowOf" says which element glides, starting from the button that was pressed.
export function useOpenRow(isSmallScreen, rowOf = (button) => button) {
  const [openIndex, setOpenIndex] = useState(null);
  const [instantIndex, setInstantIndex] = useState(null);
  const glide = useRef(null);
  const tap = useSteadyTap();

  const toggle = (event, index) => {
    const isClosing = isSmallScreen && index === openIndex;
    if (isSmallScreen && !isClosing) {
      const row = rowOf(event.currentTarget);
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
