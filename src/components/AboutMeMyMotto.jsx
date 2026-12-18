import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { motion } from "framer-motion";
import { bouncy, once, soft } from "../animations";
import "./AboutMeMyMotto.css";

// The two lines and the author come in one after the other.
function comeIn(from, delay) {
  return {
    initial: { opacity: 0, ...from },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: once,
    transition: { ...soft, delay },
  };
}

function AboutMeMyMotto() {
  return (
    <section className="motto">
      <motion.img
        className="mottoMascot"
        src={require("../assets/Meditation.gif")}
        alt="The mascot of Marco meditating"
        initial={{ opacity: 0, x: -40, rotate: -12 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={once}
        transition={bouncy}
      />

      <div className="mottoText">
        <blockquote>
          <motion.p {...comeIn({ y: -12 }, 0.1)}>" Keep your eyes on the stars,</motion.p>
          <motion.p {...comeIn({ y: -12 }, 0.25)}>and your feet on the ground."</motion.p>
        </blockquote>

        <motion.div className="mottoAuthor" {...comeIn({ x: -12 }, 0.4)}>
          <span className="mottoAuthorIcon" aria-hidden="true">
            👨‍🏫
          </span>
          <p className="mottoAuthorName">Theodore Roosevelt</p>
        </motion.div>
      </div>

      <div className="mottoTitle">
        <h2>MY MOTTO</h2>
        <FormatQuoteIcon fontSize="none" className="mottoTitleIcon" />
      </div>
    </section>
  );
}

export default AboutMeMyMotto;
