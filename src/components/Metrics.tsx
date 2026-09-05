"use client";

import { motion } from "framer-motion";

const metrics = [
  {
    value: "3+",
    label: "Years Building",
    description: "Web + Mobile",
  },
  {
    value: "React",
    label: "React Native",
    description: "Product Experience",
  },
  {
    value: "TypeScript",
    label: "JavaScript",
    description: "Type-Safe Code",
  },
];

export default function Metrics() {
  return (
    <section className="w-full bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight">
                  {metric.value}
                </span>
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                  {metric.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {metric.description}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
