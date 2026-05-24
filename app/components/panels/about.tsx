import { getDictionary } from "@/lib/get-dictionary";
import Me from "@/[lang]/assets/me.jpeg";
import { Eyebrow } from "../ui/atoms";

const About = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"]["about"];
}) => {
  return (
    <section id="about" className="about">
      <div className="about-grid">
        <div className="about-photo">
          <img src={Me.src} alt="" className="about-photo-img" />
          {dictionary.card && (
            <div className="about-card">
              <span className="about-card-eyebrow">
                {dictionary.cardEyebrow}
              </span>
              <p>{dictionary.card}</p>
            </div>
          )}
        </div>
        <div className="about-copy">
          <Eyebrow num="02">{dictionary.eyebrow}</Eyebrow>
          <h2
            className="h-display"
            dangerouslySetInnerHTML={{ __html: dictionary.headline }}
          />
          <div style={{ marginTop: 28 }}>
            {dictionary.paragraphs?.map((p: string, i: number) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
          {dictionary.bullets && (
            <ul className="check-list">
              {dictionary.bullets.map((b: string, i: number) => (
                <li key={i}>
                  <span className="bullet">✱</span>
                  {b}
                </li>
              ))}
            </ul>
          )}
          {dictionary.kicker && (
            <p
              className="about-kicker"
              dangerouslySetInnerHTML={{ __html: dictionary.kicker }}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
