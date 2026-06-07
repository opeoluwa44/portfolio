import React from "react";
import {
  Atom,
  Paintbrush,
  Palette,
  Blocks,
  Redo2,
  Sparkles,
  Layout,
  MonitorSmartphone,
  Server,
  Database,
  Workflow,
  GitBranch,
  Braces,
  FileCode2,
  Terminal,
  SquareCode,
  Code,
  GitBranch as GitIcon,
  Box,
  FlaskConical,
  Cloud,
  CloudCog,
  Package,
  PackageCheck,
  Globe,
  Shield,
} from "lucide-react";

export default function Toolkit() {
  const frontendItems = [
    { icon: Atom, name: "React" },
    { icon: Atom, name: "React Native" },
    { icon: Paintbrush, name: "Tailwind CSS" },
    { icon: Palette, name: "Sass" },
    { icon: Blocks, name: "Bootstrap" },
    { icon: Redo2, name: "Redux Toolkit" },
    { icon: Sparkles, name: "Framer Motion" },
    { icon: Layout, name: "UI/UX Design" },
    { icon: MonitorSmartphone, name: "Cross-Platform" },
  ];

  const backendItems = [
    { icon: Server, name: "Node.js" },
    { icon: Database, name: "MongoDB" },
    { icon: Database, name: "PostgreSQL" },
    { icon: Workflow, name: "REST APIs" },
    { icon: GitBranch, name: "WebSockets" },
    { icon: Shield, name: "Authentication" },
    { icon: Cloud, name: "Firebase" },
    { icon: CloudCog, name: "Supabase" },
  ];

  const languageItems = [
    { icon: Braces, name: "TypeScript" },
    { icon: FileCode2, name: "JavaScript" },
    { icon: Globe, name: "HTML5/CSS3" },
  ];

  const toolItems = [
    { icon: Terminal, name: "Neovim" },
    { icon: SquareCode, name: "IntelliJ" },
    { icon: Code, name: "VS Code" },
    { icon: GitIcon, name: "Git" },
    { icon: Box, name: "Docker" },
    { icon: FlaskConical, name: "Postman" },
    { icon: Cloud, name: "AWS" },
    { icon: CloudCog, name: "Azure" },
    { icon: Package, name: "Gradle" },
    { icon: PackageCheck, name: "Maven" },
  ];

  return (
    <section className="w-full bg-[#0a0a0a] border-t border-neutral-800 text-neutral-200">
      <div className="flex flex-col md:flex-row h-full">
        {/* Sidebar */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-neutral-800 p-6 md:p-8 flex-shrink-0 bg-[#0a0a0a] md:sticky md:top-0 md:h-screen z-20">
          <h2 className="text-sm font-bold tracking-widest uppercase text-neutral-500 sticky top-24">
            03 / Toolkit
          </h2>
        </div>

        {/* Grid Content */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 w-full">
          {/* FRONTEND & MOBILE */}
          <div className="group relative border-b p-8 transition-colors duration-300 hover:bg-neutral-900 border-r-0 md:border-r border-neutral-800">
            <div className="absolute inset-0 border-l border-t border-white/0 group-hover:border-white/5 pointer-events-none transition-colors"></div>
            <h3 className="text-base font-bold text-white mb-6 uppercase tracking-tight">
              FRONTEND &amp; MOBILE
            </h3>
            <ul className="space-y-4">
              {frontendItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-sm font-mono text-neutral-400 group/item"
                >
                  <item.icon
                    className="w-4 h-4 text-neutral-500 group-hover/item:text-neutral-300 transition-colors"
                    strokeWidth={1.5}
                  />
                  <span className="group-hover/item:text-neutral-200 transition-colors">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* BACKEND & API INTEGRATION */}
          <div className="group relative border-b p-8 transition-colors duration-300 hover:bg-neutral-900 border-r-0 md:border-r border-neutral-800">
            <div className="absolute inset-0 border-l border-t border-white/0 group-hover:border-white/5 pointer-events-none transition-colors"></div>
            <h3 className="text-base font-bold text-white mb-6 uppercase tracking-tight">
              BACKEND &amp; API
            </h3>
            <ul className="space-y-4">
              {backendItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-sm font-mono text-neutral-400 group/item"
                >
                  <item.icon
                    className="w-4 h-4 text-neutral-500 group-hover/item:text-neutral-300 transition-colors"
                    strokeWidth={1.5}
                  />
                  <span className="group-hover/item:text-neutral-200 transition-colors">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* LANGUAGES */}
          <div className="group relative border-b p-8 transition-colors duration-300 hover:bg-neutral-900 border-r-0 md:border-r border-neutral-800">
            <div className="absolute inset-0 border-l border-t border-white/0 group-hover:border-white/5 pointer-events-none transition-colors"></div>
            <h3 className="text-base font-bold text-white mb-6 uppercase tracking-tight">
              LANGUAGES
            </h3>
            <ul className="space-y-4">
              {languageItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-sm font-mono text-neutral-400 group/item"
                >
                  <item.icon
                    className="w-4 h-4 text-neutral-500 group-hover/item:text-neutral-300 transition-colors"
                    strokeWidth={1.5}
                  />
                  <span className="group-hover/item:text-neutral-200 transition-colors">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* TOOLS & ENVIRONMENT */}
          <div className="group relative border-b p-8 transition-colors duration-300 hover:bg-neutral-900 border-r-0 md:border-r border-neutral-800">
            <div className="absolute inset-0 border-l border-t border-white/0 group-hover:border-white/5 pointer-events-none transition-colors"></div>
            <h3 className="text-base font-bold text-white mb-6 uppercase tracking-tight">
              TOOLS &amp; ENV
            </h3>
            <ul className="space-y-4">
              {toolItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 text-sm font-mono text-neutral-400 group/item"
                >
                  <item.icon
                    className="w-4 h-4 text-neutral-500 group-hover/item:text-neutral-300 transition-colors"
                    strokeWidth={1.5}
                  />
                  <span className="group-hover/item:text-neutral-200 transition-colors">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
