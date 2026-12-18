import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { cardIn, soft } from "../animations";
import { projects } from "../data/projects";
import "./Portfolio.css";

const ALL = "all";
const FILTERS = [ALL, ...new Set(projects.flatMap((project) => project.tags))];

function Portfolio() {
  const [filter, setFilter] = useState(null); // nothing is selected until the visitor picks a filter

  const shownProjects =
    filter && filter !== ALL
      ? projects.filter((project) => project.tags.includes(filter))
      : projects;

  return (
    <section className="portfolio" id="portfolio">
      <h2 className="title">
        <img className="portfolioTitleIcon" src={require("../assets/Stondato.png")} alt="" />
        Portfolio
      </h2>

      <ul className="filters">
        {FILTERS.map((name) => (
          <li key={name}>
            <button
              type="button"
              className="plainButton filter"
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name.toUpperCase()}
            </button>
          </li>
        ))}
      </ul>

      <ul className="portfolioGrid">
        <AnimatePresence>
          {shownProjects.map(({ url, title, cover }) => (
            <motion.li
              key={url}
              layout
              className="portfolioItem outlineOnTop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={cardIn.gone}
              transition={soft}
            >
              <Link to={`/project/${url}`}>
                <img className="outlined" src={cover} alt="" />
                <p>{title}</p>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  );
}

export default Portfolio;
