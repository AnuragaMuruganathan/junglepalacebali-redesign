"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Errors = Partial<Record<"firstName" | "email" | "vision", string>>;

export function InquiryForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ name: string; delivered: boolean } | null>(null);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const vision = String(data.get("vision") || "").trim();
    const next: Errors = {};
    if (!firstName) next.firstName = "Enter your first name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter an email like name@example.com.";
    if (!vision) next.vision = "Tell us a little about your event.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setSending(true);
    setFailure("");
    try {
      const res = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "We couldn't send your inquiry just now. Please try again in a minute.");
      setSent({ name: firstName, delivered: json.delivered !== false });
    } catch (err) {
      setFailure(err instanceof Error ? err.message : "We couldn't send your inquiry just now. Please try again in a minute.");
    } finally {
      setSending(false);
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <span className="field__error" id={`${k}-error`} role="alert">
        {errors[k]}
      </span>
    ) : null;

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="done" className="form-done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status">
          <h3>Thank you, {sent.name}.</h3>
          {sent.delivered ? (
            <p>Your inquiry has been sent. We&rsquo;ll be in touch personally to talk through your dates and vision.</p>
          ) : (
            <p>This preview isn&rsquo;t connected to an inbox yet, so your inquiry was not delivered.</p>
          )}
        </motion.div>
      ) : (
        <motion.form key="form" className="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0, y: -8 }}>
          <label className="field">
            <span>First name *</span>
            <input name="firstName" autoComplete="given-name" aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? "firstName-error" : undefined} />
            {err("firstName")}
          </label>
          <label className="field">
            <span>Last name</span>
            <input name="lastName" autoComplete="family-name" />
          </label>
          <label className="field">
            <span>Email *</span>
            <input name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            {err("email")}
          </label>
          <label className="field">
            <span>Company name</span>
            <input name="company" autoComplete="organization" />
          </label>
          <label className="field">
            <span>Phone</span>
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" />
          </label>
          <label className="field">
            <span>Type of event</span>
            <select name="eventType" defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>Retreat</option>
              <option>Mastermind</option>
              <option>Creative immersion</option>
              <option>Workshop or training</option>
              <option>Other</option>
            </select>
          </label>
          <label className="field field--wide">
            <span>Tell us about your vision *</span>
            <textarea name="vision" rows={3} aria-invalid={!!errors.vision} aria-describedby={errors.vision ? "vision-error" : undefined} />
            {err("vision")}
          </label>
          {failure && (
            <p className="field__error field--wide" role="alert">
              {failure}
            </p>
          )}
          <button type="submit" className="btn btn--olive field--wide" disabled={sending} aria-busy={sending}>
            {sending ? "Sending…" : "Send inquiry"}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
