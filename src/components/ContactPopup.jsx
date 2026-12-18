import { useState } from "react";
import emailjs from "@emailjs/browser";
import ChatIcon from "@mui/icons-material/Chat";
import EmailIcon from "@mui/icons-material/Email";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import PersonIcon from "@mui/icons-material/Person";
import { EMAIL } from "../data/contacts";
import { useThemedImage } from "../theme";
import Popup from "./Popup";
import PrivacyPolicy from "./PrivacyPolicy";
import "./ContactPopup.css";

function Field({ icon: Icon, label, ...attributes }) {
  return (
    <div className="contactField">
      <Icon fontSize="small" />
      <input className="contactInput" placeholder={label} aria-label={label} {...attributes} />
    </div>
  );
}

function Thanks() {
  const mascot = useThemedImage(
    require("../assets/At-the-desk.webp"),
    require("../assets/At-the-desk.dark.png"),
  );

  return (
    <div className="popupBody contactThanks">
      <img className="contactThanksMascot" src={mascot} alt="" />
      <div className="contactThanksText" role="status">
        <h3>Thanks for your message!</h3>
        <p>I’ll get back to you as soon as possible.</p>
      </div>
    </div>
  );
}

// The "Contact me" button with its window.
function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState("writing"); // then "sending", and "sent" or "failed"

  const close = () => {
    setIsOpen(false);
    if (status !== "sending") setStatus("writing");
  };

  // "Thanks" appears only when EmailJS confirms that the message has left: otherwise the form stays
  // open, with what the visitor wrote, and says that something went wrong.
  const sendMessage = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        process.env.REACT_APP_SERVICE_ID,
        process.env.REACT_APP_TEMPLATE_ID,
        event.target,
        process.env.REACT_APP_PUBLIC_KEY,
      );
      setStatus("sent");
    } catch (error) {
      setStatus("failed");
    }
  };

  return (
    <>
      <button type="button" className="contactButton" onClick={() => setIsOpen(true)}>
        CONTACT ME
      </button>

      {isOpen && (
        <Popup icon={ChatIcon} title="LET'S CHAT!" onClose={close}>
          {status === "sent" ? (
            <Thanks />
          ) : (
            <div className="popupBody contactBody">
              <div className="contactInvitation">
                <span className="contactRocket" aria-hidden="true">
                  🚀
                </span>
                <p>
                  Let’s find the best way <br /> to make your business stand out!
                </p>
              </div>

              <form className="contactForm" name="contactForm" onSubmit={sendMessage}>
                <Field
                  icon={PersonIcon}
                  label="Name"
                  name="user_name"
                  autoComplete="name"
                  maxLength="100"
                  required
                />
                <Field
                  icon={EmailIcon}
                  label="Email"
                  name="user_email"
                  type="email"
                  autoComplete="email"
                  maxLength="254"
                  required
                />
                <Field
                  icon={LocalPhoneIcon}
                  label="Phone number (optional)"
                  name="user_phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength="30"
                />
                <textarea
                  className="contactInput contactMessage"
                  name="user_message"
                  rows="4"
                  placeholder="Message"
                  aria-label="Message"
                  maxLength="5000"
                  required
                />
                <div className="contactConsent">
                  <input type="checkbox" id="privacyConsent" required />
                  <label htmlFor="privacyConsent">
                    I agree that my details are used to reply to my message, as explained in the{" "}
                    <PrivacyPolicy />.
                  </label>
                </div>
                {status === "failed" && (
                  <p className="contactError" role="alert">
                    Your message was not sent. Please try again, or write to me at{" "}
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </p>
                )}
                <button className="contactSend" disabled={status === "sending"}>
                  {status === "sending" ? "SENDING..." : "SEND"}
                </button>
              </form>
            </div>
          )}
        </Popup>
      )}
    </>
  );
}

export default ContactPopup;
