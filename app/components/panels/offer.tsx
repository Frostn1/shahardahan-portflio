import React from "react";
import Link from "next/link";
import { getDictionary } from "../../lib/get-dictionary";
import { Eyebrow, AccentBar, ArrowForward } from "../ui/atoms";

interface OfferInterface {
  title: string;
  blurb?: string;
  bullets?: string[];
  description?: string;
}

const stripHtml = (html: string): string[] => {
  const matches = html.match(/<li[^>]*>([\s\S]*?)<\/li>/gi);
  if (!matches) return [];
  return matches.map((m) =>
    m
      .replace(/<\/?li[^>]*>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
};

const Offer = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"]["offer"];
}) => {
  const offers: OfferInterface[] = dictionary.offers;
  const ctaText = dictionary.cta ?? "";

  return (
    <section id="offer" className="offers">
      <div className="section-head">
        <Eyebrow num="03">{dictionary.eyebrow ?? dictionary.title}</Eyebrow>
        <h2
          className="h-display"
          dangerouslySetInnerHTML={{
            __html: dictionary.headline ?? dictionary.title,
          }}
        />
        <AccentBar w={180} rotate={-3} />
      </div>
      <div className="offers-grid">
        {offers.map((o, idx) => {
          const bullets =
            o.bullets ?? (o.description ? stripHtml(o.description) : []);
          const tag = String(idx + 1).padStart(2, "0");
          return (
            <article key={idx} className="offer-card">
              <header className="offer-head">
                <span className="offer-tag">{tag}</span>
                <h3>{o.title}</h3>
              </header>
              {o.blurb && <p className="offer-blurb">{o.blurb}</p>}
              <ul className="offer-bullets">
                {bullets.map((b: string, i: number) => (
                  <li key={i}>
                    <svg
                      viewBox="0 0 20 20"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10.5l4 4 8-9"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
              <Link href="#contact" className="offer-link">
                <span>{ctaText}</span>
                <ArrowForward size={16} />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Offer;
