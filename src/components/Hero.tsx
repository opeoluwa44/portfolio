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
    <section
      id="/"
      className="min-h-screen w-full flex flex-col justify-between px-6 md:px-12 pt-28 pb-10 text-white"
    >
      {/* CENTERED TOP CONTENT */}
      <div className="flex flex-col items-center justify-center text-center flex-1">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-xs uppercase tracking-widest text-neutral-400 border border-neutral-800 px-3 py-1 rounded-full"
        >
          Open to opportunities
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[8vw] md:text-[5vw] leading-[0.9] font-semibold uppercase tracking-tight"
        >
          Frontend Engineer
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-neutral-400 text-sm md:text-lg max-w-xl"
        >
          Crafting seamless experiences across web and mobile
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex gap-4 justify-center"
        >
          <a
            href="#work"
            className="px-5 py-2 bg-white text-black text-sm rounded-full hover:opacity-80 transition"
          >
            View Work
          </a>

          <a
            href="#contact"
            className="px-5 py-2 border border-neutral-800 text-white text-sm rounded-full hover:border-neutral-400 transition"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* BOTTOM BAR */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-t border-white/10 pt-6 mt-10 gap-4">
        {/* Location */}
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative h-2.5 w-2.5 rounded-full bg-green-500"></span>
          </span>

          <span className="uppercase text-xs tracking-widest text-neutral-500">
            Lagos, Nigeria
          </span>
        </div>

        {/* Time */}
        <div className="flex gap-2 uppercase text-xs tracking-widest text-neutral-500 font-mono">
          <span>Local Time</span>
          <span className="text-white">{time}</span>
        </div>
      </div>
    </section>
  );
}
