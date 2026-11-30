import { StripeBand } from "./StripeBand";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink/15 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="print-shadow-sm flex h-9 w-9 -rotate-6 items-center justify-center rounded-full border-2 border-ink bg-volt-red text-sm font-black text-paper">
            V
          </span>
          <span className="font-display text-xl tracking-widest text-ink uppercase">
            copify
          </span>
        </a>
        <nav className="hidden items-center gap-1 text-xs font-bold tracking-widest text-ink-soft uppercase sm:flex">
          <a
            href="#mac"
            className="rounded-[16px] px-4 py-2 transition hover:text-volt-red"
          >
            for Mac
          </a>
          <a
            href="#windows"
            className="rounded-[16px] px-4 py-2 transition hover:text-volt-blue"
          >
            for Windows
          </a>
          <a
            href="#about"
            className="rounded-[16px] px-4 py-2 transition hover:text-volt-gold"
          >
            about
          </a>
        </nav>
      </div>
      <StripeBand />
    </header>
  );
}
