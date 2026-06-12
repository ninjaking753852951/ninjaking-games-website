import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with NinjaKing Games for publishing, press, partnerships, and business inquiries.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          Get in Touch
        </h1>
        <p className="mt-4 text-lg text-muted">
          Whether you&apos;re a publisher, journalist, platform holder, or
          potential partner — we read everything and reply to all serious
          inquiries.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <section aria-label="Contact form">
          <ContactForm />
        </section>

        <aside className="space-y-8">
          <div className="rounded-xl border border-edge bg-surface p-6">
            <h2 className="font-display text-sm font-semibold tracking-widest text-muted uppercase">
              Direct Email
            </h2>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-2 block font-medium text-accent-bright hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
            <p className="mt-2 text-sm text-muted">
              Prefer email? Reach us directly — we typically respond within a
              few business days.
            </p>
          </div>

          <div className="rounded-xl border border-edge bg-surface p-6">
            <h2 className="font-display text-sm font-semibold tracking-widest text-muted uppercase">
              Press
            </h2>
            <a
              href={`mailto:${siteConfig.pressEmail}`}
              className="mt-2 block font-medium text-accent-bright hover:underline"
            >
              {siteConfig.pressEmail}
            </a>
            <p className="mt-2 text-sm text-muted">
              Review keys, assets, and interview requests.
            </p>
          </div>

          <div className="rounded-xl border border-edge bg-surface p-6">
            <h2 className="font-display text-sm font-semibold tracking-widest text-muted uppercase">
              Follow Us
            </h2>
            <SocialLinks className="mt-3" />
          </div>
        </aside>
      </div>
    </div>
  );
}
