import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import SchoolIcon from "@mui/icons-material/School";
import { useMediaQuery } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { cardIn, once, popUp } from "../animations";
import { education } from "../data/education";
import { useOpenRow } from "../hooks/useOpenRow";
import Collapsible from "./Collapsible";
import ItemDetails from "./ItemDetails";
import "./AboutMeEducation.css";

// The badge of a step: a lock for the next levels, a flame for the strongest ones.
function Badge({ step, className }) {
  if (step.isLocked) return <span className={className}>🔒</span>;
  if (step.isHighScore) return <span className={className}>🔥</span>;
  return null;
}

function StepRow({ step, isOpen, tapProps }) {
  return (
    <div
      className={step.isLocked ? "educationItem educationItem--locked" : "educationItem listRow"}
    >
      <button
        type="button"
        className="plainButton educationRow listRowFade"
        aria-expanded={isOpen}
        {...tapProps}
      >
        <img className="educationIcon listRowSlide" src={step.avatar} alt="" />
        <span className="educationRowTitle listRowSlide">{step.title}</span>
        {step.isHighScore && <Badge step={step} className="educationBadge listRowSlide" />}
        <span className="educationRowEnd listRowSlide listRowFade">
          {step.isLocked ? (
            <Badge step={step} className="educationLock" />
          ) : (
            <>
              <span className="educationSchool listRowFade">{step.school}</span>
              <ArrowForwardIosIcon fontSize="inherit" className="educationArrow" />
            </>
          )}
        </span>
      </button>
    </div>
  );
}

function AboutMeEducation() {
  const isSmallScreen = useMediaQuery("(max-width:1000px)");
  const { openIndex, instantIndex, toggleProps } = useOpenRow(isSmallScreen);
  const openStep = education[openIndex];

  return (
    <section className="education">
      <h2 className="title">
        <SchoolIcon fontSize="inherit" className="titleSymbol" />
        EDUCATION
      </h2>

      <div className="educationColumns">
        <div className="educationList">
          <div className="educationStart">
            <span className="educationStartIcon" aria-hidden="true">
              🎈
            </span>
            <p>I was born in 1992, and then...</p>
          </div>

          <ul className="educationSteps outlined outlineOnTop">
            {education.map((step, index) => {
              const isOpen = index === openIndex;

              return (
                <li key={step.title} className={`educationStep educationStep${index}`}>
                  <StepRow step={step} isOpen={isOpen} tapProps={toggleProps(index)} />

                  {/* Small screens: the details open under the row, which stays lit and closes them */}
                  {isSmallScreen && (
                    <Collapsible isOpen={isOpen} isInstant={index === instantIndex}>
                      <motion.div
                        className="educationInside"
                        initial={false}
                        animate={isOpen ? "shown" : "hidden"}
                      >
                        <motion.img
                          className="educationAvatar"
                          src={step.avatar}
                          alt=""
                          variants={popUp}
                        />
                        <ItemDetails item={step} />
                      </motion.div>
                    </Collapsible>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {!isSmallScreen && (
          <AnimatePresence mode="wait">
            {openStep ? (
              <motion.div
                key={openIndex}
                className={`educationPanel educationStep${openIndex}`}
                initial="hidden"
                animate="shown"
                exit="gone"
              >
                <motion.img
                  className="educationAvatar"
                  src={openStep.avatar}
                  alt=""
                  variants={popUp}
                />
                <motion.div className="educationPanelCard outlined" variants={cardIn}>
                  <h3 className="educationPanelTitle">
                    {openStep.title} <Badge step={openStep} className="educationBadge" />
                  </h3>
                  <ItemDetails item={openStep} />
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="message"
                className="educationMessage"
                variants={cardIn}
                initial="hidden"
                whileInView="shown"
                viewport={once}
                exit="gone"
              >
                <span className="messageHand">👈</span>
                <p>Pick one of the characters to discover a step of my education path!</p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}

export default AboutMeEducation;
