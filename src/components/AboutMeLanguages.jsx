import StarIcon from "@mui/icons-material/Star";
import TranslateIcon from "@mui/icons-material/Translate";
import { useMediaQuery } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { once, slideIn, soft } from "../animations";
import { useCarousel } from "../hooks/useCarousel";
import CarouselArrows from "./CarouselArrows";
import "./AboutMeLanguages.css";

const LANGUAGES = [
  {
    name: "Italian",
    level: "Native Language",
    stars: 4,
    icon: require("../assets/Italian.gif"),
    flag: require("../assets/italyFlag.png"),
  },
  {
    name: "English",
    level: "Professional Level",
    stars: 3,
    icon: require("../assets/English.gif"),
    flag: require("../assets/engFlag.png"),
  },
  {
    name: "Spanish",
    level: "Basic Level",
    stars: 1,
    icon: require("../assets/Spanish.gif"),
    flag: require("../assets/spainFlag.png"),
  },
];

function Star({ isOn }) {
  return <StarIcon className={isOn ? "languageStar" : "languageStar languageStar--off"} />;
}

function LanguageCard({ language, ...animation }) {
  return (
    <motion.li className="language" {...animation}>
      <img className="languageMascot" src={language.icon} alt="" />
      <motion.div
        className="languageScore"
        role="img"
        aria-label={`${language.name}: ${language.stars} stars out of 4`}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={once}
        transition={{ ...soft, delay: 0.1 }}
      >
        <Star isOn={language.stars >= 1} />
        <Star isOn={language.stars >= 2} />
        <img className="languageFlag" src={language.flag} alt="" />
        <Star isOn={language.stars >= 3} />
        <Star isOn={language.stars >= 4} />
      </motion.div>
      <p className="languageLevel">{language.level}</p>
    </motion.li>
  );
}

// The three languages side by side; one at a time, with two arrows, on small screens.
function AboutMeLanguages() {
  const { index, isGoingBack, next, previous } = useCarousel(LANGUAGES.length);
  const isSmallScreen = useMediaQuery("(max-width:1000px)");

  return (
    <section className="languages">
      {isSmallScreen && <CarouselArrows item="language" onPrevious={previous} onNext={next} />}

      <h2 className="languagesTitle">
        <TranslateIcon fontSize="inherit" className="titleSymbol" />
        LANGUAGES
      </h2>

      <ul className="languagesList">
        {isSmallScreen ? (
          <AnimatePresence mode="wait">
            <LanguageCard key={index} language={LANGUAGES[index]} {...slideIn(isGoingBack)} />
          </AnimatePresence>
        ) : (
          LANGUAGES.map((language) => <LanguageCard key={language.name} language={language} />)
        )}
      </ul>
    </section>
  );
}

export default AboutMeLanguages;
