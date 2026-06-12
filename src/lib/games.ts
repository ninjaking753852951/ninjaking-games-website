export type GameStatus = "released" | "in-development";

export interface GameLink {
  label: string;
  href: string;
}

export interface Game {
  slug: string;
  title: string;
  status: GameStatus;
  tagline: string;
  description: string[];
  features: string[];
  platforms: string[];
  releaseYear: string;
  /** Key art shown on the site. Replace the placeholder SVGs in /public/games. */
  image: string;
  links: GameLink[];
}

// Placeholder titles and copy — swap in your real games, store links, and key art.
export const games: Game[] = [
  {
    slug: "shuriken-tempest",
    title: "Shuriken Tempest",
    status: "released",
    tagline: "A lightning-fast 2D action platformer where every throw counts.",
    description: [
      "Master the art of the blade in a storm-torn world. Dash, deflect, and unleash a whirlwind of shuriken across hand-crafted levels that reward precision and punish hesitation.",
      "Built for players who love tight controls and the thrill of a perfect run, Shuriken Tempest pairs razor-sharp combat with a striking visual style.",
    ],
    features: [
      "60+ hand-crafted levels across five regions",
      "Precision movement: dash, wall-run, and deflect",
      "Boss duels that test everything you've learned",
      "Speedrun mode with global leaderboards",
    ],
    platforms: ["PC (Steam)", "itch.io"],
    releaseYear: "2024",
    image: "/games/shuriken-tempest.svg",
    links: [
      { label: "Buy on Steam", href: "https://store.steampowered.com" },
      { label: "Buy on itch.io", href: "https://itch.io" },
    ],
  },
  {
    slug: "emberfall",
    title: "Emberfall",
    status: "in-development",
    tagline: "A stealth-action roguelite set in the ashes of a fallen empire.",
    description: [
      "The empire burned in a single night. Now its silent guardians walk the embers. Slip through ever-shifting ruins, strike from the shadows, and uncover what really set the world alight.",
      "Emberfall blends methodical stealth with explosive, high-risk combat — every run tells a different story, and every shadow hides a choice.",
    ],
    features: [
      "Procedurally remixed ruins — no two runs alike",
      "Stealth or steel: layered combat that rewards both",
      "A mystery told in fragments across runs",
      "Original soundtrack recorded with live taiko",
    ],
    platforms: ["PC (Steam)"],
    releaseYear: "TBA",
    image: "/games/emberfall.svg",
    links: [
      { label: "Wishlist on Steam", href: "https://store.steampowered.com" },
    ],
  },
];

export const releasedGames = games.filter((g) => g.status === "released");
export const inDevelopmentGames = games.filter(
  (g) => g.status === "in-development",
);
