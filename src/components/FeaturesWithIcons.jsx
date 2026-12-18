import CreateIcon from "@mui/icons-material/Create";
import DiamondIcon from "@mui/icons-material/Diamond";
import WebIcon from "@mui/icons-material/Web";
import { useMediaQuery } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { once, slideIn, soft } from "../animations";
import { useCarousel } from "../hooks/useCarousel";
import CarouselArrows from "./CarouselArrows";
import "./FeaturesWithIcons.css";

const FEATURES = [
  {
    title: "CODING",
    isCoding: true,
    icon: "🔮",
    subtitle: "I'm a Front-End Developer",
    text: "I design interfaces and then I build them, from web apps to company websites. Learn more in the About Me section.",
  },
  {
    title: "BRANDING",
    icon: <DiamondIcon fontSize="medium" />,
    subtitle: "I can also design your logo!",
    text: "Together we can give your brand a look of its own, with a logo that people will remember!",
  },
  {
    title: "ILLUSTRATION",
    icon: <CreateIcon fontSize="medium" />,
    subtitle: "What about an illustration?",
    text: "Have a look at my drawing style and let me turn your ideas into pixels, or even vectors!",
  },
  {
    title: "WEB DESIGN",
    icon: <WebIcon fontSize="medium" />,
    subtitle: "Your new online store?",
    text: "From blogs and portfolios to company websites and online stores: tell me how I can help!",
  },
];

function FeatureCard({ feature, ...animation }) {
  const { title, isCoding, icon, subtitle, text } = feature;

  return (
    <motion.li
      className={isCoding ? "featureCard featureCard--coding" : "featureCard outlined"}
      {...animation}
    >
      <div className="featureCardBar">
        <h3>{title}</h3>
      </div>
      <div className="featureCardContent">
        <div className="featureCardChip">
          <span className="featureCardIcon" aria-hidden="true">
            {icon}
          </span>
          <p>{subtitle}</p>
        </div>
        <p>{text}</p>
      </div>
    </motion.li>
  );
}

// What I do: four cards that come in one after the other; one at a time, with two arrows, on small screens.
function FeaturesWithIcons() {
  const { index: shown, isGoingBack, next, previous } = useCarousel(FEATURES.length);
  const isSmallScreen = useMediaQuery("(max-width:1000px)");

  return (
    <section className="features">
      {isSmallScreen && <CarouselArrows item="card" onPrevious={previous} onNext={next} />}

      <ul className="featureCards">
        {isSmallScreen ? (
          <AnimatePresence mode="wait">
            <FeatureCard key={shown} feature={FEATURES[shown]} {...slideIn(isGoingBack)} />
          </AnimatePresence>
        ) : (
          FEATURES.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={once}
              transition={{ ...soft, delay: index * 0.08 }}
            />
          ))
        )}
      </ul>
    </section>
  );
}

export default FeaturesWithIcons;
