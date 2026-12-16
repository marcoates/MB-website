import React from "react";
import { projects } from "../components/projects";
import "./ProjectImages.css";
import YoutubeEmbed from "./YoutubeEmbed";
import ProjectSlideshow from "./ProjectSlideshow";

// The top of a project page, in this order: slideshow, YouTube video ("youtube" in projects.js:
// the id of the video and its cover), pictures, video files. A project can have any of them.
function ProjectImages(props) {
  return (
    <div className="projectImagesContainer">
      {projects.map((item) => {
        // Only the project of this page
        if (item.url !== props.name) {
          return null;
        }

        return (
          <React.Fragment key={item.id}>
            {item.slideshow ? (
              <div className="projectSlideshowItem">
                <ProjectSlideshow slides={item.slideshow} title={item.title} />
              </div>
            ) : null}
            {item.youtube ? (
              <div className="projectYoutubeItem">
                <YoutubeEmbed
                  embedId={item.youtube.id}
                  cover={item.youtube.cover}
                  title={item.title}
                />
              </div>
            ) : null}
            {item.images.map((img, i) => (
              <div
                key={i}
                className={"projectImagesItem projectImagesItem" + item.id}
                id="imageMod"
              >
                <img
                  alt="proj-img"
                  src={img}
                  className={"projectImages projectImages" + item.id}
                ></img>
              </div>
            ))}
            {/* Render videos if any */}
            {item.videos?.map((vid, i) => (
              <div
                key={i}
                className={"projectVideoItem projectVideoItem" + item.id}
              >
                <video
                  className={"projectVideos projectVideos" + item.id}
                  autoPlay
                  loop
                  muted
                  playsInline
                  key={i}
                >
                  <source src={vid} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ))}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default ProjectImages;
