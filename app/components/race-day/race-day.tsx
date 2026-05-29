"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Locale } from "../../../i18n-config";
import { Dict } from "./theme";
import { SiteCtx, SiteCtxValue } from "./context";
import { Nav } from "./sections/nav";
import { Hero } from "./sections/hero";
import { Stats } from "./sections/stats";
import { About } from "./sections/about";
import { Process } from "./sections/process";
import { Packages } from "./sections/packages";
import { Marquee } from "./sections/marquee";
import { Testimonials } from "./sections/testimonials";
import { FAQ } from "./sections/faq";
import { Apply } from "./sections/apply";
import { Contact } from "./sections/contact";
import { Footer } from "./sections/footer";
import { FloatingCta } from "./sections/floating-cta";

export function RaceDay({
  initialLang,
  dictionaries,
}: {
  initialLang: Locale;
  dictionaries: Record<Locale, Dict>;
}) {
  const [lang, setLangState] = useState<Locale>(initialLang);
  const router = useRouter();

  const dict = dictionaries[lang].main;
  const navDict = dictionaries[lang].navbar;

  const setLang = (l: Locale) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      const newPath = path.replace(/^\/(en|he)/, `/${l}`) || `/${l}`;
      window.history.replaceState(null, "", newPath + window.location.hash);
    }
  };

  useEffect(() => {
    document.body.dir = lang === "he" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const ctx = useMemo<SiteCtxValue>(
    () => ({
      lang,
      setLang,
      openBooking: () => {
        // Book Intro Call CTAs always open a clean /book — no prefill.
        // The Apply form is the only path that intentionally prefills.
        router.push(`/${lang}/book`);
      },
    }),
    [lang, router],
  );

  return (
    <SiteCtx.Provider value={ctx}>
      <Nav navDict={navDict} />
      <Hero dict={dict} />
      <Stats stats={dict.stats} />
      <About dict={dict} />
      <Process dict={dict} />
      <Packages dict={dict} />
      <Marquee items={dict.marquee} />
      <Testimonials dict={dict} />
      <Apply dict={dict} />
      <FAQ dict={dict} />
      <Contact dict={dict} />
      <Footer dict={dict} />
      <FloatingCta label={navDict.cta} />
    </SiteCtx.Provider>
  );
}
