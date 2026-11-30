export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-6 pt-16 pb-24 text-center sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute inset-0 opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-4xl">
        <span className="print-shadow-sm inline-block -rotate-2 rounded-[10px] border-2 border-ink bg-volt-gold px-4 py-1.5 text-sm font-extrabold tracking-widest text-ink uppercase">
          team copify v — volt in
        </span>

        <h1 className="font-display mt-8 text-5xl leading-[1.1] uppercase sm:text-7xl">
          <span className="misprint">
            <span className="layer layer-red">small apps.</span>
            <span className="layer layer-blue">small apps.</span>
            <span className="layer-top">small apps.</span>
          </span>
          <br />
          <span className="text-ink">one toolkit.</span>{" "}
          <span className="misprint">
            <span className="layer layer-red">assembled.</span>
            <span className="layer layer-blue">assembled.</span>
            <span className="layer-top">assembled.</span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg font-medium text-ink-soft">
          a squadron of small, honest apps for your Mac and your Windows PC.
          no accounts, no trackers, no subscriptions you forgot about — just
          tools that show up when you call them.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#mac"
            className="print-shadow rounded-[10px] border-2 border-ink bg-volt-red px-7 py-3.5 text-sm font-extrabold tracking-widest text-paper uppercase transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--color-ink)]"
          >
            volt in for Mac →
          </a>
          <a
            href="#windows"
            className="print-shadow rounded-[10px] border-2 border-ink bg-volt-blue px-7 py-3.5 text-sm font-extrabold tracking-widest text-paper uppercase transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--color-ink)]"
          >
            volt in for Windows →
          </a>
        </div>
      </div>
    </section>
  );
}
