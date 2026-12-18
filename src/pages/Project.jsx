import { useParams } from "react-router-dom";
import Paragraphs from "../components/Paragraphs";
import Portfolio from "../components/Portfolio";
import ProjectEmbeds from "../components/ProjectEmbeds";
import ProjectImages from "../components/ProjectImages";
import ProjectInfoBar from "../components/ProjectInfoBar";
import { projects } from "../data/projects";

function Project() {
  const { name } = useParams();
  const project = projects.find((item) => item.url === name);

  if (!project) return <p>Project not found</p>;

  return (
    <>
      {/* the key starts a page from scratch when the visitor goes from one project to another */}
      <article className="projectContainer" key={project.url}>
        <ProjectImages project={project} />
        <ProjectEmbeds embeds={project.embeds} />
        <h1 className="projectTitle">{project.title}</h1>
        <ProjectInfoBar project={project} />
        <Paragraphs className="projectDescription" texts={project.description} />
      </article>

      <Portfolio />
    </>
  );
}

export default Project;
