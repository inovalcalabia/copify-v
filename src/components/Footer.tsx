import { StripeBand } from "./StripeBand";

export function Footer() {
  return (
    <footer id="about">
      <StripeBand />
      <div className="bg-ink py-14 text-center">
        <p className="font-display text-xl tracking-widest text-paper uppercase">
          copify <span className="text-volt-red-soft">v</span>
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm font-medium text-paper/60">
          a small studio making small apps. no funding, no roadmap, just
          things we wanted to use ourselves.
        </p>
        <div className="mt-6 flex justify-center gap-6 text-xs font-bold tracking-widest text-paper/60 uppercase">
          <a href="#" className="transition hover:text-volt-gold-soft">
            support
          </a>
          <a href="#" className="transition hover:text-volt-gold-soft">
            twitter
          </a>
          <a href="#" className="transition hover:text-volt-gold-soft">
            press kit
          </a>
        </div>
        <p className="mt-8 text-xs text-paper/30">
          © {new Date().getFullYear()} copify v. let's volt in.
        </p>
      </div>
    </footer>
  );
}
