import { i18n, Locale } from "../../i18n-config";
import { getDictionary } from "../lib/get-dictionary";
import { siteIdentityLd } from "../lib/structured-data";
import "./globals.css";
import { Metadata } from "next";
import {
  Archivo_Black,
  Space_Grotesk,
  JetBrains_Mono,
  Heebo,
} from "next/font/google";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});
const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-heebo",
  display: "swap",
});

const baseUrl = "https://shahardahan.com";

// Per-locale defaults for every page. Pages (e.g. the service pages) override
// title, description, OpenGraph and canonical with their own generateMetadata.
export async function generateMetadata(props: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await props.params;
  const dictionary = await getDictionary(lang as Locale);
  const canonical = `${baseUrl}/${lang}`;
  return {
    // Absolute base for generated metadata URLs (og:image, icon, twitter image).
    metadataBase: new URL(baseUrl),
    title: `${dictionary.meta.title} | ${dictionary.navbar.subtitle}`,
    description: dictionary.meta.description,
    openGraph: {
      title: dictionary.meta.ogTitle ?? dictionary.meta.title,
      description: dictionary.meta.description,
      type: "website",
      url: canonical,
      siteName: "Shahar Dahan",
      locale: lang === "he" ? "he_IL" : "en_US",
    },
    // Self-referencing canonical + hreflang so Google indexes /en and /he as
    // one bilingual page instead of flagging them duplicates.
    alternates: {
      canonical,
      languages: {
        en: `${baseUrl}/en`,
        he: `${baseUrl}/he`,
        "x-default": `${baseUrl}/en`,
      },
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout(
  props: Readonly<{
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
  }>,
) {
  const params = await props.params;
  return (
    <html
      lang={params.lang}
      className={`dark ${archivoBlack.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${heebo.variable}`}
      dir={params.lang === "he" ? "rtl" : "ltr"}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Google tag (gtag.js) — runs directly, no consent gate.
            TODO (later): show the consent banner + Consent Mode for EU
            visitors only, based on geolocation. The banner component and its
            EN/HE copy are kept in app/components/consent-banner.tsx and the
            `consent` dictionary key for that. */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-4EBXRF29XY"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-4EBXRF29XY');
            `,
          }}
        />
        {/* Structured data: Person + ProfessionalService for rich results. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteIdentityLd()),
          }}
        />
      </head>
      <body
        className="antialiased min-h-screen w-full"
        style={{ background: "#0a0a0a", color: "#f5f3ee" }}
      >
        {props.children}
      </body>
    </html>
  );
}
