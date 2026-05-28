import { i18n, Locale } from "../../i18n-config";
import { getDictionary } from "../lib/get-dictionary";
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
  return (
    <html
      lang={params.lang}
      className={`dark ${archivoBlack.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${heebo.variable}`}
      dir={params.lang === "he" ? "rtl" : "ltr"}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{dictionary.meta.title}</title>
        <meta name="description" content={dictionary.meta.description} />
        <meta property="og:title" content={dictionary.meta.title} />
        <meta property="og:description" content={dictionary.meta.description} />
        <meta
          property="og:image"
          content="https://ik.imagekit.io/seandahan/Shahar%20Images/WhatsApp%20Image%202025-12-09%20at%2013.18.39.jpeg"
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
