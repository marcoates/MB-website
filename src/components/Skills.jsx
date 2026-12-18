import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { once, soft } from "../animations";
import "./Skills.css";

const SKILLS = [
  { name: "Graphic Design", score: 85 },
  { name: "Illustration", score: 80 },
  { name: "Motion Design", score: 75 },
  { name: "3D", score: 45 },
  { name: "Front-End", score: 85, isCoding: true },
  { name: "Back-End", score: 45, isCoding: true },
];

// A ring that fills up to the score, with the number counting along. Two dots give it round ends: one stays
// at the start, the other follows the end of the ring.
function Skill({ name, score, isCoding, isStarted }) {
  const count = useMotionValue(0);
  const text = useTransform(count, (value) => `${Math.round(value)}%`);
  const angle = useTransform(count, (value) => `${value * 3.6}deg`);

  useEffect(() => {
    if (!isStarted) return undefined;
    const counting = animate(count, score, { duration: 1.5, ease: [0.33, 1, 0.68, 1] });
    return () => counting.stop();
  }, [count, score, isStarted]);

  return (
    <motion.li
      className={isCoding ? "skill skill--coding" : "skill"}
      style={{ "--angle": angle }}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={once}
      transition={soft}
    >
      <h3>{name}</h3>
      <div className="skillHalo">
        <div className="skillRing">
          <motion.span className="skillCount">{text}</motion.span>
          <div className="skillStart" />
          <div className="skillEnd" />
        </div>
      </div>
    </motion.li>
  );
}

function Skills() {
  const [isStarted, setIsStarted] = useState(false);

  return (
    <motion.ul className="skills" onViewportEnter={() => setIsStarted(true)}>
      {SKILLS.map((skill) => (
        <Skill key={skill.name} {...skill} isStarted={isStarted} />
      ))}
    </motion.ul>
  );
}

export default Skills;
