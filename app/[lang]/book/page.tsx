import { Locale } from "../../../i18n-config";
import { getDictionary } from "../../lib/get-dictionary";
import BookClient from "./book-client";

export default async function BookPage(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await props.params;
  const dictionary = await getDictionary(lang);
  return <BookClient dictionary={dictionary.main.book} lang={lang} />;
}
