"use client";

import { useState } from "react";
import { getDictionary } from "@/lib/get-dictionary";
import parse from "html-react-parser";
import { Eyebrow } from "../ui/atoms";

interface CommonQuestion {
  question: string;
  answer: string;
}

const CommonQuestions = ({
  dictionary,
}: {
  dictionary: Awaited<
    ReturnType<typeof getDictionary>
  >["main"]["common-questions"];
}) => {
  const [open, setOpen] = useState<number>(0);
  const questions: CommonQuestion[] = dictionary.questions;

  return (
    <section id="common-questions" className="faq">
      <div className="section-head">
        <Eyebrow num="06">{dictionary.eyebrow ?? dictionary.title}</Eyebrow>
        <h2
          className="h-display"
          dangerouslySetInnerHTML={{
            __html: dictionary.headline ?? dictionary.title,
          }}
        />
      </div>
      <div className="faq-list">
        {questions.map((f, i) => (
          <div
            key={i}
            className={`faq-item ${open === i ? "is-open" : ""}`}
          >
            <button
              className="faq-q"
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
            >
              <span className="faq-q-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="faq-q-text">{f.question}</span>
              <span className="faq-q-icon" aria-hidden="true">
                {open === i ? "–" : "+"}
              </span>
            </button>
            <div className="faq-a">
              <div className="faq-a-inner">{parse(f.answer)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommonQuestions;
