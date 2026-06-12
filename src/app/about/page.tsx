import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet NinjaKing Games — an independent studio crafting fast, focused action games with heart.",
};

const values = [
  {
    title: "Gameplay first",
    body: "A game lives or dies by how it feels in your hands. We prototype fast, playtest relentlessly, and cut anything that doesn't serve the core loop.",
  },
  {
    title: "Crafted, not assembled",
    body: "No procedurally-stamped filler, no checkbox features. Every level, encounter, and animation is placed with intent by a human who cares.",
  },
  {
    title: "Respect for the player",
    body: "Your time and trust matter. Our games are fairly priced, free of dark patterns, and designed to be finished — not to keep you on a treadmill.",
  },
  {
    title: "Built in the open",
    body: "We share progress early, listen to our community, and let player feedback shape what we ship. The best ideas often come from outside the studio.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          Who We Are
        </h1>
        <p className="mt-4 text-lg text-muted">{siteConfig.tagline}</p>
      </header>

      <section className="mt-12 max-w-3xl space-y-5 text-muted">
        <p>
          {siteConfig.name}{" "}is an independent game studio built around one
          idea: a small, dedicated team with a clear vision can make games that
          stand shoulder-to-shoulder with anything in the industry.
        </p>
        <p>
          We grew up on arcade classics and razor-sharp action games — the kind
          you could pick up in seconds but spend years mastering. That DNA runs
          through everything we make: fast, readable, deeply replayable games
          with a striking visual identity.
        </p>
        <p>
          Today we&apos;re shipping our own titles and building the next one in
          the open with our community. If that sounds like something you want
          to be part of — as a player, a partner, or a publisher —{" "}
          <Link
            href="/contact"
            className="text-accent-bright hover:underline"
          >
            we&apos;d love to hear from you
          </Link>
          .
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-sm font-semibold tracking-[0.3em] text-accent uppercase">
          What We Believe
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-edge bg-surface p-6"
            >
              <h3 className="font-display text-lg font-bold">{value.title}</h3>
              <p className="mt-2 text-sm text-muted">{value.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-xl border border-edge bg-surface p-8 text-center sm:p-12">
        <h2 className="font-display text-2xl font-bold">
          Want to work with us?
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          We&apos;re always open to conversations with publishers, platforms,
          press, and fellow developers.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
        >
          Get in touch
        </Link>
      </section>
    </div>
  );
}
