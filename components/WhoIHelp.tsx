'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, XCircle } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
}

export default function WhoIHelp() {
  const bestFit = [
    "You run a real ticket queue (not random DMs) and want consistent triage",
    "You care about documentation quality, not just \"closing fast\"",
    "You measure outcomes (reopen rate, backlog, first response, QA)",
    "You expect proactive follow-up and clean handoffs across shifts"
  ]

  const notFit = [
    "You want someone who \"tries random steps until it works\"",
    "Your process is mostly calls/DMs with no ticket history",
    "You expect 24/7 availability without defined shifts or priorities",
    "You want shortcuts that bypass policy/security"
  ]

  return (
    <section className="relative py-20 md:py-32 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-16 text-center">
            Who I Help
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Best Fit */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-display font-bold text-green-400 mb-2">
                Best fit (I will prioritize you)
              </h3>
              <p className="text-slate-400 mb-6">
                You want reliable support that follows process
              </p>
              <ul className="space-y-4">
                {bestFit.map((item, index) => (
                  <motion.li
                    key={index}
                    variants={itemVariants}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Not a Fit */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-gradient-to-br from-red-500/10 to-rose-500/5 border border-red-500/20 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-display font-bold text-red-400 mb-2">
                Not a fit (please don't apply)
              </h3>
              <p className="text-slate-400 mb-6">
                This saves both of us time
              </p>
              <ul className="space-y-4">
                {notFit.map((item, index) => (
                  <motion.li
                    key={index}
                    variants={itemVariants}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
