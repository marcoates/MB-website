import { useState } from "react";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { faqs } from "../data/faqs";
import Collapsible from "./Collapsible";
import "./Faq.css";

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq">
      <h2 className="title">
        <span className="faqTitleIcon">?</span>
        FAQ
      </h2>

      <ul className="faqList outlined outlineOnTop">
        {faqs.map(({ question, answer }, index) => {
          const isOpen = index === openIndex;

          return (
            <li
              key={question}
              className={isOpen ? "faqItem faqItem--open listRowFade" : "faqItem listRowFade"}
            >
              <button
                type="button"
                className="plainButton faqQuestion"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {question}
                <ArrowBackIosIcon
                  fontSize="inherit"
                  className={isOpen ? "faqChevron faqChevron--open" : "faqChevron"}
                />
              </button>

              {/* Only the answer moves, and the items below slide with it: the title of the section stays still */}
              <Collapsible id={`faq-answer-${index}`} isOpen={isOpen}>
                <p className="faqAnswerText">{answer}</p>
              </Collapsible>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Faq;
