"use client";

import { motion } from "framer-motion";
import { Zap, FileText } from "lucide-react";
import { servicesContent } from "@/lib/content";
import { Container } from "./ui/Container";

type Tone = "blue" | "purple";

const TONES: Record<
  Tone,
  {
    border: string;
    surface: string;
    iconBg: string;
    icon: string;
    arrow: string;
    kicker: string;
  }
> = {
  blue: {
    border: "border-sky-400/20",
    surface: "from-sky-500/10 to-white/0",
    iconBg: "bg-sky-500/10",
    icon: "text-sky-400",
    arrow: "text-sky-400",
    kicker: "text-sky-300",
  },
  purple: {
    border: "border-violet-400/20",
    surface: "from-violet-500/10 to-white/0",
    iconBg: "bg-violet-500/10",
    icon: "text-violet-400",
    arrow: "text-violet-400",
    kicker: "text-violet-300",
  },
};

function ServiceCard({
  tone,
  icon,
  title,
  kicker,
  items,
  delay,
  direction,
}: {
  tone: Tone;
  icon: React.ReactNode;
  title: string;
  kicker: string;
  items: string[];
  delay: number;
  direction: "left" | "right";
}) {
  const t = TONES[tone];

  return (
    <motion.div
      initial={{ opacity: 0, x: direction === "left" ? -18 : 18, y: 6 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={[
        "h-full flex flex-col rounded-2xl border bg-gradient-to-b p-8",
        "border-white/15 bg-gradient-to-b from-white/5 to-white/0",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
        "transition-colors hover:bg-white/5 hover:shadow-xl hover:shadow-black/20",
        t.border,
        t.surface,
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <div className={["rounded-xl p-3", t.iconBg].join(" ")}>
          <span className={t.icon} aria-hidden>
            {icon}
          </span>
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-white">{title}</h3>
      </div>

      <p className={["mt-4 font-semibold", t.kicker].join(" ")}>{kicker}</p>

      <ul className="mt-6 space-y-3 flex-1">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-slate-300">
            <span className={["mt-1 font-bold", t.arrow].join(" ")}>→</span>
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Services() {
  const [setup, ongoing] = servicesContent.cards;

  return (
    <section className="relative bg-slate-900/50 py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">Services</h2>
          <p className="mt-3 text-lg text-slate-400">
            Strategy + execution, built like a system.
          </p>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2">
          <ServiceCard
            tone="blue"
            icon={<Zap className="h-6 w-6" />}
            title={setup.title}
            kicker="Build the engine before you press scale."
            items={setup.items}
            delay={0.15}
            direction="left"
          />

          <ServiceCard
            tone="purple"
            icon={<FileText className="h-6 w-6" />}
            title={ongoing.title}
            kicker="Publish, engage, test, iterate."
            items={ongoing.items}
            delay={0.25}
            direction="right"
          />
        </div>
      </Container>
    </section>
  );
}
