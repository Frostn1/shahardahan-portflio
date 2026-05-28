import { Suspense } from "react";
import { Locale } from "../../../i18n-config";
import { getDictionary } from "../../lib/get-dictionary";
import { BookPage } from "../../components/book/book-page";

export default async function Book(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);
  return (
    <Suspense fallback={null}>
      <BookPage lang={lang} dict={dict} />
    </Suspense>
  );
}
