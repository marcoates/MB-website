import React, { useState } from "react";
import "./Modal.css";
import "./Header.css";
import ChatIcon from "@mui/icons-material/Chat";
import PersonIcon from "@mui/icons-material/Person";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import EmailIcon from "@mui/icons-material/Email";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "@mui/material";
import emailjs from "@emailjs/browser";
import PrivacyPolicyModal from "./PrivacyPolicyModal";
import { useThemedImage } from "../theme";

// The mascot of the "message sent" view, in the version for the current theme.
function SentMascot() {
  const src = useThemedImage(
    require("../assets/At-the-desk.webp"),
    require("../assets/At-the-desk.dark.png")
  );

  return <img className="bodySendImg" alt="bodySendImg" src={src}></img>;
}

export default function Modal(props) {
  const [popupClick, popupClickSet] = useState(false);
  const [isSend, setIsSend] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const isSmallScreen = useMediaQuery("(max-width:1000px)");

  // "Thanks for your message" appears only when EmailJS confirms that the message has left:
  // otherwise the form stays open, with what the visitor wrote, and says that something went wrong.
  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.target;

    setIsSending(true);
    setHasFailed(false);
    try {
      await emailjs.sendForm(process.env.REACT_APP_SERVICE_ID, process.env.REACT_APP_TEMPLATE_ID, form, process.env.REACT_APP_PUBLIC_KEY);
      setIsSend(true);
    } catch (error) {
      setHasFailed(true);
    }
    setIsSending(false);
  };

  return (
    <>
      <button className="contactButton" onClick={() => popupClickSet(true)}>
        CONTACT ME
      </button>

      {popupClick &&
       createPortal(
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key="background"
              className="backgroundPopup"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
            <AnimatePresence mode="wait">
          {isSend ?
              <motion.div
                className="popupContainer"
                key="popupContainer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="popupContainerTopBar">
                  <div className="popupTitleContainer">
                    <ChatIcon fontSize="large" style={{ color: "#ff0000" }} />
                    <h1 className="popupTitle">LET'S CHAT!</h1>
                  </div>
                  <button
                    className="popupExit"
                    onClick={() =>
                    {
                    setIsSend(false);
                    popupClickSet(false)
                    }
                    }
                  >
                    X
                  </button>
                </div>
                <div className="popupContainerBodySend">
                <div className="bodySendImgContainer">
                  <SentMascot />
                </div>
                <div className="bodySendMsg">
                <h1>Thanks for your Message!</h1>
                  <p>I will respond to your request as soon as possible!</p>
                </div>
                </div>
              </motion.div>
   :
              <motion.div
                className="popupContainer"
                key="popupContainer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="popupContainerTopBar">
                  <div className="popupTitleContainer">
                    <ChatIcon fontSize="large" style={{ color: "#ff0000" }} />
                    <h1 className="popupTitle">LET'S CHAT!</h1>
                  </div>
                  <button
                    className="popupExit"
                    onClick={() => popupClickSet(false)}
                  >
                    X
                  </button>
                </div>
                <div className="popupContainerBody">
                  <ul className="popupListTextRocket">
                    <motion.li
                      className="popupRocket"
                      initial={{ x: 0, y: 0 }}
                      animate={{ x: -2, y: -2 }}
                      transition={{
                        ease: "linear",
                        repeat: Infinity,
                        repeatType: "reverse",
                        duration: 0.5,
                      }}
                    >
                      🚀
                    </motion.li>
                    <motion.li className="popupText">
                      Let’s talk about the best solution {isSmallScreen ? null : <br />} to boost up your business image!
                    </motion.li>
                  </ul>
                  <form className="popupForm" name="contactForm" placeholder="Name" onSubmit={sendEmail}>
                    <div className="poupTextAreaContainer">
                      <PersonIcon fontSize="small" className="popupIcon"/>
                      <input
                      type="text"
                        className="popupTextArea"
                        id="1"
                        name="user_name"
                        rows="1"
                        placeholder="Name"
                        autoComplete="name"
                        maxLength="100"
                        required
                      ></input>
                    </div>
                    <div className="poupTextAreaContainer">
                      <EmailIcon fontSize="small" className="popupIcon" />
                      <input
                      type="email"
                        className="popupTextArea"
                        id="2"
                        name="user_email"
                        rows="1"
                        cols="50"
                        placeholder="Email"
                        autoComplete="email"
                        maxLength="254"
                        required
                      ></input>
                    </div>
                    <div className="poupTextAreaContainer">
                      <LocalPhoneIcon fontSize="small" className="popupIcon" />
                      <input
                      type="tel"
                        className="popupTextArea"
                        id="3"
                        name="user_phone"
                        rows="1"
                        cols="50"
                        placeholder="Phone number (optional)"
                        autoComplete="tel"
                        maxLength="30"
                      ></input>
                    </div>
                    <textarea
                      className="popupTextAreaMessage"
                      id="4"
                      name="user_message"
                      rows="4"
                      cols="50"
                      placeholder="Message"
                      maxLength="5000"
                      required
                    ></textarea>
                    <div className="checkboxContainer">
                      <input type="checkbox" id="privacyConsent" required style={{height: isSmallScreen && "25px", width: isSmallScreen && "25px"}}></input>
                      <label htmlFor="privacyConsent">
                        I agree that my details are used to reply to my message,
                        as explained in the{" "}
                        <PrivacyPolicyModal
                          trigger={
                            <button type="button" className="privacyLinkButton">
                              Privacy Policy
                            </button>
                          }
                        />.
                      </label>
                    </div>
                    {hasFailed ? (
                      <p className="popupError" role="alert">
                        Your message was not sent. Please try again, or write to me at{" "}
                        <a href="mailto:marco.braggion92@gmail.com">marco.braggion92@gmail.com</a>.
                      </p>
                    ) : null}
                    <button className="popupSend" disabled={isSending}>
                      {isSending ? "SENDING..." : "SEND"}
                    </button>
                  </form>
                </div>
              </motion.div>}
              </AnimatePresence>
               
              </motion.div>
            </AnimatePresence>
            </>
            ,
            document.getElementById("portal")
          )}
    </>
  );
}
