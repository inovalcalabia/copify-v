import type { AppInfo } from "../data/apps";

export function AppCard({ app }: { app: AppInfo }) {
  return (
    <div className="print-shadow flex flex-col rounded-[10px] border-2 border-ink bg-paper-dark/60 p-6 transition duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--color-ink)]">
      <p className="flex-1 text-sm leading-relaxed text-ink-soft">
        {app.description}
      </p>
      <a
        href={app.downloadUrl}
        className="mt-6 inline-flex items-center justify-center rounded-[10px] border-2 border-ink bg-ink px-4 py-2.5 text-sm font-bold tracking-widest text-paper uppercase transition hover:bg-transparent hover:text-ink"
      >
        download →
      </a>
    </div>
  );
}
