import type { Metadata } from "next";
import { GameShowcase } from "@/components/GameShowcase";
import { games } from "@/lib/games";

export const metadata: Metadata = {
  title: "Our Games",
  description:
    "Explore the games of NinjaKing Games — from released titles to what's coming next.",
};

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">
          Our Games
        </h1>
        <p className="mt-4 text-lg text-muted">
          Everything we&apos;ve shipped and everything in the forge. Each game
          is hand-crafted by our small team with a focus on tight, satisfying
          play.
        </p>
      </header>

      <div className="mt-16 space-y-24">
        {games.map((game, index) => (
          <GameShowcase key={game.slug} game={game} reverse={index % 2 === 1} />
        ))}
      </div>
    </div>
  );
}
