import { heroContent } from "@/lib/content";
import { Container } from "./ui/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 [background:radial-gradient(900px_circle_at_50%_-10%,rgba(56,189,248,0.18),transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 [background:radial-gradient(700px_circle_at_20%_20%,rgba(139,92,246,0.14),transparent_55%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 [background:linear-gradient(to_bottom,rgba(2,6,23,0),rgba(2,6,23,1))]"
      />

      <Container>
        <div className="relative text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-500/10 px-4 py-2 text-sm font-mono text-sky-300">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-500" />
            </span>
            Ecommerce Growth Partner
          </div>

          {/* Heading */}
          <h1 className="mt-6 text-balance text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            {heroContent.headline}
            <span className="block bg-gradient-to-r from-sky-400 via-cyan-400 to-sky-500 bg-clip-text text-transparent">
              {heroContent.highlight}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-4xl text-xl leading-relaxed text-slate-300 md:text-2xl">
            {heroContent.description}
          </p>

          {/* Points */}
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-4 text-sm font-mono text-slate-400 md:gap-6 md:text-base">
            {heroContent.bullets.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
                {point}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-lg bg-sky-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-sky-500/30 transition-transform hover:scale-105 hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {heroContent.primaryCTA}
            </a>
            <a
              href="#proof"
              className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-8 py-4 text-lg font-semibold text-white transition-transform hover:scale-105 hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {heroContent.secondaryCTA}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
