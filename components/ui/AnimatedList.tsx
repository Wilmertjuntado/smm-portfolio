"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0 },
};

export function AnimatedList({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.ul
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="space-y-4"
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.li key={index} variants={itemVariants}>
              {child}
            </motion.li>
          ))
        : children}
    </motion.ul>
  );
}
