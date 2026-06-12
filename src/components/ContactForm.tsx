"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site";

const inquiryTypes = [
  "Publishing",
  "Press & Media",
  "Partnership",
  "Porting & Platforms",
  "Other",
];

type FormStatus = "idle" | "submitting" | "success" | "error";

/**
 * Submits to Netlify Forms via the static form defined in public/__forms.html.
 * Submissions only work on the Netlify deploy — locally this shows the error
 * state with a direct-email fallback.
 */
export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          formData as unknown as Record<string, string>,
        ).toString(),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-8 text-center">
        <h3 className="font-display text-xl font-bold">Message received</h3>
        <p className="mt-2 text-muted">
          Thanks for reaching out — we&apos;ll get back to you within a few
          business days.
        </p>
      </div>
    );
  }

  const fieldClasses =
    "w-full rounded-md border border-edge bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none";

  return (
    <form name="business-contact" onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="form-name" value="business-contact" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={fieldClasses}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
            Company <span className="text-muted">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company or outlet"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="topic" className="mb-1.5 block text-sm font-medium">
            Inquiry type
          </label>
          <select id="topic" name="topic" required className={fieldClasses}>
            {inquiryTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Tell us about your project or proposal..."
          className={fieldClasses}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-accent-bright">
          Something went wrong sending your message. Please email us directly
          at{" "}
          <a href={`mailto:${siteConfig.contactEmail}`} className="underline">
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-bright disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
