import Faq from "../components/Faq";
import FeaturesWithIcons from "../components/FeaturesWithIcons";
import InstagramFeed from "../components/InstagramFeed";
import Intro from "../components/Intro";
import Portfolio from "../components/Portfolio";

function Home() {
  return (
    <>
      <Intro />
      <FeaturesWithIcons />
      <InstagramFeed />
      <Portfolio />
      <Faq />
    </>
  );
}

export default Home;
