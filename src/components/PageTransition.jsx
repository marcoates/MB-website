import { useLayoutEffect, useState } from "react";
import { Routes, useLocation } from "react-router-dom";

// A veil in the page colour fades out over each new page (.pageVeil in animations.css). It lies on
// top on purpose: fading the page itself would draw its text with a weaker smoothing until the end.
function Veil() {
  const [gone, setGone] = useState(false);

  if (gone) return null;

  return <div className="pageVeil" aria-hidden="true" onAnimationEnd={() => setGone(true)} />;
}

function PageTransition({ children }) {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Routes location={location}>{children}</Routes>
      {/* a new key, so a new veil and a new fade, at every address */}
      <Veil key={location.pathname} />
    </>
  );
}

export default PageTransition;
