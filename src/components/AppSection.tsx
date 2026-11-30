import type { AppInfo } from "../data/apps";
import { AppCard } from "./AppCard";

const ICON_ACCENTS = {
  red: "bg-volt-red",
  blue: "bg-volt-blue",
  gold: "bg-volt-gold",
} as const;

export type Accent = keyof typeof ICON_ACCENTS;

export function AppSection({
  id,
  unit,
  icon,
  title,
  subtitle,
  apps,
  accent,
}: {
  id: string;
  unit: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  apps: AppInfo[];
  accent: Accent;
}) {
  return (
    <section id={id}>
      <div className="flex items-center gap-4">
        <div
          className={`print-shadow-sm flex h-14 w-14 items-center justify-center rounded-[10px] border-2 border-ink text-2xl ${ICON_ACCENTS[accent]}`}
        >
          {icon}
        </div>
        <div>
          <p className="text-xs font-extrabold tracking-[0.25em] text-volt-gold uppercase">
            {unit}
          </p>
          <h2 className="font-display text-2xl tracking-wide text-ink uppercase sm:text-3xl">
            {title}
          </h2>
          <p className="text-sm font-medium text-ink-soft">{subtitle}</p>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6">
        {apps.map((app, index) => (
          <AppCard key={index} app={app} />
        ))}
      </div>
    </section>
  );
}
