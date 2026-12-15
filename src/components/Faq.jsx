import React, { useState } from "react";
import "./Faq.css";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";

function Faq() {
  const [isShown, setIsShown] = useState(null);

  const faqs = [
    {
      id: 0,
      title: "What do you do today?",
      content:
        "I'm a UI/UX Designer & Front-End Developer at Ation Tech, the division of Avid Technology that makes automation software for broadcasters and post-production. I design the interfaces of our products and then I build them. You can see both of them in the portfolio: Ation Flow and the Service Platform.",
    },
    {
      id: 1,
      title: "From graphic design to code: how did that happen?",
      content:
        "One step at a time. I studied visual design, then spent years on branding, product labels, photo retouching and interfaces. In 2023 I started learning front-end development on my own, in 2024 I joined Avid Technology as a Junior Software Developer, and since 2026 design and code are finally the same job.",
    },
    {
      id: 2,
      title: "Why does it help to have a designer who codes?",
      content:
        "Because less gets lost between the mockup and the browser. While I draw I already know what will be easy or hard to build, and while I code I still care about spacing, colours and movement. This website is a good example: I drew the characters, designed the pages and built them.",
    },
    {
      id: 3,
      title: "Which tools do you use?",
      content:
        "Figma, Illustrator, Photoshop and After Effects on the design side. HTML, CSS, JavaScript, Vue and React for the front end, WordPress when a website needs it. On the back end I have worked with Go, Python, SQL, Docker and Linux: enough to be useful, and I keep learning.",
    },
    {
      id: 4,
      title: "How do you use AI in your work?",
      content:
        "As elbow grease. It does the heavy lifting, so I can take on any kind of project and move fast without giving up on quality. The eye stays mine: the idea, the taste, the colour that is slightly off, the animation that finally has the right rhythm. I come from years of drawing and design, so I work with AI the way an art director works with a studio: many hands, one vision.",
    },
    {
      id: 5,
      title: "Which work environment suits you best?",
      content:
        "One built on flexibility, respect and trust. I'm based in Milan and I currently work remotely. More than anything else, I look for people I can learn from.",
    },
    {
      id: 6,
      title: "What is the next level?",
      content:
        "Full-Stack Developer. I want to be as comfortable on the back end as I am with an interface, without leaving design behind. You can follow the quest in the Education section of the About Me page: two levels are still locked.",
    },
    {
      id: 7,
      title: "And when you are not working?",
      content:
        "Fitness, nature, music, video games and Juventus, not necessarily in that order. I also draw: on Instagram I'm Ates Tales, and some of those illustrations are on the home page of this website.",
    },
  ];

  const toggle = (index) =>
    setIsShown((current) => (current === index ? null : index));

  return (
    <div className="FaqContainer">
      <div className="title">
        <h1 className="FaqTitleIcon">?</h1>
        FAQ
      </div>
      <ul className="FaqList">
        {faqs.map((item, index) => {
          const isOpen = isShown === index;

          return (
            <li
              className={isOpen ? "FaqItemClicked" : "FaqItem"}
              key={item.id}
              onClick={() => toggle(index)}
            >
              <div
                className="FaqTitle"
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-controls={"faq-answer-" + item.id}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggle(index);
                  }
                }}
              >
                {item.title}{" "}
                <ArrowBackIosIcon
                  fontSize="1rem"
                  className={isOpen ? "IconOpenOpen" : "IconOpenClose"}
                />
              </div>

              {/* Only the answer moves: it opens and closes with a CSS transition
                  (see .FaqAnswer in Faq.css), so the items below slide with it
                  and the title of the section stays still. */}
              <div
                className={isOpen ? "FaqAnswer FaqAnswerOpen" : "FaqAnswer"}
                id={"faq-answer-" + item.id}
                aria-hidden={!isOpen}
              >
                <div className="FaqAnswerClip">
                  <div className="FaqContentShow">{item.content}</div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Faq;
