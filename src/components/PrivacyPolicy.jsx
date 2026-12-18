import { useState } from "react";
import PolicyIcon from "@mui/icons-material/Policy";
import { EMAIL } from "../data/contacts";
import ExternalLink from "./ExternalLink";
import Popup from "./Popup";
import "./PrivacyPolicy.css";

// The "Privacy Policy" button with its window.
//
// The text describes what the website really does: fonts (public/index.html), videos (YoutubeEmbed.jsx),
// saved theme (theme.js), no forms. If one of them changes, update it here too.
function PrivacyPolicy({ className = "privacyLink" }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" className={`plainButton ${className}`} onClick={() => setIsOpen(true)}>
        Privacy Policy
      </button>

      {isOpen && (
        <Popup
          icon={PolicyIcon}
          title="PRIVACY POLICY"
          className="privacyPopup"
          onClose={() => setIsOpen(false)}
        >
          <div className="popupBody privacyBody">
            <p className="privacyLastUpdated">Last updated: December 18, 2026</p>

            <section className="privacySection">
              <h2>1. In short</h2>
              <p>
                This website is my personal portfolio. It has no cookies, no analytics, no
                advertising and no forms: it does not collect your personal details. If you write to
                me or call me, I use your details only to reply to you.
              </p>
            </section>

            <section className="privacySection">
              <h2>2. Who is responsible for your data</h2>
              <p>
                Marco Braggion
                <br />
                Milan, Italy
                <br />
                Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
            </section>

            <section className="privacySection">
              <h2>3. When you visit the website</h2>
              <p>
                The website is hosted on GitHub Pages, a service of GitHub, Inc. (USA). GitHub
                records the IP address of the visitors for security purposes; I cannot see those
                records. The legal basis is the legitimate interest in keeping the website online
                and safe. You can read more in{" "}
                <ExternalLink to="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                  GitHub's Privacy Statement
                </ExternalLink>
                .
              </p>
              <p>
                Fonts and pictures are served by this website too: opening a page does not contact
                anyone else.
              </p>
            </section>

            <section className="privacySection">
              <h2>4. When you write to me</h2>
              <p>
                If you write to me by email, contact me on LinkedIn or call me, I receive what you
                send me and I use it only to reply to you. The legal basis is my legitimate interest
                in answering you and, if you write to me about a job, the steps needed before an
                agreement.
              </p>
              <p>
                My mailbox is on Gmail, a service of Google. I keep your message as long as our
                conversation needs it, then I delete it, or earlier if you ask me to. I do not sell
                your details or share them with anyone else.
              </p>
            </section>

            <section className="privacySection">
              <h2>5. Videos</h2>
              <p>
                Some project pages contain a YouTube video. Until you press play you only see a
                picture served by this website, and YouTube is not contacted. When you press play,
                the video loads from <code>youtube-nocookie.com</code>, a domain of YouTube
                (Google): from that moment Google receives your IP address and technical information
                about your browser, and it may save information on your device. The legal basis is
                your consent, which you give by pressing play.{" "}
                <ExternalLink to="https://policies.google.com/privacy">
                  Google's Privacy Policy
                </ExternalLink>{" "}
                applies.
              </p>
            </section>

            <section className="privacySection">
              <h2>6. Cookies and browser storage</h2>
              <p>
                This website does not set cookies. If you switch between the light and the dark
                theme, your choice is saved in your browser so that the website can remember it: it
                never leaves your device, and you can remove it by clearing the data of this website
                in your browser. This is why you see no cookie banner here.
              </p>
            </section>

            <section className="privacySection">
              <h2>7. Links to other websites</h2>
              <p>
                The links to LinkedIn, Instagram, GitHub, YouTube and to the websites of my projects
                load nothing before you click them. After that, the policies of those websites
                apply.
              </p>
            </section>

            <section className="privacySection">
              <h2>8. Data outside the European Union</h2>
              <p>
                GitHub and Google may process data in the United States, with the safeguards
                required by the GDPR: the Standard Contractual Clauses approved by the European
                Commission and the EU-U.S. Data Privacy Framework.
              </p>
            </section>

            <section className="privacySection">
              <h2>9. Your rights</h2>
              <p>
                Under the GDPR you can ask me at any time to see, correct or delete your data, to
                limit its use, or to receive a copy of it. You can also object to its use and
                withdraw your consent: what was done before remains valid. Write to me at{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and I will reply within one month. No
                decision about you is made automatically.
              </p>
              <p>
                If you think that your data is not handled correctly, you can also complain to the
                data protection authority of your country. In Italy it is the{" "}
                <ExternalLink to="https://www.garanteprivacy.it">
                  Garante per la protezione dei dati personali
                </ExternalLink>
                .
              </p>
            </section>

            <section className="privacySection">
              <h2>10. Changes</h2>
              <p>
                If something changes in the website, I update this page and the date at the top.
              </p>
            </section>
          </div>
        </Popup>
      )}
    </>
  );
}

export default PrivacyPolicy;
