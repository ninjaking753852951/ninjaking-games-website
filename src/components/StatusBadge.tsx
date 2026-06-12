import type { GameStatus } from "@/lib/games";

const statusStyles: Record<GameStatus, { label: string; className: string }> = {
  released: {
    label: "Released",
    className: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  },
  "in-development": {
    label: "In Development",
    className: "border-accent/40 bg-accent/10 text-accent-bright",
  },
};

export function StatusBadge({ status }: { status: GameStatus }) {
  const { label, className } = statusStyles[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-display text-xs font-semibold tracking-widest uppercase ${className}`}
    >
      {label}
    </span>
  );
}
