"use client";
import { problemsContent } from "@/lib/content";


import { motion } from "framer-motion";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Container } from "./ui/Container";

type ProblemCardProps = {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle?: string;
  bulletColor: string;
  items: string[];
  delay: number;
};

function ProblemCard({
  icon,
  iconBg,
  title,
  subtitle,
  bulletColor,
  items,
  delay,
}: ProblemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={[
        "h-full rounded-2xl border p-8",
        "border-white/15 hover:shadow-xl hover:shadow-black/20 bg-gradient-to-b from-white/5 to-white/0",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
        "transition-colors hover:border-white/15 hover:shadow-xl hover:shadow-black/20 hover:bg-white/5",
        "flex flex-col",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <div className={["rounded-xl p-3", iconBg].join(" ")}>{icon}</div>
        <h3 className="text-xl md:text-2xl font-bold text-white">{title}</h3>
      </div>

      {subtitle ? <p className="mt-3 text-sm text-slate-400">{subtitle}</p> : null}

      <ul className="mt-6 space-y-3 flex-1">
        {items.map((text) => (
          <li key={text} className="flex items-start gap-3 text-slate-300">
            <span className={["mt-1 font-bold", bulletColor].join(" ")}>•</span>
            <span className="leading-relaxed">{text}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Problems() {
  

  return (
    <section className="relative py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
           <h2 className="text-3xl md:text-4xl font-bold text-white">
  {problemsContent.title}
</h2>

        </motion.div>

        <div className="mt-12 grid items-stretch gap-8 md:grid-cols-2">
          {problemsContent.cards.map((card, idx) => (
  <ProblemCard
    key={card.title}
    icon={
      idx === 0 ? (
        <AlertTriangle className="h-6 w-6 text-orange-400" aria-hidden />
      ) : (
        <RefreshCcw className="h-6 w-6 text-rose-400" aria-hidden />
      )
    }
    iconBg={idx === 0 ? "bg-orange-500/10" : "bg-rose-500/10"}
    title={card.title}
    bulletColor={idx === 0 ? "text-orange-400" : "text-rose-400"}
    items={card.items}
    delay={0.15 + idx * 0.1}
  />
))}

        </div>
      </Container>
    </section>
  );
}
