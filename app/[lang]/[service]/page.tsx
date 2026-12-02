import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { i18n, type Locale } from "../../../i18n-config";
import { getDictionary } from "../../lib/get-dictionary";
import { faqPageLd, serviceLd } from "../../lib/structured-data";
import { ServicePage } from "../../components/service/service-page";
import {
  SERVICE_PAGES,
  SERVICE_SLUGS,
  isServiceSlug,
} from "../../lib/service-pages";

const baseUrl = "https://shahardahan.com";

// Only the three service slugs exist; unknown slugs hit notFound() below.
// (dynamicParams = false breaks these pages on Cloudflare/OpenNext, which
// renders prerendered pages on demand when its cache misses.)

export function generateStaticParams() {
  return i18n.locales.flatMap((lang) =>
    SERVICE_SLUGS.map((service) => ({ lang, service })),
  );
}

type Props = { params: Promise<{ lang: Locale; service: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, service } = await props.params;
  if (!isServiceSlug(service)) return {};
  const c = SERVICE_PAGES[service][lang];
  const url = `${baseUrl}/${lang}/${service}`;
  return {
    title: { absolute: c.title },
    description: c.description,
    openGraph: {
      title: c.title,
      description: c.description,
      type: "website",
      url,
      siteName: "Shahar Dahan",
      locale: lang === "he" ? "he_IL" : "en_US",
    },
    alternates: {
      canonical: url,
      languages: {
        en: `${baseUrl}/en/${service}`,
        he: `${baseUrl}/he/${service}`,
        "x-default": `${baseUrl}/en/${service}`,
      },
    },
  };
}

export default async function Service(props: Props) {
  const { lang, service } = await props.params;
  if (!isServiceSlug(service)) notFound();
  const dict = await getDictionary(lang);
  const c = SERVICE_PAGES[service][lang];
  const url = `${baseUrl}/${lang}/${service}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd(c.faq)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceLd({ name: c.eyebrow, description: c.description, url })),
        }}
      />
      <ServicePage
        lang={lang}
        slug={service}
        siteTitle={dict.navbar.title}
        siteSubtitle={dict.navbar.subtitle}
      />
    </>
  );
}
