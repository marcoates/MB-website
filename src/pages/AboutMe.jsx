import AboutMeEducation from "../components/AboutMeEducation";
import AboutMeIntro from "../components/AboutMeIntro";
import AboutMeLanguages from "../components/AboutMeLanguages";
import AboutMeMyMotto from "../components/AboutMeMyMotto";
import AboutMeSkillsAndTools from "../components/AboutMeSkillsAndTools";
import AboutMeWork from "../components/AboutMeWork";
import Faq from "../components/Faq";
import Portfolio from "../components/Portfolio";

function AboutMe() {
  return (
    <>
      <AboutMeIntro />
      <AboutMeEducation />
      <AboutMeLanguages />
      <AboutMeSkillsAndTools />
      <AboutMeWork />
      <AboutMeMyMotto />
      <Portfolio />
      <Faq />
    </>
  );
}

export default AboutMe;
