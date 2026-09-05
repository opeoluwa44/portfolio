"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section
      className="w-full bg-background py-24 md:py-32 border-t border-border"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
            05 / Contact
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.1]">
            Have an idea?
            <br />
            <span className="text-accent">Let&apos;s build it.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Whether you&apos;re hiring a frontend engineer, building a product,
            or looking for someone to turn an idea into a polished experience,
            I&apos;d love to hear about it.
          </p>

          {/* Contact Links */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:opeoluwabello44@gmail.com"
              className="group inline-flex items-center gap-3 px-6 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-neutral-200 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Me
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="https://github.com/opeoluwa44"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 border border-border text-foreground text-sm font-medium rounded-full hover:border-muted-foreground transition-colors"
            >
              <span className="text-xs font-mono">GH</span>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/opeoluwa-bello-1a7850115/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 border border-border text-foreground text-sm font-medium rounded-full hover:border-muted-foreground transition-colors"
            >
              <span className="text-xs font-mono">LI</span>
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
