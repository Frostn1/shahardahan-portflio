import { getDictionary } from "@/lib/get-dictionary";
import Me from "@/[lang]/assets/me.jpeg";
import { Eyebrow, PrimaryCTA, GhostCTA, AccentBar } from "../ui/atoms";

const Home = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"]["home"];
}) => {
  const stats = dictionary.stats ?? [];
  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <Eyebrow num="01">{dictionary.eyebrow}</Eyebrow>
          <h1 className="display">
            <span className="display-line">{dictionary.headline1}</span>
            <span className="display-line italic">{dictionary.headline2}</span>
            <span className="display-line">
              <span className="display-mark">{dictionary.headline3}</span>
            </span>
          </h1>
          <p className="lede">{dictionary.visionDescription}</p>
          <div className="hero-ctas">
            <PrimaryCTA big>{dictionary.ctaPrimary}</PrimaryCTA>
            <GhostCTA href="#offer">{dictionary.ctaGhost}</GhostCTA>
          </div>
          {stats.length > 0 && (
            <ul className="hero-stats">
              {stats.map(
                (
                  s: { value: string; sup?: string; label: string },
                  i: number,
                ) => (
                  <li key={i}>
                    <b>
                      {s.value}
                      {s.sup && <sup>{s.sup}</sup>}
                    </b>
                    <span style={{ whiteSpace: "pre-line" }}>{s.label}</span>
                  </li>
                ),
              )}
            </ul>
          )}
        </div>

        <div className="hero-art">
          <img
            src={Me.src}
            alt={dictionary.name}
            className="hero-portrait"
          />
          {dictionary.tag1 && (
            <span className="hero-tag hero-tag-1">{dictionary.tag1}</span>
          )}
          {dictionary.tag2 && (
            <span className="hero-tag hero-tag-2">{dictionary.tag2}</span>
          )}
          <AccentBar w={260} rotate={-4} />
        </div>
      </div>
    </section>
  );
};

export default Home;
