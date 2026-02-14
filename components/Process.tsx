"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileCheck2, ListChecks, Wrench } from "lucide-react";
import { Container } from "./ui/Container";

type Tone = "blue" | "purple" | "green" | "orange";

type Step = {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  items: string[];
  tone: Tone;
};

const TONES: Record<
  Tone,
  {
    border: string;
    surface: string;
    iconBg: string;
    icon: string;
    title: string;
    arrow: string;
  }
> = {
  blue: {
    border: "border-sky-400/20",
    surface: "from-sky-500/10 to-white/0",
    iconBg: "bg-sky-500/10",
    icon: "text-sky-400",
    title: "text-sky-300",
    arrow: "text-sky-400",
  },
  purple: {
    border: "border-violet-400/20",
    surface: "from-violet-500/10 to-white/0",
    iconBg: "bg-violet-500/10",
    icon: "text-violet-400",
    title: "text-violet-300",
    arrow: "text-violet-400",
  },
  green: {
    border: "border-emerald-400/20",
    surface: "from-emerald-500/10 to-white/0",
    iconBg: "bg-emerald-500/10",
    icon: "text-emerald-400",
    title: "text-emerald-300",
    arrow: "text-emerald-400",
  },
  orange: {
    border: "border-orange-400/20",
    surface: "from-orange-500/10 to-white/0",
    iconBg: "bg-orange-500/10",
    icon: "text-orange-400",
    title: "text-orange-300",
    arrow: "text-orange-400",
  },
};

const steps: Step[] = [
  {
    icon: ListChecks,
    title: "1) Triage rules first",
    subtitle: "Speed without chaos",
    items: [
      "Clarify impact + scope fast",
      "Set priority/category correctly so SLA work is visible",
      "Confirm ownership and the next action before moving on",
    ],
    tone: "blue",
  },
  {
    icon: Wrench,
    title: "2) Troubleshoot safely",
    subtitle: "No policy-breaking hero moves",
    items: [
      "Start with low-risk checks; validate after each step",
      "Avoid changes that create new incidents without approval",
      "Communicate clearly; users don't guess what to click",
    ],
    tone: "purple",
  },
  {
    icon: FileCheck2,
    title: "3) Close like an auditor will read it",
    subtitle: "Because they might",
    items: [
      'Confirm the original task works (not just "error disappeared")',
      "Write a short closure summary that prevents reopens",
      "Note any follow-up actions so nothing gets lost",
    ],
    tone: "green",
  },
  {
    icon: ArrowUpRight,
    title: "4) Escalate with a complete packet",
    subtitle: "Make L2/L3 productive immediately",
    items: [
      "Repro steps + environment + timestamps",
      "Diagnostic results + what was tried",
      "Clear request (what you need from L2/L3)",
    ],
    tone: "orange",
  },
];

function StepCard({ step, delay }: { step: Step; delay: number }) {
  const Icon = step.icon;
  const t = TONES[step.tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={[
        "h-full flex flex-col rounded-2xl border bg-gradient-to-b p-8",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
        "transition-colors hover:bg-white/5",
        t.border,
        t.surface,
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        <div className={["rounded-xl p-3", t.iconBg].join(" ")}>
          <Icon className={["h-6 w-6", t.icon].join(" ")} aria-hidden />
        </div>
        <div className="min-w-0">
          <h3 className={["text-xl font-bold", t.title].join(" ")}>{step.title}</h3>
          <p className="mt-1 text-sm text-slate-400">{step.subtitle}</p>
        </div>
      </div>

      <ul className="mt-6 space-y-3 flex-1">
        {step.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-slate-300">
            <span className={["mt-1 font-bold", t.arrow].join(" ")}>→</span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Process() {
  return (
    <section id="process" className="relative bg-slate-900/50 py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold text-white md:text-5xl">Process (How I Work)</h2>
          <p className="mt-3 text-lg text-slate-400 md:text-xl">
            Consistent, reliable, measurable
          </p>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2">
          {steps.map((step, i) => (
            <StepCard key={step.title} step={step} delay={0.12 + i * 0.08} />
          ))}
        </div>
      </Container>
    </section>
  );
}
