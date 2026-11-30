import { LegalDocument } from "../../components/legal/legal-document";
import { consumerHealthData } from "../../lib/legal-content";

// Required by Washington's My Health My Data Act; English on both locales.
export default function ConsumerHealthData() {
  return <LegalDocument doc={consumerHealthData} lang="en" />;
}
