"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const topics = [
  "Bulk / B2B purchasing",
  "Refurbished devices",
  "Customer return stock",
  "After-sales support",
  "Partnership",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (!data.name || !data.email || !data.message) {
      setStatus("error");
      setError("Please fill in your name, email and message.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again or email us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="card flex flex-col items-start gap-3 p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 12L10 18L20 6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="text-[19px] font-semibold tracking-tight">Message sent</h3>
        <p className="text-[15px] text-muted">
          Thanks for reaching out. A member of the Tradixo team will reply within one
          business day.
        </p>
        <button type="button" className="btn-outline mt-2" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-8" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-ink">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Elena García"
            className="w-full rounded-lg border border-line bg-cloud px-4 py-2.5 text-[15px] outline-none transition-colors focus:border-brand-600"
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-[13px] font-medium text-ink">
            Company (optional)
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your company"
            className="w-full rounded-lg border border-line bg-cloud px-4 py-2.5 text-[15px] outline-none transition-colors focus:border-brand-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className="w-full rounded-lg border border-line bg-cloud px-4 py-2.5 text-[15px] outline-none transition-colors focus:border-brand-600"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-[13px] font-medium text-ink">
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+34 600 000 000"
            className="w-full rounded-lg border border-line bg-cloud px-4 py-2.5 text-[15px] outline-none transition-colors focus:border-brand-600"
          />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="mb-1.5 block text-[13px] font-medium text-ink">
          I'm getting in touch about
        </label>
        <select
          id="topic"
          name="topic"
          defaultValue={topics[0]}
          className="w-full rounded-lg border border-line bg-cloud px-4 py-2.5 text-[15px] outline-none transition-colors focus:border-brand-600"
        >
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-[13px] font-medium text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what you're looking for — device types, quantities, timelines…"
          className="w-full resize-none rounded-lg border border-line bg-cloud px-4 py-2.5 text-[15px] outline-none transition-colors focus:border-brand-600"
        />
      </div>

      {error && (
        <p role="alert" className="text-[14px] font-medium text-red-600">
          {error}
        </p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
        {status === "loading" ? "Sending…" : "Send message"}
      </button>

      <p className="text-[12px] leading-relaxed text-muted">
        By submitting, you agree to our{" "}
        <a href="/privacy-policy" className="underline hover:text-ink">
          Privacy Policy
        </a>
        . We'll only use your details to respond to your enquiry.
      </p>
    </form>
  );
}
