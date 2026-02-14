"use client";

import { ctaContent } from "@/lib/content";
import { motion } from "framer-motion";
import { Container } from "./ui/Container";

export default function CTA() {
  return (
    <section id="cta" className="relative bg-slate-900/50 py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            {ctaContent.headline}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            {ctaContent.description}
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href={ctaContent.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-sky-600 to-cyan-600 px-12 py-4 text-lg font-bold text-white shadow-2xl shadow-sky-500/30 transition-transform hover:scale-105 hover:from-sky-700 hover:to-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {ctaContent.button}
            </a>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            You’ll get a response within 1–2 business days.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
