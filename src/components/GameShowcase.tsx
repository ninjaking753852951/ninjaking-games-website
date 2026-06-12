import Image from "next/image";
import { StatusBadge } from "@/components/StatusBadge";
import { assetPath } from "@/lib/assets";
import type { Game } from "@/lib/games";

export function GameShowcase({
  game,
  reverse = false,
}: {
  game: Game;
  reverse?: boolean;
}) {
  return (
    <article
      id={game.slug}
      className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 lg:gap-12"
    >
      <div
        className={`overflow-hidden rounded-xl border border-edge ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={assetPath(game.image)}
          alt={`${game.title} key art`}
          width={1200}
          height={675}
          className="h-auto w-full"
        />
      </div>

      <div className={reverse ? "lg:order-1" : ""}>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={game.status} />
          <span className="text-sm text-muted">
            {game.platforms.join(" · ")} — {game.releaseYear}
          </span>
        </div>

        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
          {game.title}
        </h2>
        <p className="mt-2 text-lg text-accent-bright">{game.tagline}</p>

        {game.description.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="mt-4 text-muted">
            {paragraph}
          </p>
        ))}

        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {game.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <span aria-hidden="true" className="mt-0.5 text-accent">
                ✦
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {game.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                index === 0
                  ? "rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
                  : "rounded-md border border-edge px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent-bright"
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
