"use client";

import { FormEvent, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getDictionary } from "@/lib/get-dictionary";
import { Eyebrow, ArrowForward } from "../ui/atoms";

const SOCIALS = [
  {
    key: "instagram",
    url: "https://www.instagram.com/coachdahan_/",
  },
  {
    key: "linkedin",
    url: "https://www.linkedin.com/company/shahar-dahan-results-driven-coaching/?viewAsMember=true",
  },
  {
    key: "facebook",
    url: "https://www.facebook.com/profile.php?id=100087787164428",
  },
];

const Contact = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"]["contact"];
}) => {
  const router = useRouter();
  const params = useParams<{ lang: string }>();
  const lang = params?.lang ?? "he";
  const form = dictionary.form;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("");
  const [notes, setNotes] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const qs = new URLSearchParams({ name, phone, goal, notes });
    router.push(`/${lang}/book?${qs.toString()}`);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <Eyebrow num="07">{dictionary.callToAction}</Eyebrow>
          <h2 className="display contact-display">
            <span className="display-line">{dictionary.headline1}</span>
            <span className="display-line italic">{dictionary.headline2}</span>
            <span className="display-line">
              <span className="display-mark">{dictionary.headline3}</span>
            </span>
          </h2>
          {dictionary.lede && <p className="contact-lede">{dictionary.lede}</p>}
          <div className="contact-direct">
            <a
              className="contact-pill"
              href={`https://wa.me/+972525216872?text=${encodeURIComponent(
                dictionary.whatsappText,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-pill-icon" aria-hidden="true" />
              {dictionary.socials.whatsapp}
            </a>
            <a className="contact-pill ghost" href="tel:+972525216872" dir="ltr">
              052-521-6872
            </a>
          </div>
          <ul className="contact-social">
            {SOCIALS.map(({ key, url }) => (
              <li key={key}>
                <a href={url} target="_blank" rel="noreferrer">
                  {dictionary.socials[key as keyof typeof dictionary.socials]} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="form-row">
            <label>
              <span>{form.name}</span>
              <input
                type="text"
                required
                placeholder={form.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              <span>{form.phone}</span>
              <input
                type="tel"
                required
                placeholder={form.phonePlaceholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              <span>{form.goal}</span>
              <select
                required
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                <option value="" disabled>
                  {form.goalPlaceholder}
                </option>
                {form.goalOptions.map((o: string) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="form-row">
            <label>
              <span>{form.notes}</span>
              <textarea
                rows={3}
                placeholder={form.notesPlaceholder}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
          </div>
          <button type="submit" className="cta-primary cta-big form-submit">
            <span>{form.submit}</span>
            <ArrowForward />
          </button>
          <p className="form-fine">{form.fine}</p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
