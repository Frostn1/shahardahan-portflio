"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Cal, { getCalApi } from "@calcom/embed-react";
import { ArrowBack } from "../../components/ui/atoms";

interface BookDictionary {
  title: string;
  subtitle: string;
  back: string;
  summaryName: string;
  summaryPhone: string;
  summaryGoal: string;
  summaryNotes: string;
}

export default function BookClient({
  dictionary,
  lang,
}: {
  dictionary: BookDictionary;
  lang: string;
}) {
  const params = useSearchParams();
  const name = params?.get("name") ?? "";
  const phone = params?.get("phone") ?? "";
  const goal = params?.get("goal") ?? "";
  const notes = params?.get("notes") ?? "";

  const combinedNotes = useMemo(() => {
    const parts: string[] = [];
    if (goal) parts.push(`${dictionary.summaryGoal}: ${goal}`);
    if (notes) parts.push(`${dictionary.summaryNotes}: ${notes}`);
    return parts.join("\n");
  }, [goal, notes, dictionary]);

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <section className="book-page">
      <div className="book-inner">
        <div className="book-head">
          <Link href={`/${lang}#contact`} className="book-back">
            <ArrowBack size={16} />
            <span>{dictionary.back}</span>
          </Link>
          <h1 className="h-display" style={{ marginTop: 18 }}>
            {dictionary.title}
          </h1>
          <p className="book-subtitle">{dictionary.subtitle}</p>
          {(name || phone || goal) && (
            <ul className="book-summary">
              {name && (
                <li>
                  <b>{dictionary.summaryName}:</b> {name}
                </li>
              )}
              {phone && (
                <li>
                  <b>{dictionary.summaryPhone}:</b> {phone}
                </li>
              )}
              {goal && (
                <li>
                  <b>{dictionary.summaryGoal}:</b> {goal}
                </li>
              )}
            </ul>
          )}
        </div>
        <div className="cal-wrap">
          <Cal
            namespace="30min"
            calLink="shahar-dahan-kmepms/30min"
            style={{ width: "100%", height: "100%", overflow: "scroll" }}
            config={{
              layout: "month_view",
              theme: "light",
              language: lang,
              name,
              notes: combinedNotes,
              smsReminderNumber: phone,
            }}
          />
        </div>
      </div>
    </section>
  );
}
