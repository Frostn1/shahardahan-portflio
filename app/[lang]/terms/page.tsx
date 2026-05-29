import { Locale } from "../../../i18n-config";
import { LegalDocument } from "../../components/legal/legal-document";
import { coachingTerms } from "../../lib/legal-content";

// Mirrors the /accessibility page: App Router server component with
// `params: Promise<{ lang }>`. Content is Hebrew (see app/lib/legal-content.ts).
const Terms = async (props: { params: Promise<{ lang: Locale }> }) => {
  await props.params;
  return <LegalDocument doc={coachingTerms} />;
};

export default Terms;
