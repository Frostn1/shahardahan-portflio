import { Locale } from "../../../i18n-config";
import { LegalDocument } from "../../components/legal/legal-document";
import { coachingTerms, coachingTermsEn } from "../../lib/legal-content";

// Mirrors the /accessibility page: App Router server component with
// `params: Promise<{ lang }>`. Content: app/lib/legal-content.ts.
const Terms = async (props: { params: Promise<{ lang: Locale }> }) => {
  const { lang } = await props.params;
  return <LegalDocument doc={lang === "en" ? coachingTermsEn : coachingTerms} lang={lang === "en" ? "en" : "he"} />;
};

export default Terms;
