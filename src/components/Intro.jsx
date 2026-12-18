import { useThemedImage } from "../theme";
import "./Intro.css";

function Intro() {
  const mascot = useThemedImage(
    require("../assets/Laptop-Run.webp"),
    require("../assets/Laptop-Run.dark.png"),
  );

  return (
    <section className="introContainer">
      <div className="intro">
        <h1>Hi!</h1>
        <img src={mascot} alt="The mascot of Marco running with a laptop and a cup of coffee" />
        <h2>
          Let Me Run
          <br /> Your Ideas!
        </h2>
      </div>
    </section>
  );
}

export default Intro;
