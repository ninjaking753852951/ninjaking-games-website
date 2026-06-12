export function ShurikenMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2l3.2 7.6L28 6.8l-4.8 6L30 16l-6.8 3.2L28 25.2l-8.8-2.8L16 30l-3.2-7.6L4 25.2l4.8-6L2 16l6.8-3.2L4 6.8l8.8 2.8L16 2z"
        fill="currentColor"
      />
      <circle cx="16" cy="16" r="3" fill="var(--color-background)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <ShurikenMark className="h-7 w-7 text-accent" />
      <span className="font-display text-lg font-bold tracking-wide uppercase">
        NinjaKing <span className="text-accent">Games</span>
      </span>
    </span>
  );
}
