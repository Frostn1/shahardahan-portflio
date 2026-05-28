"use client";

import { createContext, useContext } from "react";
import type { Locale } from "../../../i18n-config";

export interface SiteCtxValue {
  lang: Locale;
  setLang: (l: Locale) => void;
  openBooking: (track?: string) => void;
}

export const SiteCtx = createContext<SiteCtxValue>({
  lang: "en",
  setLang: () => {},
  openBooking: () => {},
});

export const useSite = () => useContext(SiteCtx);
