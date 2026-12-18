import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ToolList from "./ToolList";
import "./ProjectInfoBar.css";

function Info({ icon: Icon, label, children }) {
  return (
    <div className="projectInfo">
      <Icon fontSize="small" className="projectInfoIcon" />
      <span>{label}:</span>
      <span className="projectInfoValue">{children}</span>
    </div>
  );
}

function ProjectInfoBar({ project }) {
  return (
    <div className="projectInfoBar">
      <Info icon={AccountCircleIcon} label="Client">
        {project.client}
      </Info>
      <Info icon={LocationOnIcon} label="Location">
        {project.location}
      </Info>
      <Info icon={LocalOfferIcon} label="Tags">
        {project.tags.map((tag, index) => (
          <span key={tag}>{index < project.tags.length - 1 ? `${tag},` : tag}</span>
        ))}
      </Info>
      <div className="projectInfoTools">
        <div className="projectInfo projectInfo--tools">
          <AutoFixHighIcon fontSize="small" className="projectInfoIcon" />
          <span>Tools Used:</span>
        </div>
        <ToolList graphicTools={project.graphicTools} codingTools={project.codingTools} />
      </div>
    </div>
  );
}

export default ProjectInfoBar;
