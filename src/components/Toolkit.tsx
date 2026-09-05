"use client";

import { motion } from "framer-motion";
import {
  Atom,
  Paintbrush,
  Blocks,
  Redo2,
  Smartphone,
  Server,
  Database,
  Workflow,
  Braces,
  FileCode2,
  Terminal,
  Box,
  FlaskConical,
  Cloud,
  GitBranch,
} from "lucide-react";

const techCategories = [
  {
    title: "FRONTEND",
    items: [
      { name: "React", icon: Atom },
      { name: "Next.js", icon: Atom },
      { name: "TypeScript", icon: Braces },
      { name: "JavaScript", icon: FileCode2 },
      { name: "Tailwind CSS", icon: Paintbrush },
      { name: "Redux", icon: Redo2 },
    ],
  },
  {
    title: "MOBILE",
    items: [
      { name: "React Native", icon: Smartphone },
      { name: "Expo", icon: Smartphone },
    ],
  },
  {
    title: "BACKEND & DATA",
    items: [
      { name: "Node.js", icon: Server },
      { name: "Firebase", icon: Cloud },
      { name: "Supabase", icon: Database },
      { name: "REST APIs", icon: Workflow },
      { name: "WebSockets", icon: Workflow },
    ],
  },
  {
    title: "TOOLS",
    items: [
      { name: "Git", icon: GitBranch },
      { name: "Docker", icon: Box },
      { name: "Postman", icon: FlaskConical },
      { name: "AWS", icon: Cloud },
      { name: "Azure", icon: Cloud },
    ],
  },
];

export default function Toolkit() {
  return (
    <section className="w-full bg-background border-y border-border" id="stack">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">
            03 / Stack
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Technologies I work with
          </h2>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {techCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-background p-6 md:p-8 hover:bg-card-hover transition-colors duration-300"
            >
              <h3 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-6">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors"
                  >
                    <item.icon
                      className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors"
                      strokeWidth={1.5}
                    />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
