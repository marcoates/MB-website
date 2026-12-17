import React, { useState } from "react";
import { useMediaQuery } from "@mui/material";
import { projects } from "../components/projects";
import { shapeOf, widthInRow, smallScreenRows } from "./galleryLayout";
import "./ProjectImages.css";
import YoutubeEmbed from "./YoutubeEmbed";
import ProjectSlideshow from "./ProjectSlideshow";

// The top of a project page, in this order: slideshow, YouTube video ("youtube" in projects.js: the id of
// the video and its cover), pictures. A project can have any of them.
// The pictures follow the rows written in projects.js, where the format is explained.
function ProjectImages(props) {
  const isSmallScreen = useMediaQuery("(max-width:900px)");
  const [measured, setMeasured] = useState({});

  const project = projects.find((item) => item.url === props.name);
  if (!project) {
    return null;
  }

  const fileOf = (picture) => picture.src || picture.video;
  const ratioOf = (picture) => measured[fileOf(picture)] || picture.ratio || 1.5;

  // If the ratio is missing in projects.js, or does not match the file, the real one takes its place.
  const checkRatio = (picture, width, height) => {
    const ratio = width / height;
    if (ratio > 0 && Math.abs(ratio / ratioOf(picture) - 1) > 0.01) {
      setMeasured((current) => ({ ...current, [fileOf(picture)]: ratio }));
    }
  };

  const renderPicture = (picture) => (
    <div
      className={"projectPicture" + (picture.cutout ? " projectPicture--cutout" : "")}
      style={{ aspectRatio: String(ratioOf(picture)) }}
    >
      {picture.video ? (
        <video
          className="projectPictureFile"
          src={picture.video}
          aria-label={project.title + ", video"}
          autoPlay
          loop
          muted
          playsInline
          onLoadedMetadata={(event) =>
            checkRatio(picture, event.target.videoWidth, event.target.videoHeight)
          }
        ></video>
      ) : (
        <img
          className="projectPictureFile"
          src={picture.src}
          alt={project.title}
          onLoad={(event) =>
            checkRatio(picture, event.target.naturalWidth, event.target.naturalHeight)
          }
        ></img>
      )}
    </div>
  );

  // A picture, or a group of them: side by side (row) or one above the other (column)
  const renderGroup = (group, isRow) => {
    if (!Array.isArray(group)) {
      return renderPicture(group);
    }

    const shape = shapeOf(group, isRow, ratioOf);

    return (
      <div className={isRow ? "projectGalleryRow" : "projectGalleryColumn"}>
        {group.map((part, index) => (
          <div
            key={index}
            className="projectGalleryPart"
            style={isRow ? { width: widthInRow(shape, shapeOf(part, false, ratioOf)) } : undefined}
          >
            {renderGroup(part, !isRow)}
          </div>
        ))}
      </div>
    );
  };

  const rows = isSmallScreen ? smallScreenRows(project.images, ratioOf) : project.images;

  return (
    <div className="projectGallery" key={project.id}>
      {project.slideshow ? (
        <ProjectSlideshow slides={project.slideshow} title={project.title} />
      ) : null}
      {project.youtube ? (
        <YoutubeEmbed
          embedId={project.youtube.id}
          cover={project.youtube.cover}
          title={project.title}
        />
      ) : null}
      {rows.map((row, index) => {
        // A row of upright pictures, as wide as the page, would be taller than the screen:
        // it stops at a comfortable height and stays in the middle.
        const ratio = 1 / shapeOf(row, true, ratioOf).slope;

        return (
          <div
            key={index}
            className="projectGalleryLine"
            style={
              ratio < 1.25 ? { maxWidth: `calc(${ratio} * var(--galleryTallRow))` } : undefined
            }
          >
            {renderGroup(row, true)}
          </div>
        );
      })}
    </div>
  );
}

export default ProjectImages;
