import { getDictionary } from "../lib/get-dictionary";
import { Locale } from "../../i18n-config";
import { RaceDay } from "../components/race-day/race-day";
import { faqPageLd } from "../lib/structured-data";

export default async function IndexPage(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await props.params;

  const [en, he] = await Promise.all([getDictionary("en"), getDictionary("he")]);

  // FAQPage structured data, built from the FAQ that's actually rendered on
  // this page (in the active locale) — markup must match visible content.
  const faq = (lang === "he" ? he : en).main["common-questions"].questions;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(faq)) }}
      />
      <RaceDay initialLang={lang} dictionaries={{ en, he }} />
    </>
  );
}
