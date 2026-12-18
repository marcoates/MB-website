import { useState } from "react";
import { useMediaQuery } from "@mui/material";
import { shapeOf, widthInRow, smallScreenRows } from "./galleryLayout";
import ProjectSlideshow from "./ProjectSlideshow";
import YoutubeEmbed from "./YoutubeEmbed";
import "./ProjectImages.css";

// The top of a project page: slideshow, YouTube video and pictures, each one optional.
function ProjectImages({ project }) {
  const isSmallScreen = useMediaQuery("(max-width:900px)");
  const [measured, setMeasured] = useState({});

  const fileOf = (picture) => picture.src || picture.video;
  const ratioOf = (picture) => measured[fileOf(picture)] || picture.ratio || 1.5;

  // a missing or wrong ratio in projects.js gives way to the real one once the file has loaded
  const checkRatio = (picture, width, height) => {
    const ratio = width / height;
    if (ratio > 0 && Math.abs(ratio / ratioOf(picture) - 1) > 0.01) {
      setMeasured((current) => ({ ...current, [fileOf(picture)]: ratio }));
    }
  };

  const renderPicture = (picture) => (
    <div
      className={
        picture.cutout
          ? "projectPicture projectPicture--cutout outlined"
          : "projectPicture outlined"
      }
      style={{ aspectRatio: String(ratioOf(picture)) }}
    >
      {picture.video ? (
        <video
          className="projectPictureFile"
          aria-label={project.title + ", video"}
          autoPlay
          loop
          muted
          playsInline
          onLoadedMetadata={(event) =>
            checkRatio(picture, event.target.videoWidth, event.target.videoHeight)
          }
        >
          {/* the .mov files are MP4 inside: declared as QuickTime, some browsers do not play them */}
          <source src={picture.video} type="video/mp4" />
        </video>
      ) : (
        <img
          className="projectPictureFile"
          src={picture.src}
          alt={project.title}
          onLoad={(event) =>
            checkRatio(picture, event.target.naturalWidth, event.target.naturalHeight)
          }
        />
      )}
    </div>
  );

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
    <div className="projectGallery">
      {project.slideshow && <ProjectSlideshow slides={project.slideshow} title={project.title} />}
      {project.youtube && (
        <YoutubeEmbed
          embedId={project.youtube.id}
          cover={project.youtube.cover}
          title={project.title}
        />
      )}
      {rows.map((row, index) => {
        // a row of upright pictures would be taller than the screen: its width is capped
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
