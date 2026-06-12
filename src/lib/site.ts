export interface SocialLink {
  name: string;
  href: string;
  icon: "x" | "bluesky" | "youtube" | "discord";
}

export const siteConfig = {
  name: "NinjaKing Games",
  tagline: "Small team. Sharp games.",
  description:
    "NinjaKing Games is an independent game studio crafting fast, focused action games with heart.",
  url: "https://ninjakinggames.com",
  contactEmail: "hello@ninjakinggames.com",
  pressEmail: "press@ninjakinggames.com",
} as const;

// Update these with your real profile URLs.
export const socialLinks: SocialLink[] = [
  { name: "X (Twitter)", href: "https://x.com/ninjakinggames", icon: "x" },
  {
    name: "Bluesky",
    href: "https://bsky.app/profile/ninjakinggames.com",
    icon: "bluesky",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@ninjakinggames",
    icon: "youtube",
  },
  { name: "Discord", href: "https://discord.gg/ninjakinggames", icon: "discord" },
];
