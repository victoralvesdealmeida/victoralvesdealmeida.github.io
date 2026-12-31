"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/data/site";
import { useI18n } from "@/i18n/useI18n";

type FormStatus = "idle" | "submitting" | "success" | "error" | "invalid-email";

export default function ContactForm() {
  const { t } = useI18n();
  const copy = t.contact;
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement;
    if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.value.trim())) {
      setStatus("invalid-email");
      email.focus();
      return;
    }
    setStatus("submitting");

    try {
      const response = await fetch(site.contactFormEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error(`Formspree request failed: ${response.status}`);

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function handleChange() {
    if (status === "success" || status === "error" || status === "invalid-email") setStatus("idle");
  }

  return (
    <form
      id="contact-form"
      className="contact-form"
      action={site.contactFormEndpoint}
      method="POST"
      onSubmit={handleSubmit}
      onChange={handleChange}
      aria-labelledby="contact-form-title"
    >
      <div className="contact-form__intro">
        <p className="contact-form__label">
          <span className="contact-form__mark" aria-hidden="true">
            ✦
          </span>
          {copy.formLabel}
        </p>
        <h3 id="contact-form-title" className="contact-form__title">
          {copy.formTitle}
        </h3>
        <p className="contact-form__text">{copy.formText}</p>
      </div>

      <div className="contact-form__fields">
        <input type="hidden" name="_subject" defaultValue={copy.formSubject} />

        <label className="contact-form__field">
          <span>{copy.formEmailLabel}</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder={copy.formEmailPlaceholder}
            aria-invalid={status === "invalid-email" || undefined}
            aria-describedby={status === "invalid-email" ? "contact-form-status" : undefined}
            required
          />
        </label>

        <label className="contact-form__field">
          <span>{copy.formMessageLabel}</span>
          <textarea
            name="message"
            rows={5}
            placeholder={copy.formMessagePlaceholder}
            required
          />
        </label>

        <input
          className="contact-form__honeypot"
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="contact-form__footer">
          <button
            className="btn btn--primary contact-form__submit"
            type="submit"
            disabled={status === "submitting"}
          >
            <Send size={16} aria-hidden="true" />
            {status === "submitting" ? copy.formSending : copy.formSubmit}
          </button>

          <p
            id="contact-form-status"
            className={`contact-form__status${
              status === "success" ? " is-success" : status === "error" || status === "invalid-email" ? " is-error" : ""
            }`}
            role="status"
            aria-live="polite"
          >
            {status === "success" && copy.formSuccess}
            {status === "invalid-email" && copy.formInvalidEmail}
            {status === "error" && copy.formError}
          </p>
        </div>
      </div>
    </form>
  );
}
