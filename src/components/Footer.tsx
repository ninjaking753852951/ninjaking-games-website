import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-edge bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs space-y-3">
            <Link href="/" aria-label="NinjaKing Games — home">
              <Logo />
            </Link>
            <p className="text-sm text-muted">{siteConfig.description}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-sm font-semibold tracking-widest text-muted uppercase">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/games" className="text-muted hover:text-foreground">
                  Our Games
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-foreground">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-foreground">
                  Business Inquiries
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-semibold tracking-widest text-muted uppercase">
              Follow Us
            </h2>
            <SocialLinks className="mt-3" />
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-4 block text-sm text-muted hover:text-foreground"
            >
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-edge pt-6 text-xs text-muted">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
