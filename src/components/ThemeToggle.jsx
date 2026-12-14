import React from "react";
import "./ThemeToggle.css";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme, preloadOtherTheme } from "../theme";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      className="themeToggle"
      data-theme-toggle
      onClick={toggleTheme}
      onPointerEnter={preloadOtherTheme}
      onFocus={preloadOtherTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="themeToggleIcon"
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default ThemeToggle;
