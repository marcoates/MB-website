import { useState } from "react";
import ChatIcon from "@mui/icons-material/Chat";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import { EMAIL, LINKEDIN, PHONE } from "../data/contacts";
import { useThemedImage } from "../theme";
import ExternalLink from "./ExternalLink";
import Popup from "./Popup";
import "./ContactPopup.css";

const [EMAIL_USER, EMAIL_DOMAIN] = EMAIL.split("@");

// The "Contact me" button with its window: the ways to reach me, beside the mascot at its desk.
function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const mascot = useThemedImage(
    require("../assets/At-the-desk.webp"),
    require("../assets/At-the-desk.dark.png"),
  );

  const close = () => {
    setIsOpen(false);
    setIsCopied(false);
  };

  // For those who write from a webmail, with no mail program behind "mailto:"
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setIsCopied(true);
    } catch {
      // an old browser without the clipboard: the address is there to be read
    }
  };

  return (
    <>
      <button type="button" className="contactButton" onClick={() => setIsOpen(true)}>
        CONTACT ME
      </button>

      {isOpen && (
        <Popup icon={ChatIcon} title="LET'S CHAT!" onClose={close}>
          <div className="popupBody contactBody">
            <img className="contactMascot" src={mascot} alt="" />

            <div className="contactText">
              <div className="contactInvitation">
                <span className="contactRocket" aria-hidden="true">
                  🚀
                </span>
                <p>
                  Let’s find the best way <br /> to make your business stand out!
                </p>
              </div>

              <ul className="contactWays">
                <li>
                  <a className="contactWay" href={`mailto:${EMAIL}`} aria-label={EMAIL}>
                    <EmailIcon />
                    <span className="contactWayText">
                      {EMAIL_USER}
                      <span className="contactEmailDomain">@{EMAIL_DOMAIN}</span>
                    </span>
                  </a>
                  <button type="button" className="plainButton contactCopy" onClick={copyEmail}>
                    <span aria-live="polite">{isCopied ? "COPIED!" : "COPY"}</span>
                  </button>
                </li>
                <li>
                  <ExternalLink className="contactWay" to={LINKEDIN}>
                    <LinkedInIcon />
                    <span className="contactWayText">LinkedIn</span>
                  </ExternalLink>
                </li>
                <li>
                  <a className="contactWay" href={`tel:${PHONE.replace(/\s/g, "")}`}>
                    <LocalPhoneIcon />
                    <span className="contactWayText">{PHONE}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Popup>
      )}
    </>
  );
}

export default ContactPopup;
