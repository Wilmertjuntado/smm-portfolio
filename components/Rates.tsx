


import { ratesContent } from "@/lib/content";
import { Container } from "./ui/Container";
import { MotionIn } from "./ui/MotionIn";

type Plan = {
  title: string;
  price: string;
  features: string[];
  highlighted?: boolean;
};

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={[
        "h-full flex flex-col rounded-2xl border bg-gradient-to-b p-8",
        "border-white/15 from-white/5 to-white/0",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
        "transition-transform duration-300 hover:-translate-y-1 hover:bg-white/5",
        plan.highlighted ? "ring-2 ring-sky-400/30 shadow-xl shadow-sky-500/10" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-white md:text-2xl">{plan.title}</h3>
          <p className="mt-4 text-3xl font-bold text-sky-300">{plan.price}</p>
        </div>

        {plan.highlighted ? (
          <span className="shrink-0 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-200">
            Most popular
          </span>
        ) : null}
      </div>

      <ul className="mt-6 space-y-3 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
            <span className="mt-0.5 font-bold text-white/80">•</span>
            <span className="leading-relaxed">{f}</span>
          </li>
        ))}
      </ul>

      {plan.highlighted ? (
        <p className="mt-6 text-xs text-slate-400">
          Best for startups that want consistent output + iteration.
        </p>
      ) : null}
    </div>
  );
}

export default function Rates() {
  return (
    <section id="rates" className="relative py-20 md:py-28">
      <Container>
        <MotionIn className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Rates</h2>
        </MotionIn>

        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-3">
          {ratesContent.plans.map((p, i) => (
            <MotionIn key={p.title} delay={0.12 + i * 0.08}>
              <PlanCard plan={p} />
            </MotionIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
