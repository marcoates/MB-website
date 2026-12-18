import { useEffect, useState } from "react";
import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
import MenuIcon from "@mui/icons-material/Menu";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ContactPopup from "./ContactPopup";
import ThemeToggle from "./ThemeToggle";
import "./Header.css";

const PAGES = [
  { title: "HOME", path: "/" },
  { title: "ABOUT ME", path: "/about-me" },
];

// The items of the menu for small screens come in one after the other.
const menuAnimation = {
  hidden: { y: -150, opacity: 0, transition: { ease: "easeIn" } },
  show: {
    y: 0,
    opacity: 1,
    transition: { ease: "easeOut", duration: 0.3, delayChildren: 0.1, staggerChildren: 0.08 },
  },
};

const menuItemAnimation = {
  hidden: { opacity: 0, y: -8 },
  show: { opacity: 0.9, y: 0, transition: { ease: "easeOut", duration: 0.25 } },
};

const ALWAYS_VISIBLE = 80; // near the top of the page the header never leaves (px)
const MIN_SCROLL = 15; // smaller movements are ignored (px)

// The header leaves when the page goes down and comes back when it goes up.
function useIsHeaderVisible() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastY = 0;
    let frame = null;
    let isHeld = false; // an open row is gliding to the top of the page: it ends right under the header

    const handleScroll = () => {
      if (frame || isHeld) return;

      frame = requestAnimationFrame(() => {
        frame = null;
        if (isHeld) return;
        const y = window.scrollY;
        if (y < ALWAYS_VISIBLE || y < lastY - MIN_SCROLL) setIsVisible(true);
        else if (y > lastY + MIN_SCROLL) setIsVisible(false);
        lastY = y;
      });
    };

    // see glideToTop in animations.js
    const handleGlide = (event) => {
      isHeld = event.detail;
      lastY = window.scrollY;
      if (isHeld) setIsVisible(true);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("glide", handleGlide);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("glide", handleGlide);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return isVisible;
}

function scrollToPortfolio() {
  document.getElementById("portfolio").scrollIntoView({ behavior: "smooth", block: "start" });
}

function Header() {
  const isVisible = useIsHeaderVisible();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // When the header leaves, the menu closes with it
  useEffect(() => {
    if (!isVisible) setIsMenuOpen(false);
  }, [isVisible]);

  return (
    <>
      <header className={isVisible ? "header" : "header header--hidden"}>
        <div className="headerContent">
          <img
            className="headerLogo"
            src={require("../assets/Stondato.png")}
            alt="Marco Braggion"
          />

          <ul className="headerMenu">
            {PAGES.map(({ title, path }) => (
              <li key={path}>
                <Link to={path}>{title}</Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="plainButton portfolioButton"
                onClick={scrollToPortfolio}
              >
                <KeyboardDoubleArrowDownIcon fontSize="small" className="portfolioButtonIcon" />
                PORTFOLIO
              </button>
            </li>
          </ul>

          <ContactPopup />

          <div className="headerButtons">
            <ThemeToggle />
            <button
              type="button"
              className="plainButton menuButton"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div className={isMenuOpen ? "smallMenu smallMenu--open" : "smallMenu"}>
        <motion.ul
          variants={menuAnimation}
          initial="hidden"
          animate={isMenuOpen ? "show" : "hidden"}
        >
          {PAGES.map(({ title, path }) => (
            <motion.li key={path} variants={menuItemAnimation}>
              <Link to={path} onClick={() => setIsMenuOpen(false)}>
                {title}
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </>
  );
}

export default Header;
