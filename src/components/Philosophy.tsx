"use client";

import { motion } from "framer-motion";

const philosophies = [
  {
    number: "01",
    title: "Think in Products",
    description:
      "I don't just build interfaces. I think about the user, the problem, and the experience.",
  },
  {
    number: "02",
    title: "Build for Scale",
    description:
      "Clean architecture and maintainable code matter from the first commit.",
  },
  {
    number: "03",
    title: "Obsess Over Details",
    description:
      "Small interaction and performance improvements can make a product feel dramatically better.",
  },
  {
    number: "04",
    title: "Keep Learning",
    description:
      "Technology changes quickly, so I continuously experiment, build, and improve.",
  },
];

export default function Philosophy() {
  return (
    <section className="w-full bg-background py-24 md:py-32" id="philosophy">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
            How I Build
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Engineering philosophy
          </h2>
        </motion.div>

        {/* Philosophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {philosophies.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-background p-8 md:p-10 hover:bg-card-hover transition-colors duration-300"
            >
              <div className="flex flex-col gap-4">
                <span className="text-xs font-mono text-muted-foreground">
                  {item.number}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-foreground tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-md">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
