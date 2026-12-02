import { Suspense } from "react";
import { Locale } from "../../../i18n-config";
import { getDictionary } from "../../lib/get-dictionary";
import { GuidePage } from "../../components/guide/guide-page";

export default async function Guide(props: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);
  return (
    <Suspense fallback={null}>
      <GuidePage lang={lang} dict={dict} />
    </Suspense>
  );
}
