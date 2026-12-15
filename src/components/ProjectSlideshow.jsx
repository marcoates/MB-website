import React, { useEffect, useRef, useState } from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "./ProjectSlideshow.css";

const PAUSE = 4000; // how long a picture stays on screen, in milliseconds

// Slideshow of a project ("slideshow" in projects.js: a list of { image, caption }).
// It goes on by itself and stops while the pointer or the keyboard is on it.
// Arrows, dots and, on touch screens, a swipe change the picture.
function ProjectSlideshow({ slides, title }) {
  const [current, setCurrent] = useState(0);
  const [stopped, setStopped] = useState(false);
  const touchStart = useRef(null);
  const count = slides.length;

  const go = (step) => setCurrent((index) => (index + step + count) % count);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (stopped || still) return undefined;

    const timer = setTimeout(
      () => setCurrent((index) => (index + 1) % count),
      PAUSE
    );
    return () => clearTimeout(timer);
  }, [current, stopped, count]);

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(distance) > 40) go(distance < 0 ? 1 : -1);
  };

  return (
    <div
      className="projectSlideshow"
      role="group"
      aria-roledescription="carousel"
      aria-label={title + ": pictures"}
      onMouseEnter={() => setStopped(true)}
      onMouseLeave={() => setStopped(false)}
      onFocus={() => setStopped(true)}
      onBlur={() => setStopped(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="projectSlideshowTrack"
        style={{ transform: `translateX(${-100 * current}%)` }}
      >
        {slides.map((slide, index) => (
          <img
            key={index}
            className="projectSlideshowImage"
            src={slide.image}
            alt={slide.caption}
            aria-hidden={index !== current}
          />
        ))}
      </div>

      <p className="projectSlideshowCaption">{slides[current].caption}</p>

      <button
        type="button"
        className="projectSlideshowArrow projectSlideshowArrowLeft pressable"
        aria-label="Previous picture"
        onClick={() => go(-1)}
      >
        <ArrowForwardIosIcon fontSize="small" />
      </button>
      <button
        type="button"
        className="projectSlideshowArrow projectSlideshowArrowRight pressable"
        aria-label="Next picture"
        onClick={() => go(1)}
      >
        <ArrowForwardIosIcon fontSize="small" />
      </button>

      <div className="projectSlideshowDots">
        {slides.map((slide, index) => (
          <button
            type="button"
            key={index}
            className={
              "projectSlideshowDot" +
              (index === current ? " projectSlideshowDotActive" : "")
            }
            aria-label={slide.caption}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default ProjectSlideshow;
