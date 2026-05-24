import { getDictionary } from "@/lib/get-dictionary";
import { Eyebrow } from "../ui/atoms";

interface Step {
  k: string;
  t: string;
  d: string;
}

const How = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"]["how"];
}) => {
  const steps: Step[] = dictionary.steps;
  return (
    <section id="how" className="how">
      <div className="section-head">
        <Eyebrow num="04">{dictionary.eyebrow}</Eyebrow>
        <h2
          className="h-display"
          dangerouslySetInnerHTML={{ __html: dictionary.headline }}
        />
      </div>
      <ol className="steps">
        {steps.map((s) => (
          <li key={s.k} className="step">
            <div className="step-num">{s.k}</div>
            <h4>{s.t}</h4>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default How;
