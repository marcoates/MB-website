import React from "react";
import { useParams } from "react-router-dom";
import { projects } from "../components/projects";
import ProjectImages from "../components/ProjectImages";
import ProjectsInfoBar from "../components/ProjectsInfoBar";
import Portfolio from "../components/Portfolio";
import ProjectEmbeds from "../components/ProjectEmbeds";

// In projects.js the paragraphs of a description are separated by <br />. Here they become real
// paragraphs, so the two columns of the text (styles.css) never split one.
function paragraphsOf(description) {
  const paragraphs = [[]];

  description.forEach((part) => {
    if (part.type === "br") {
      paragraphs.push([]);
    } else {
      paragraphs[paragraphs.length - 1].push(part);
    }
  });

  return paragraphs.filter((parts) => parts.length > 0);
}

export function Project() {

  const { name } = useParams();

  const project = projects.find(item => item.url === name);
  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <>
      <div className="projectContainer">

        <ProjectImages name={name} />
        <ProjectEmbeds name={name} />

        <h1 className="projectInfoBarTitle">
          {project.title}
        </h1>

        <ProjectsInfoBar name={name} />

        <div className="projectInfoBarDescription">
          {paragraphsOf(project.description).map((parts, index) => (
            <p key={index}>{parts}</p>
          ))}
        </div>

      </div>

      <Portfolio />
      
    </>
  );
}
