import React, { useState } from "react";
import PropTypes from "prop-types";
import "./YoutubeEmbed.css";
import PrivacyPolicyModal from "./PrivacyPolicyModal";

// A YouTube video inside a page. Until the visitor presses play there is only a cover picture served
// by this website: YouTube is contacted, and receives the visitor's IP address, only after that click.
// The privacy policy says the same (section 5): if you change one, change the other.
const YoutubeEmbed = ({ embedId, cover, title }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="video-responsive">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${embedId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      ) : (
        <>
          <button
            type="button"
            className="videoCover"
            aria-label={"Play the video: " + title}
            onClick={() => setIsPlaying(true)}
          >
            <img className="videoCoverImage" src={cover} alt=""></img>
            <span className="projectEmbedPlay" aria-hidden="true"></span>
          </button>
          <p className="videoCoverNote">
            Press play to load the video from YouTube.{" "}
            <PrivacyPolicyModal
              trigger={
                <button type="button" className="privacyLinkButton">
                  Privacy Policy
                </button>
              }
            />
          </p>
        </>
      )}
    </div>
  );
};

YoutubeEmbed.propTypes = {
  embedId: PropTypes.string.isRequired,
  cover: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export default YoutubeEmbed;
