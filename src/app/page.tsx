import Link from "next/link";
import { ShurikenMark } from "@/components/Logo";
import { GameShowcase } from "@/components/GameShowcase";
import { SocialLinks } from "@/components/SocialLinks";
import { games } from "@/lib/games";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const [featured, ...rest] = games;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-edge">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-32 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
          <ShurikenMark className="absolute -right-20 top-12 h-80 w-80 text-surface-raised opacity-60" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <p className="font-display text-sm font-semibold tracking-[0.3em] text-accent uppercase">
            Independent Game Studio
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            We&apos;re {siteConfig.name}{" "}— a small, independent team crafting
            fast, focused action games with heart. Every project is built with
            the precision of a master&apos;s blade.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/games"
              className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
            >
              See our games
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-edge px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent-bright"
            >
              Work with us
            </Link>
          </div>
        </div>
      </section>

      {/* Games */}
      <section className="mx-auto max-w-6xl space-y-20 px-4 py-20 sm:px-6 sm:py-24">
        <div>
          <h2 className="font-display text-sm font-semibold tracking-[0.3em] text-accent uppercase">
            Our Games
          </h2>
          <p className="mt-2 max-w-2xl font-display text-3xl font-bold">
            From the dojo to your screen
          </p>
        </div>

        <GameShowcase game={featured} />
        {rest.map((game, index) => (
          <GameShowcase key={game.slug} game={game} reverse={index % 2 === 0} />
        ))}
      </section>

      {/* About teaser */}
      <section className="border-y border-edge bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-sm font-semibold tracking-[0.3em] text-accent uppercase">
              The Studio
            </h2>
            <p className="mt-2 font-display text-3xl font-bold">
              Built by players, for players
            </p>
            <p className="mt-4 text-muted">
              {siteConfig.name}{" "}was founded on a simple belief: small teams can
              make sharp, memorable games when they focus on what matters —
              tight gameplay, striking style, and respect for the player&apos;s
              time.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block text-sm font-semibold text-accent-bright hover:underline"
            >
              More about us →
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ["Gameplay first", "Mechanics before everything else."],
              ["Crafted, not assembled", "Every level placed by hand."],
              ["Player respect", "No padding, no dark patterns."],
              ["Community driven", "Built in the open with our players."],
            ].map(([title, blurb]) => (
              <li
                key={title}
                className="rounded-xl border border-edge bg-background p-5"
              >
                <h3 className="font-display font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold">
          Let&apos;s build something together
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Publishers, press, and partners — we&apos;d love to hear from you.
          Reach out through our contact form or find us on social.
        </p>
        <div className="mt-8 flex flex-col items-center gap-6">
          <Link
            href="/contact"
            className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
          >
            Get in touch
          </Link>
          <SocialLinks className="justify-center" />
        </div>
      </section>
    </>
  );
}
