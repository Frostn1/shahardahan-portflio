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

export const metadata: Metadata = {
  // Absolute base for generated metadata URLs (og:image, icon, twitter image).
  // Without this, Next emits http://localhost:3000/... which social scrapers
  // can't fetch. Title, description and OpenGraph tags are set per-locale in the
  // manual <head> below — keeping them out of here avoids duplicate <title>/
  // og:title tags (Next would otherwise emit its own copy).
  metadataBase: new URL("https://shahardahan.com"),
};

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
  const dictionary = await getDictionary(params.lang as Locale);
  const baseUrl = "https://shahardahan.com";
  const canonical = `${baseUrl}/${params.lang}`;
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
        <title>{`${dictionary.meta.title} | ${dictionary.navbar.subtitle}`}</title>
        <meta name="description" content={dictionary.meta.description} />
        <meta
          property="og:title"
          content={dictionary.meta.ogTitle ?? dictionary.meta.title}
        />
        <meta property="og:description" content={dictionary.meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:site_name" content="Shahar Dahan" />
        <meta
          property="og:locale"
          content={params.lang === "he" ? "he_IL" : "en_US"}
        />
        {/* Self-referencing canonical + hreflang so Google indexes /en and
            /he as one bilingual page instead of flagging them duplicates. */}
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href={`${baseUrl}/en`} />
        <link rel="alternate" hrefLang="he" href={`${baseUrl}/he`} />
        <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/en`} />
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
