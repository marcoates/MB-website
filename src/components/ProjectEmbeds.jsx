import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ExternalLink from "./ExternalLink";
import "./ProjectEmbeds.css";

// Links to the videos and posts about a project ("embeds" in src/data/projects.js).
// A video has the play button, a post ("post: true") the LinkedIn mark.
function ProjectEmbeds({ embeds = [] }) {
  if (embeds.length === 0) return null;

  return (
    <div className="projectEmbedsContainer">
      {embeds.map(({ url, title, subtitle, thumbnail, post }) => (
        <ExternalLink key={url} to={url} className="projectEmbedBox outlined">
          <div className="projectEmbedThumb" style={{ backgroundImage: `url(${thumbnail})` }}>
            <div
              className={post ? "projectEmbedPlay projectEmbedPlay--post" : "projectEmbedPlay"}
              aria-hidden="true"
            >
              {post && <LinkedInIcon />}
            </div>
          </div>
          <div className="projectEmbedCaption">
            <h3 className="projectEmbedTitle">{title}</h3>
            <p className="projectEmbedSubtitle">{subtitle}</p>
          </div>
        </ExternalLink>
      ))}
    </div>
  );
}

export default ProjectEmbeds;
