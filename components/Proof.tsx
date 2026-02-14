"use client";

import { proofContent } from "@/lib/content";
import { motion } from "framer-motion";
import { Container } from "./ui/Container";

function GlowCard({
  children,
  tone = "neutral",
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "cyan";
  className?: string;
  delay?: number;
}) {
  const toneStyles =
    tone === "cyan"
      ? "border-cyan-400/20 from-cyan-500/10 to-white/0"
      : "border-white/15 from-white/5 to-white/0";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={[
        "h-full rounded-2xl border bg-gradient-to-b p-8",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
        "transition-colors hover:bg-white/5 hover:shadow-xl hover:shadow-black/20",
        toneStyles,
        className,
      ].join(" ")}
    >
      {children}
    </motion.div>
  );
}

export default function Proof() {
  return (
    <section id="proof" className="relative py-20 md:py-28">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {proofContent.title}
          </h2>
        </motion.div>

        {/* Framework Cards */}
        <div className="mt-10 grid items-stretch gap-8 md:grid-cols-2">
          {proofContent.frameworks.map((framework, idx) => (
            <GlowCard key={framework.title} delay={0.15 + idx * 0.1}>
              <h3 className="text-xl md:text-2xl font-bold text-white">
                {framework.title}
              </h3>

              <ul className="mt-6 space-y-3">
                {framework.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-300">
                    <span className="mt-1 font-bold text-sky-400">→</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          ))}
        </div>

        {/* Outcomes */}
        <div className="mt-16">
          <GlowCard tone="cyan" delay={0.35}>
            <h3 className="text-2xl font-bold text-white">
              What You’ll Be Able to Measure in 60 Days
            </h3>

            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {proofContent.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-lg bg-white/5 p-4 text-slate-300"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </GlowCard>
        </div>
      </Container>
    </section>
  );
}
