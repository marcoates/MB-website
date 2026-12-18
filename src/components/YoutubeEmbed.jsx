import { useState } from "react";
import PrivacyPolicy from "./PrivacyPolicy";
import "./YoutubeEmbed.css";

// A YouTube video inside a page. Until the visitor presses play there is only a cover picture served
// by this website: YouTube is contacted, and receives the visitor's IP address, only after that click.
// The privacy policy says the same (section 5): if you change one, change the other.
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
