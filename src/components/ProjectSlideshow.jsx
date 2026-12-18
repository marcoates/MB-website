import { useEffect, useRef, useState } from "react";
import { useCarousel } from "../hooks/useCarousel";
import CarouselArrows from "./CarouselArrows";
import "./ProjectSlideshow.css";

const PAUSE = 4000; // how long a picture stays on screen (ms)
const MIN_SWIPE = 40; // shorter movements of the finger are not a swipe (px)

// Slideshow of a project ("slideshow" in src/data/projects.js: a list of { image, caption }).
// It goes on by itself and stops while the pointer or the keyboard is on it.
// Arrows, dots and, on touch screens, a swipe change the picture.
function ProjectSlideshow({ slides, title }) {
  const { index: current, next, previous, goTo } = useCarousel(slides.length);
  const [isStopped, setIsStopped] = useState(false);
  const touchStart = useRef(null);

  useEffect(() => {
    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isStopped || isStill) return undefined;

    const timer = setTimeout(next, PAUSE);
    return () => clearTimeout(timer);
  }, [current, isStopped, next]);

  const handleTouchEnd = (event) => {
    const distance = event.changedTouches[0].clientX - touchStart.current;
    if (distance < -MIN_SWIPE) next();
    if (distance > MIN_SWIPE) previous();
  };

  return (
    <div
      className="projectSlideshow outlined outlineOnTop"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title}: pictures`}
      onMouseEnter={() => setIsStopped(true)}
      onMouseLeave={() => setIsStopped(false)}
      onFocus={() => setIsStopped(true)}
      onBlur={() => setIsStopped(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="projectSlideshowTrack"
        style={{ transform: `translateX(${-100 * current}%)` }}
      >
        {slides.map(({ image, caption }, index) => (
          <img
            key={caption}
            className="projectSlideshowImage"
            src={image}
            alt={caption}
            aria-hidden={index !== current}
          />
        ))}
      </div>

      <p className="projectSlideshowCaption">{slides[current].caption}</p>

      <CarouselArrows item="picture" onPrevious={previous} onNext={next} />

      <div className="projectSlideshowDots">
        {slides.map(({ caption }, index) => (
          <button
            key={caption}
            type="button"
            className="plainButton projectSlideshowDot"
            aria-label={caption}
            aria-current={index === current}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProjectSlideshow;
