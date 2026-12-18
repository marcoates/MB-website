import { useState } from "react";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import WorkIcon from "@mui/icons-material/Work";
import { useMediaQuery } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { cardIn, glideToTop, once, popUp } from "../animations";
import { work } from "../data/work";
import Collapsible from "./Collapsible";
import ItemDetails from "./ItemDetails";
import "./AboutMeWork.css";

function JobDetails({ job }) {
  return (
    <>
      <div className="workPanelTitle">
        <h3>{job.title}</h3>
        <motion.img src={job.logo} alt="" variants={popUp} />
      </div>
      <ItemDetails item={job} />
    </>
  );
}

function AboutMeWork() {
  const [openIndex, setOpenIndex] = useState(null);
  const isSmallScreen = useMediaQuery("(max-width:1000px)");
  const openJob = work[openIndex];

  const toggle = (event, index) => {
    // On small screens the details open inside the list, and a second tap closes them
    const isClosing = isSmallScreen && index === openIndex;
    setOpenIndex(isClosing ? null : index);
    if (isSmallScreen && !isClosing) glideToTop(event.currentTarget);
  };

  return (
    <section className="work">
      <h2 className="title">
        <WorkIcon fontSize="inherit" className="titleSymbol" />
        WORK EXPERIENCE
      </h2>

      <div className="workColumns">
        {!isSmallScreen && (
          <AnimatePresence mode="wait">
            {openJob ? (
              <motion.div
                key={openIndex}
                className="workPanel outlined"
                variants={cardIn}
                initial="hidden"
                animate="shown"
                exit="gone"
              >
                <JobDetails job={openJob} />
              </motion.div>
            ) : (
              <motion.div
                key="message"
                className="workMessage"
                variants={cardIn}
                initial="hidden"
                whileInView="shown"
                viewport={once}
                exit="gone"
              >
                <p>Pick one of the jobs to find out more about it!</p>
                <span className="messageHand">👉</span>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        <ul className="workList outlined outlineOnTop">
          {work.map((job, index) => {
            const isOpen = index === openIndex;

            return (
              <li key={job.title + job.date}>
                <div className="listRow">
                  <button
                    type="button"
                    className="plainButton workRow listRowFade"
                    aria-expanded={isOpen}
                    onClick={(event) => toggle(event, index)}
                  >
                    <span className="workRowStart listRowSlide">
                      <ArrowBackIosIcon fontSize="inherit" className="workArrow" />
                      {job.company && (
                        <span className="workCompany listRowFade">{job.company}</span>
                      )}
                    </span>
                    <span className="workRowTitle listRowSlide">
                      {job.title}
                      <span className="workLogo listRowFade">
                        <img src={job.logo} alt="" />
                      </span>
                    </span>
                  </button>
                </div>

                {isSmallScreen && (
                  <Collapsible isOpen={isOpen}>
                    <motion.div
                      className="workPanel"
                      initial={false}
                      animate={isOpen ? "shown" : "hidden"}
                    >
                      <JobDetails job={job} />
                    </motion.div>
                  </Collapsible>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default AboutMeWork;
