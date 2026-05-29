import { i18n, Locale } from "../../i18n-config";
import { getDictionary } from "../lib/get-dictionary";
import "./globals.css";
import { Metadata } from "next";
import { ConsentBanner } from "../components/consent-banner";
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
  // Absolute base for generated metadata URLs (og:image, icon). Without this,
  // Next emits http://localhost:3000/... which social scrapers can't fetch.
  metadataBase: new URL("https://shahardahan.com"),
  title: "Shahar Dahan",
  description: "",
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
        {/* Google Consent Mode v2 — opt-out model: analytics is granted by
            default so GA collects on every page load; a visitor who clicks
            "Decline" on the banner is remembered and switched to denied. Ad
            signals stay denied (no advertising features used). Runs before
            gtag.js; rendered as a plain server-side <script> so the snippet is
            present in the initial HTML and Google can detect it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'granted'
              });
              try {
                if (localStorage.getItem('cookie-consent') === 'denied') {
                  gtag('consent', 'update', { analytics_storage: 'denied' });
                }
              } catch (e) {}
            `,
          }}
        />
        {/* Google tag (gtag.js) */}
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
        <title>{dictionary.meta.title}</title>
        <meta name="description" content={dictionary.meta.description} />
        <meta
          property="og:title"
          content={dictionary.meta.ogTitle ?? dictionary.meta.title}
        />
        <meta property="og:description" content={dictionary.meta.description} />
        {/* Self-referencing canonical + hreflang so Google indexes /en and
            /he as one bilingual page instead of flagging them duplicates. */}
        <link rel="canonical" href={canonical} />
        <link rel="alternate" hrefLang="en" href={`${baseUrl}/en`} />
        <link rel="alternate" hrefLang="he" href={`${baseUrl}/he`} />
        <link rel="alternate" hrefLang="x-default" href={`${baseUrl}/en`} />
      </head>
      <body
        className="antialiased min-h-screen w-full"
        style={{ background: "#0a0a0a", color: "#f5f3ee" }}
      >
        {props.children}
        <ConsentBanner lang={params.lang} dict={dictionary.consent} />
      </body>
    </html>
  );
}
