import { Suspense } from "react";
import { Locale } from "../../../i18n-config";
import { getDictionary } from "../../lib/get-dictionary";
import { ApplyPage } from "../../components/apply/apply-page";

export default async function Apply(props: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);
  return (
    <Suspense fallback={null}>
      <ApplyPage lang={lang} dict={dict} />
    </Suspense>
  );
}
