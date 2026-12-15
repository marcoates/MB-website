import React from "react";
import { projects } from "../components/projects";
import "./ProjectEmbeds.css";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

function ProjectEmbeds({ name }) {
  const project = projects.find((item) => item.url === name);

  const embeds = (project?.embeds || [])
    .map((embed, index) => {
      if (typeof embed === "string") {
        return {
          url: embed,
          title: project?.title || `Embedded link ${index + 1}`,
          subtitle: "Apri il contenuto",
          thumbnail: null,
        };
      }
      return embed && embed.url ? embed : null;
    })
    .filter(Boolean);

  if (embeds.length === 0) {
    return null;
  }

  return (
    <div className="projectEmbedsContainer">
      {embeds.map((embed, index) => (
        <div className="projectEmbedCard" key={index}>
          <a
            className="projectEmbedBox"
            href={embed.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div
              className="projectEmbedThumb"
              style={embed.thumbnail ? { backgroundImage: `url(${embed.thumbnail})` } : undefined}
            >
              {/* a video gets the play button, a post ("post: true" in projects.js) the LinkedIn mark */}
              <div
                className={"projectEmbedPlay" + (embed.post ? " projectEmbedPlay--post" : "")}
                aria-hidden="true"
              >
                {embed.post ? <LinkedInIcon /> : null}
              </div>
            </div>
            <div className="projectEmbedCaption">
              {embed.title && <h3 className="projectEmbedTitle">{embed.title}</h3>}
              {embed.subtitle && <p className="projectEmbedSubtitle">{embed.subtitle}</p>}
            </div>
          </a>
        </div>
      ))}
    </div>
  );
}

export default ProjectEmbeds;
