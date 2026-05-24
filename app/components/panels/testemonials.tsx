"use client";

import { useState } from "react";
import { getDictionary } from "@/lib/get-dictionary";
import { Eyebrow, ArrowBack, ArrowForward } from "../ui/atoms";

interface Testimonial {
  name: string;
  title: string;
  description: string;
  src: string;
}

const Testimonials = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"]["testimonials"];
}) => {
  const items: Testimonial[] = dictionary.testimonials;
  const [i, setI] = useState(0);
  const n = items.length;
  if (!n) return null;
  const t = items[i];

  return (
    <section id="testimonials" className="testimonials">
      <div className="section-head">
        <Eyebrow num="05">{dictionary.eyebrow ?? dictionary.title}</Eyebrow>
        <h2
          className="h-display"
          dangerouslySetInnerHTML={{
            __html: dictionary.headline ?? dictionary.title,
          }}
        />
      </div>
      <div className="t-wrap">
        <button
          className="t-nav t-prev"
          onClick={() => setI((i - 1 + n) % n)}
          aria-label="prev"
        >
          <ArrowBack size={22} />
        </button>
        <div className="t-card">
          <span className="t-quote" aria-hidden="true">
            “
          </span>
          <p className="t-text">{t.description}</p>
          <div className="t-meta">
            <div className="t-avatar">
              <img src={t.src} alt={t.name} />
            </div>
            <div>
              <strong>{t.name}</strong>
              <span>{t.title}</span>
            </div>
          </div>
        </div>
        <button
          className="t-nav t-next"
          onClick={() => setI((i + 1) % n)}
          aria-label="next"
        >
          <ArrowForward size={22} />
        </button>
      </div>
      <div className="t-dots">
        {items.map((_, j) => (
          <button
            key={j}
            className={`t-dot ${j === i ? "is-on" : ""}`}
            onClick={() => setI(j)}
            aria-label={`testimonial ${j + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
