import { useState } from "react";
import PrivacyPolicy from "./PrivacyPolicy";
import "./YoutubeEmbed.css";

// YouTube is contacted, and gets the visitor's IP address, only after a click on play: until then
// the cover comes from this website. The privacy policy (section 5) says so: change both together.
function YoutubeEmbed({ embedId, cover, title }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="video outlined outlineOnTop">
      {isPlaying ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${embedId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          <button
            type="button"
            className="plainButton videoCover"
            aria-label={"Play the video: " + title}
            onClick={() => setIsPlaying(true)}
          >
            <img className="videoCoverImage" src={cover} alt="" />
            <span className="projectEmbedPlay" aria-hidden="true" />
          </button>
          <p className="videoCoverNote">
            Press play to load the video from YouTube. <PrivacyPolicy />
          </p>
        </>
      )}
    </div>
  );
}

export default YoutubeEmbed;
