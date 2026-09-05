"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="w-full bg-background py-24 md:py-32" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column - Label */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
                02 / About
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.1]">
                About Me
              </h2>
            </motion.div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-8"
            >
              <p className="text-lg md:text-xl text-foreground leading-relaxed max-w-2xl">
                I&apos;m a Frontend Engineer specializing in React, React
                Native, and TypeScript. I build fast, scalable web and mobile
                experiences that feel as good as they perform.
              </p>

              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  With several years of experience building products across
                  fintech and real-time applications, I enjoy turning complex
                  problems into intuitive experiences. My work spans payment
                  flows, authentication systems, real-time features, and
                  data-driven interfaces.
                </p>

                <p>
                  I care deeply about performance, scalability, and writing code
                  that&apos;s easy to maintain as products grow. While my focus
                  is frontend, I understand the bigger picture — how systems
                  interact, how data flows, and what makes software resilient in
                  production.
                </p>

                <p>
                  Outside of development, you&apos;ll find me exploring new
                  technologies, working on side projects, reading about software
                  engineering, or playing chess.
                </p>
              </div>

              {/* Beyond Code */}
              <div className="pt-8 border-t border-border">
                <h3 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">
                  Beyond Code
                </h3>
                <p className="text-sm text-muted-foreground">
                  Technology, software engineering, side projects, chess
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
