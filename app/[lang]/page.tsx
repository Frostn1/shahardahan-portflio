import { getDictionary } from "../lib/get-dictionary";
import { Locale } from "../../i18n-config";
import { RaceDay } from "../components/race-day/race-day";

export default async function IndexPage(props: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await props.params;

  const [en, he] = await Promise.all([getDictionary("en"), getDictionary("he")]);

  return (
    <RaceDay
      initialLang={lang}
      dictionaries={{ en, he }}
    />
  );
}
