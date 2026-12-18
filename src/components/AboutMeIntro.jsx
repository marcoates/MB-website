import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
import { useMediaQuery } from "@mui/material";
import { motion } from "framer-motion";
import { bouncy, once, soft } from "../animations";
import { useThemedImage } from "../theme";
import "./AboutMeIntro.css";

const lightMascot = require("../assets/About-Me.webp");
const darkMascot = require("../assets/About-Me.dark.png");

const PRESENTATION = [
  { emoji: "👋", text: "Hey, I'm Marco Braggion.", className: "aboutMeIntroText", from: 30 },
  {
    emoji: "🔮",
    text: "I'm a Front-End Developer",
    className: "aboutMeIntroText aboutMeIntroText--coding",
    from: -30,
  },
  {
    emoji: "🎨",
    text: "And a UI/UX Designer",
    className: "aboutMeIntroText aboutMeIntroText--graphic",
    from: 30,
  },
];

function AboutMeIntro() {
  const isSmallScreen = useMediaQuery("(max-width:600px)");
  const mascot = useThemedImage(lightMascot, darkMascot);

  return (
    <section className="aboutMeIntro">
      <div className="aboutMeIntroTitle">
        <h1>NICE TO MEET YOU!</h1>
        {isSmallScreen && <div className="aboutMeIntroTip" />}
      </div>

      <div className="aboutMeIntroColumns">
        <div className="aboutMeIntroMascot">
          <img
            className={mascot === darkMascot ? "aboutMeIntroMascot--dark" : undefined}
            src={mascot}
            alt="The mascot of Marco waving hello"
          />
        </div>

        <ul className="aboutMeIntroList">
          {PRESENTATION.map(({ emoji, text, className, from }) => (
            <motion.li
              key={text}
              className="aboutMeIntroItem"
              initial={isSmallScreen && { opacity: 0, x: from }}
              whileInView={isSmallScreen ? { opacity: 1, x: 0 } : undefined}
              viewport={once}
              transition={bouncy}
            >
              <span className="aboutMeIntroEmoji" aria-hidden="true">
                {emoji}
              </span>
              <p className={className}>{text}</p>
            </motion.li>
          ))}
        </ul>

        <motion.div
          className="aboutMeIntroScroll"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={once}
          transition={soft}
        >
          <KeyboardDoubleArrowDownIcon fontSize="large" className="titleSymbol" />
          <p>Just scroll down and discover more!</p>
          <KeyboardDoubleArrowDownIcon fontSize="large" className="titleSymbol" />
        </motion.div>
      </div>
    </section>
  );
}

export default AboutMeIntro;
