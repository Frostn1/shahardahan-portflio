import { Locale } from "../../../i18n-config";
import { LegalDocument } from "../../components/legal/legal-document";
import { privacyPolicy } from "../../lib/legal-content";

// Mirrors the /accessibility page: App Router server component with
// `params: Promise<{ lang }>`. Content is Hebrew (see app/lib/legal-content.ts).
const PrivacyPolicy = async (props: { params: Promise<{ lang: Locale }> }) => {
  await props.params;
  return <LegalDocument doc={privacyPolicy} />;
};

export default PrivacyPolicy;
