import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import Skills from "./Skills";
import Tools from "./Tools";
import "./AboutMeSkillsAndTools.css";

function AboutMeSkillsAndTools() {
  return (
    <section className="skillsAndTools">
      <h2 className="title">
        <AutoFixHighIcon fontSize="inherit" className="titleSymbol" /> SKILLS & TOOLS
      </h2>
      <Skills />
      <Tools />
    </section>
  );
}

export default AboutMeSkillsAndTools;
