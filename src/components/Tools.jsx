import { motion } from "framer-motion";
import { once, soft } from "../animations";
import { codingTools, graphicTools } from "../data/tools";
import "./Tools.css";

function barClass(level) {
  if (level > 75) return "toolBar toolBar--high";
  return level > 50 ? "toolBar" : "toolBar toolBar--low";
}

// The tools from "strongFrom" up have the full colour of the card and a flame.
function ToolsCard({ title, avatar, tools, strongFrom, className }) {
  return (
    <div className={`outlined ${className}`}>
      <div className="toolsCardTitle">
        <h3>{title}</h3>
        <img src={avatar} alt="" />
      </div>

      <ul className="toolsCardList">
        {tools.map(({ name, level }) => {
          const isStrong = level >= strongFrom;

          return (
            <li key={name} className="tool">
              {isStrong && (
                <span className="toolFlame" aria-hidden="true">
                  🔥
                </span>
              )}
              <p className={isStrong ? "toolName toolName--strong" : "toolName"}>{name}</p>
              <div className="toolTrack">
                <motion.div
                  className={barClass(level)}
                  initial={{ width: 0, opacity: 0 }}
                  whileInView={{ width: `${level}%`, opacity: 1 }}
                  viewport={once}
                  transition={{ ...soft, duration: 1 }}
                >
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={once}
                    transition={{ ...soft, delay: 0.5 }}
                  >
                    {`${level}%`}
                  </motion.p>
                </motion.div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Tools() {
  return (
    <div className="toolsCards">
      <ToolsCard
        title="GRAPHIC TOOLS"
        avatar={require("../assets/Education-Icon_3.svg").default}
        tools={graphicTools}
        strongFrom={75}
        className="toolsCard--graphic"
      />
      <ToolsCard
        title="CODING TOOLS"
        avatar={require("../assets/Education-Icon_7.svg").default}
        tools={codingTools}
        strongFrom={65}
        className="toolsCard--coding"
      />
    </div>
  );
}

export default Tools;
