import KeyboardDoubleArrowDownIcon from "@mui/icons-material/KeyboardDoubleArrowDown";
import { motion } from "framer-motion";
import { soft } from "../animations";
import { INSTAGRAM } from "../data/contacts";
import { illustrations } from "../data/illustrations";
import { useCarousel } from "../hooks/useCarousel";
import CarouselArrows from "./CarouselArrows";
import ExternalLink from "./ExternalLink";
import "./InstagramFeed.css";

function InstagramFeed() {
  const { index: shown, next, previous } = useCarousel(illustrations.length);

  return (
    <section className="instagramFeed">
      <div className="instagramText">
        <h2 className="instagramTitle">
          <span className="neonWord" data-word="MY">
            MY
          </span>
          <img src={require("../assets/Ates-Tales_Logo.svg").default} alt="" />
          <span className="neonWord" data-word="ART">
            ART
          </span>
        </h2>

        <div className="instagramDescription">
          <p>
            In the mystical realm of creativity, where wizards wield their pens, I go by the name of{" "}
            <ExternalLink to={INSTAGRAM}>ates_tales</ExternalLink>: visit my peculiar abode on
            Instagram, where my illustrations come to life.
          </p>
          <p>
            Beware: when I give my art some space, dark enchantments tend to weave their spells.
            Fear not, for these strange creatures only bring a touch of magic to your day.
          </p>
          <p>
            And should your quest call for an illustration, summon me: with my enchanted tools I
            shall conjure one that fits your vision.
          </p>
        </div>

        <p className="instagramHint">
          Click on a picture to see it on Instagram!
          <KeyboardDoubleArrowDownIcon className="instagramHintIcon" />
        </p>
      </div>

      <div className="instagramPictures">
        <CarouselArrows item="illustration" iconSize="medium" onPrevious={previous} onNext={next} />

        {illustrations.map(({ image, alt, link }, index) => (
          <ExternalLink
            key={link}
            to={link}
            style={{ display: index === shown ? "block" : "none" }}
          >
            <motion.img
              className="instagramPicture"
              src={image}
              alt={alt}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={soft}
            />
          </ExternalLink>
        ))}
      </div>
    </section>
  );
}

export default InstagramFeed;
