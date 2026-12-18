import { useLayoutEffect, useState } from "react";
import { Routes, useLocation } from "react-router-dom";

// Each page comes in lightly: a veil in the colour of the page lies over it and fades away
// (the movement is the .pageVeil rule in src/animations.css).
//
// The veil is a separate element ON TOP of the page, on purpose. Fading the page itself would
// make the browser draw the whole page in a layer of its own for the time of the fade, with a
// weaker smoothing of the text: at the end every text would "switch on" at once.
function Veil() {
  const [gone, setGone] = useState(false);

  if (gone) return null;

  return <div className="pageVeil" aria-hidden="true" onAnimationEnd={() => setGone(true)} />;
}

function PageTransition({ children }) {
  const location = useLocation();

  // A new page starts from the top
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Routes location={location}>{children}</Routes>
      {/* the key makes a new veil, and so a new fade, every time the address changes */}
      <Veil key={location.pathname} />
    </>
  );
}

export default PageTransition;
