import type { LegalDoc } from "../../lib/legal-content";
import { T } from "../race-day/theme";

// Renders a legal document (privacy / terms) as readable RTL Hebrew.
// Defaults to RTL Hebrew + Heebo, even on the /en route (terms are Hebrew only);
// pass lang="en" for a document that has an English version.
export function LegalDocument({ doc, lang = "he" }: { doc: LegalDoc; lang?: "he" | "en" }) {
  return (
    <main
      dir={lang === "he" ? "rtl" : "ltr"}
      lang={lang}
      style={{ fontFamily: `var(${lang === "he" ? "--font-heebo" : "--font-space-grotesk"}), system-ui, sans-serif` }}
      className="mx-auto w-full max-w-3xl px-5 py-14 leading-relaxed"
    >
      {/* Draft-for-legal-review banner */}
      {doc.draftNote && (
        <p
          className="mb-8 rounded-md px-4 py-3 text-sm"
          style={{ background: T.accentDim, color: T.ink, border: `1px solid ${T.line}` }}
        >
          {doc.draftNote}
        </p>
      )}

      <h1 className="text-3xl font-bold mb-2">{doc.title}</h1>
      <p className="text-sm mb-8" style={{ color: T.dim }}>
        {doc.effectiveLabel}
      </p>

      <p className="mb-8">{doc.intro}</p>

      {doc.sections.map((section, i) => (
        <section key={i} className="mb-8">
          <h2 className="text-xl font-bold mb-3">{section.heading}</h2>

          {section.paragraphs?.map((p, j) => (
            <p key={j} className="mb-3">
              {p}
            </p>
          ))}

          {section.items && (
            <ul className="list-disc pe-5 space-y-2">
              {section.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          )}

          {section.links && (
            <ul className="list-disc pe-5 space-y-2 mt-2">
              {section.links.map((link, j) => (
                <li key={j}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                    style={{ color: T.accent }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="mt-10 pt-6" style={{ borderTop: `1px solid ${T.line}` }}>
        <h2 className="text-xl font-bold mb-3">{doc.contactHeading}</h2>
        {doc.contactLines.map((line, i) => (
          <p key={i} className="mb-1">
            {line}
          </p>
        ))}
      </section>
    </main>
  );
}
