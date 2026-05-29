"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { T, Dict } from "../theme";
import { useSite } from "../context";
import { Arrow, Eyebrow, PrimaryBtn } from "../atoms";

export function Apply({ dict }: { dict: Dict }) {
  const { lang } = useSite();
  const router = useRouter();
  const a = dict.apply;
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (form.name) params.set("name", form.name);
    if (form.email) params.set("email", form.email);
    if (form.phone) params.set("phone", form.phone);
    if (form.goal) params.set("plan", form.goal);
    const qs = params.toString();
    router.push(`/${lang}/book${qs ? `?${qs}` : ""}`);
  };

  return (
    <section
      id="apply"
      className="rd-pad-y"
      style={{ borderBottom: `1px solid ${T.line}` }}
    >
      <div
        className="rd-grid-2"
        style={{
          gridTemplateColumns: "1fr 1.2fr",
          gap: 64,
          alignItems: "flex-start",
        }}
      >
        <div>
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2
            className="rd-display rd-display-lg"
            style={{
              fontFamily: T.display,
              fontSize: 76,
              color: T.ink,
              lineHeight: 0.95,
              letterSpacing: "-0.01em",
              marginTop: 18,
              marginBottom: 0,
              fontWeight: 400,
            }}
          >
            {a.h_1} <br />
            <span style={{ color: T.accent }}>{a.h_accent}</span>
          </h2>
          <p
            style={{
              marginTop: 24,
              color: T.dim2,
              fontSize: 20,
              lineHeight: 1.5,
              maxWidth: 480,
            }}
          >
            {a.intro}
          </p>
        </div>

        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column" }}>
          <FieldLine
            label={a.fields.name}
            value={form.name}
            onChange={(v) => setForm({ ...form, name: v })}
            required
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 24,
            }}
          >
            <FieldLine
              label={a.fields.email}
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              required
            />
            <FieldLine
              label={a.fields.phone}
              type="tel"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
            />
          </div>
          <FieldLine
            label={a.fields.goal}
            value={form.goal}
            onChange={(v) => setForm({ ...form, goal: v })}
          />
          <div
            style={{
              marginTop: 32,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <Eyebrow>{a.note}</Eyebrow>
            <PrimaryBtn type="submit">
              {a.cta} <Arrow size={14} color="#fff" />
            </PrimaryBtn>
          </div>
        </form>
      </div>
    </section>
  );
}

function FieldLine({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div style={{ paddingTop: 22 }}>
      <label
        style={{
          fontFamily: T.mono,
          fontSize: 10,
          color: T.dim,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          display: "block",
        }}
      >
        {label}
        {required && <span style={{ color: T.accent }}> *</span>}
      </label>
      <input
        className="rd-input"
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
