"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const time = new Date();
      const formattedTime = time.toLocaleTimeString("en-NG", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTime(formattedTime);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-12 pt-28 pb-10 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 flex-1">
        {/* Left Content */}
        <div className="flex flex-col items-start justify-center max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for opportunities
            </span>
          </motion.div>

          {/* Eyebrow text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xs uppercase tracking-widest text-muted-foreground mb-4"
          >
            Frontend Engineer • React • React Native
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight text-foreground"
          >
            Building digital products{" "}
            <span className="text-accent">that feel as good</span> as they
            perform.
          </motion.h1>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            I&apos;m Opeoluwa Bello, a Frontend Engineer focused on building
            fast, scalable web and mobile experiences with React, React Native,
            and TypeScript.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-full hover:bg-neutral-200 transition-colors"
            >
              View Selected Work
              <svg
                className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 17L17 7M17 7H7M17 7V17"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-medium rounded-full hover:border-muted-foreground transition-colors"
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        </div>

        {/* Right Visual - Code Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden lg:block relative w-full max-w-md"
        >
          {/* Code Editor Panel */}
          <div className="relative rounded-xl border border-border bg-card p-6 shadow-2xl">
            {/* Editor header */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-muted-foreground font-mono">
                App.tsx
              </span>
            </div>

            {/* Code content */}
            <pre className="text-sm font-mono leading-relaxed overflow-x-auto">
              <code>
                <span className="text-muted-foreground">{"import "}</span>
                <span className="text-accent">{"{"} </span>
                <span className="text-foreground">{"useState"}</span>
                <span className="text-accent">{" } "}</span>
                <span className="text-muted-foreground">{"from "}</span>
                <span className="text-green-400">{"'react'"}</span>
                <span className="text-foreground">{"\n"}</span>
                <span className="text-muted-foreground">{"import "}</span>
                <span className="text-accent">{"{"} </span>
                <span className="text-foreground">{"View"}</span>
                <span className="text-accent">{" } "}</span>
                <span className="text-muted-foreground">{"from "}</span>
                <span className="text-green-400">{"'react-native'"}</span>
                <span className="text-foreground">{"\n\n"}</span>
                <span className="text-muted-foreground">
                  {"export default "}
                </span>
                <span className="text-accent">{"function "}</span>
                <span className="text-blue-400">{"App"}</span>
                <span className="text-foreground">{"() {"}</span>
                <span className="text-foreground">{"\n  "}</span>
                <span className="text-accent">{"const "}</span>
                <span className="text-foreground">
                  {"[count, setCount] = "}
                </span>
                <span className="text-accent">{"useState"}</span>
                <span className="text-foreground">{"(0)"}</span>
                <span className="text-foreground">{"\n\n  "}</span>
                <span className="text-accent">{"return "}</span>
                <span className="text-foreground">{"("}</span>
                <span className="text-foreground">{"\n    "}</span>
                <span className="text-muted-foreground">{"<"}</span>
                <span className="text-blue-400">{"View"}</span>
                <span className="text-foreground">{">"}</span>
                <span className="text-foreground">{"\n      "}</span>
                <span className="text-muted-foreground">{"<"}</span>
                <span className="text-blue-400">{"Text"}</span>
                <span className="text-foreground">{">"}</span>
                <span className="text-foreground">{"{count}"}</span>
                <span className="text-muted-foreground">{"</"}</span>
                <span className="text-blue-400">{"Text>"}</span>
                <span className="text-foreground">{"\n    "}</span>
                <span className="text-muted-foreground">{"</"}</span>
                <span className="text-blue-400">{"View>"}</span>
                <span className="text-foreground">{"\n  "}</span>
                <span className="text-foreground">{")\n"}</span>
                <span className="text-foreground">{"}"}</span>
              </code>
            </pre>
          </div>

          {/* Floating tech labels */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-mono text-foreground shadow-lg"
          >
            React
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 -left-8 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-mono text-foreground shadow-lg"
          >
            React Native
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-12 -right-6 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-mono text-foreground shadow-lg"
          >
            TypeScript
          </motion.div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 left-12 px-3 py-1.5 rounded-full border border-border bg-card text-xs font-mono text-foreground shadow-lg"
          >
            Next.js
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center border-t border-border pt-6 mt-10 gap-4">
        {/* Location */}
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          <span className="uppercase text-xs tracking-widest text-muted-foreground">
            Lagos, Nigeria
          </span>
        </div>

        {/* Time */}
        <div className="flex gap-2 uppercase text-xs tracking-widest text-muted-foreground font-mono">
          <span>Local Time</span>
          <span className="text-foreground">{time}</span>
        </div>
      </div>
    </section>
  );
}
