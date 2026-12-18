import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { CITY, EMAIL, GITHUB, INSTAGRAM, LINKEDIN, PHONE } from "../data/contacts";
import ExternalLink from "./ExternalLink";
import PrivacyPolicy from "./PrivacyPolicy";
import "./Footer.css";

const INFOS = [
  { icon: LocationOnIcon, text: CITY },
  { icon: LocalPhoneIcon, text: PHONE },
  { icon: EmailIcon, text: EMAIL },
];

const SOCIALS = [
  { icon: LinkedInIcon, name: "LinkedIn", url: LINKEDIN },
  { icon: InstagramIcon, name: "Instagram", url: INSTAGRAM },
  { icon: GitHubIcon, name: "GitHub", url: GITHUB },
];

function Footer() {
  return (
    <footer className="footer">
      <ul className="footerInfos">
        {INFOS.map(({ icon: Icon, text }) => (
          <li key={text} className="footerInfo">
            <Icon fontSize="small" className="footerInfoIcon" />
            <p>{text}</p>
          </li>
        ))}
      </ul>

      <div className="footerLinks">
        <PrivacyPolicy className="footerPrivacy" />
        <ul className="footerSocials">
          {SOCIALS.map(({ icon: Icon, name, url }) => (
            <li key={name}>
              <ExternalLink to={url} aria-label={name}>
                <Icon fontSize="medium" />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
