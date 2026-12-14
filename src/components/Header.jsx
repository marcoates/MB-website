import React, { useState, useEffect, useRef } from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import Modal from "./Modal";
import ThemeToggle from "./ThemeToggle";
import KeyboardDoubleArrowDownIcon from '@mui/icons-material/KeyboardDoubleArrowDown';

function Header() {

  const [click, clickSet] = useState(false);
  const [show, setShow] = useState(true);

  const lastScrollYRef = useRef(0);
  const showRef = useRef(true);
  const rafIdRef = useRef(null);

  const isSmallScreen = useMediaQuery("(max-width:600px)");

  const menuItems = [
    {
      id: 1,
      title: "HOME",
      href: "/",
    },
    {
      id: 2,
      title: "ABOUT ME",
      href: "/about-me",
    },
  ];

  const containerAnimation = {
    hidden: {
      y: -150,
      opacity: 0,
      transition: { ease: "easeIn" }
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        ease: "easeOut",
        duration: 0.3,
        delayChildren: 0.1,
        staggerChildren: 0.08
      },
    },
  };

  // The items of the responsive menu come in one after the other.
  // 0.9 is the opacity they have in Header.css.
  const itemAnimation = {
    hidden: { opacity: 0, y: -8 },
    show: {
      opacity: 0.9,
      y: 0,
      transition: { ease: "easeOut", duration: 0.25 },
    },
  };

  function clickUpdate() {
    clickSet(click ? false : true);
  }

  const scroll = () => {
    const section = document.querySelector( '#portfolio' );
    section.scrollIntoView( { behavior: 'smooth', block: 'start' } );
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const HIDE_OFFSET = 80; // px di scroll prima di poter nascondere
    const DELTA = 15;        // soglia di movimento per cambiare stato

    const handleScroll = () => {
      if (rafIdRef.current) return;

      rafIdRef.current = requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const lastY = lastScrollYRef.current;
        const delta = currentY - lastY;

        let nextShow = showRef.current;

        if (currentY < HIDE_OFFSET) {
          nextShow = true;
        } else if (delta > DELTA) {
          nextShow = false; // scroll down
          clickSet(false);
        } else if (delta < -DELTA) {
          nextShow = true; // scroll up
        }

        if (nextShow !== showRef.current) {
          showRef.current = nextShow;
          setShow(nextShow);
        }

        lastScrollYRef.current = currentY;
        rafIdRef.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  return (
    <>
      <header className={`header ${show ? "header--show" : "header--hide"}`}>
      <div className="headerContentContainer">
        <img alt="logo" src={require("../assets/Stondato.png")}></img>

        <ul>
          {menuItems.map((items, index) => (
            <li key={index} className="menuItem">
              <Link to={items.href} >{items.title}</Link>
            </li>
          ))}
          <li className="menuItemPortfolio"  onClick={scroll}>
              <KeyboardDoubleArrowDownIcon fontSize="small" className="menuItemPortfolioIcon"/>
              <span >PORTFOLIO</span>
          </li>
        </ul>
        
        {isSmallScreen ? null : <Modal/>} 

        {/*         RESPONSIVE          */}

        {isSmallScreen && <Modal/>} 

        <div className="headerActions">
          <ThemeToggle />
          <button className="hamburgerButton" onClick={() => clickUpdate()}>
            <MenuIcon />
          </button>
        </div>
        </div>
      </header>

      {/* Closed, the menu must not catch taps: it used to leave an invisible band under the header */}
      <div className={"menuResponsive" + (show && click ? " menuResponsiveOpen" : "")}>
          <motion.ul
            variants={containerAnimation}
            initial="hidden"
            animate={show && click ? "show" : "hidden"}
            style={{
              backgroundColor: "var(--contrast)"
            }}
          >
            {menuItems.map((items, index) => (
              <motion.li
                key={items.id}
                variants={itemAnimation}
                className="menuItemResponsive"
              >
                <Link
                  to={items.href}
                  onClick={() => clickUpdate()}
                  className="menuItemLink"
                >
                  {items.title}
                </Link>
              </motion.li>
            ))}
          </motion.ul>
      </div>
    </>
  );
}


export default Header;
