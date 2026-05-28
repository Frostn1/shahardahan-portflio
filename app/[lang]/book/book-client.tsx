"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Cal, { getCalApi } from "@calcom/embed-react";

interface BookDictionary {
  title: string;
  subtitle: string;
  back: string;
}

export default function BookClient({
  dictionary,
  lang,
}: {
  dictionary: BookDictionary;
  lang: string;
}) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  const BackIcon = lang === "he" ? ArrowRight : ArrowLeft;

  return (
    <section className="min-h-[calc(100vh-60px)] px-5 md:px-10 py-8 md:py-12 flex flex-col gap-6 items-stretch">
      <div className="max-w-5xl mx-auto w-full flex flex-col gap-4">
        <Link
          href={`/${lang}#contact`}
          className="inline-flex items-center gap-2 text-sm opacity-70 hover:opacity-100 transition-opacity w-fit"
        >
          <BackIcon className="h-4 w-4" />
          {dictionary.back}
        </Link>
        <h1 className="text-3xl md:text-5xl font-semibold">
          {dictionary.title}
        </h1>
        <p className="text-base md:text-lg opacity-80 max-w-2xl">
          {dictionary.subtitle}
        </p>
      </div>
      <div className="max-w-5xl mx-auto w-full flex-1 rounded-xl border border-border bg-card p-2 md:p-3 min-h-[640px]">
        <Cal
          namespace="30min"
          calLink="shahar-dahan-kmepms/30min"
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{
            layout: "month_view",
            language: lang,
          }}
        />
      </div>
    </section>
  );
}
