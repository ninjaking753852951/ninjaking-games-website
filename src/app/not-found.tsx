import Link from "next/link";
import { ShurikenMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-32 text-center sm:px-6">
      <ShurikenMark className="h-16 w-16 text-accent" />
      <h1 className="mt-6 font-display text-4xl font-bold">404</h1>
      <p className="mt-3 max-w-md text-muted">
        This page vanished in a puff of smoke. It may have been moved, or it
        never existed at all.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
      >
        Return home
      </Link>
    </div>
  );
}
