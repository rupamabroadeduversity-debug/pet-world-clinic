"use client";

import { useState } from "react";

export function ContactForm({ whatsappUrl }) {
  const [formState, setFormState] = useState({
    name: "",
    petType: "",
    callback: "",
    note: "",
  });

  const [didSubmit, setDidSubmit] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.assign(buildWhatsappUrl());
    setDidSubmit(true);
  };

  const buildWhatsappUrl = () => {
    const message = [
      "Hello Pet World Clinic,",
      "",
      `Name: ${formState.name || "Not provided"}`,
      `Pet type: ${formState.petType || "Not provided"}`,
      `Preferred callback time: ${formState.callback || "Not provided"}`,
      `Note: ${formState.note || "Not provided"}`,
    ].join("\n");

    return `${whatsappUrl}?text=${encodeURIComponent(message)}`;
  };

  return (
    <form
      className="glass-panel flex flex-col gap-5 p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
          Request a callback
        </p>
        <h3 className="font-display text-3xl text-[color:var(--ink)]">
          Send a prefilled WhatsApp enquiry
        </h3>
        <p className="text-sm leading-7 text-[color:var(--muted)] sm:text-base">
          This demo form opens WhatsApp with your note, so the clinic can review
          the details in one place.
        </p>
      </div>

      <label className="grid gap-2 text-sm font-medium text-[color:var(--ink)]">
        Your name
        <input
          required
          type="text"
          name="name"
          value={formState.name}
          onChange={handleChange}
          className="rounded-2xl border border-[color:var(--line)] bg-white/85 px-4 py-3 outline-none transition focus:border-[color:var(--primary)]"
          placeholder="Pet parent name"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[color:var(--ink)]">
        Pet type
        <input
          type="text"
          name="petType"
          value={formState.petType}
          onChange={handleChange}
          className="rounded-2xl border border-[color:var(--line)] bg-white/85 px-4 py-3 outline-none transition focus:border-[color:var(--primary)]"
          placeholder="Dog, cat, bird, or other"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[color:var(--ink)]">
        Preferred callback time
        <input
          type="text"
          name="callback"
          value={formState.callback}
          onChange={handleChange}
          className="rounded-2xl border border-[color:var(--line)] bg-white/85 px-4 py-3 outline-none transition focus:border-[color:var(--primary)]"
          placeholder="Example: Today after 6 pm"
        />
      </label>

      <label className="grid gap-2 text-sm font-medium text-[color:var(--ink)]">
        Short note
        <textarea
          name="note"
          value={formState.note}
          onChange={handleChange}
          rows={4}
          className="rounded-2xl border border-[color:var(--line)] bg-white/85 px-4 py-3 outline-none transition focus:border-[color:var(--primary)]"
          placeholder="Share symptoms, grooming request, or anything helpful."
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-[color:var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--accent)]"
      >
        Open WhatsApp
      </button>

      <a
        href={buildWhatsappUrl()}
        className="text-sm font-medium text-[color:var(--primary)] underline decoration-[color:var(--primary-soft)] underline-offset-4"
        target="_blank"
        rel="noreferrer"
      >
        Prefer a new tab? Open this message in WhatsApp Web.
      </a>

      {didSubmit ? (
        <p className="text-sm text-[color:var(--muted)]">
          WhatsApp opened with your draft message. You can edit it before
          sending.
        </p>
      ) : null}
    </form>
  );
}
