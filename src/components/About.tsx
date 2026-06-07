import { motion } from "framer-motion";
import {
  Braces,
  Palette,
  Atom,
  FileCode2,
  GitBranch,
  Server,
  Database,
  Shield,
  Terminal,
  Layout,
  Box,
  Workflow,
  Cpu,
  Cloud,
  Code2,
  Sparkles,
  Zap,
  Layers,
  Globe,
  Smartphone,
} from "lucide-react";

const techIcons = [
  { Icon: Braces, name: "TypeScript/JS" },
  { Icon: Palette, name: "Sass/CSS" },
  { Icon: Atom, name: "React" },
  { Icon: FileCode2, name: "HTML/JS" },
  { Icon: GitBranch, name: "Git" },
  { Icon: Server, name: "Backend" },
  { Icon: Database, name: "Database" },
  { Icon: Shield, name: "Security" },
  { Icon: Terminal, name: "CLI" },
  { Icon: Layout, name: "UI/UX" },
  { Icon: Box, name: "Packages" },
  { Icon: Workflow, name: "CI/CD" },
  { Icon: Cpu, name: "Systems" },
  { Icon: Cloud, name: "Cloud" },
  { Icon: Code2, name: "Coding" },
  { Icon: Zap, name: "Performance" },
  { Icon: Layers, name: "Architecture" },
  { Icon: Globe, name: "Web" },
  { Icon: Smartphone, name: "Mobile" },
  { Icon: Sparkles, name: "Innovation" },
];

const iconStyles = [
  { top: "5%", left: "5%", rotate: "12deg", size: "4rem", opacity: 0.15 },
  { top: "8%", left: "88%", rotate: "-15deg", size: "4.5rem", opacity: 0.12 },
  { top: "18%", left: "2%", rotate: "25deg", size: "3.5rem", opacity: 0.15 },
  { top: "20%", left: "92%", rotate: "-30deg", size: "4rem", opacity: 0.12 },
  { top: "40%", left: "1%", rotate: "45deg", size: "5rem", opacity: 0.1 },
  { top: "42%", left: "94%", rotate: "-10deg", size: "4.5rem", opacity: 0.12 },
  { top: "65%", left: "3%", rotate: "-55deg", size: "4rem", opacity: 0.15 },
  { top: "68%", left: "90%", rotate: "20deg", size: "4.5rem", opacity: 0.12 },
  { top: "85%", left: "8%", rotate: "70deg", size: "3.5rem", opacity: 0.15 },
  { top: "88%", left: "88%", rotate: "-40deg", size: "4rem", opacity: 0.12 },
  { top: "92%", left: "45%", rotate: "15deg", size: "3.5rem", opacity: 0.1 },

  { top: "12%", left: "30%", rotate: "-20deg", size: "3rem", opacity: 0.12 },
  { top: "15%", left: "65%", rotate: "35deg", size: "3.2rem", opacity: 0.1 },
  { top: "30%", left: "20%", rotate: "60deg", size: "2.8rem", opacity: 0.12 },
  { top: "35%", left: "75%", rotate: "-65deg", size: "3rem", opacity: 0.1 },
  { top: "50%", left: "15%", rotate: "-15deg", size: "3.2rem", opacity: 0.12 },
  { top: "55%", left: "82%", rotate: "40deg", size: "3rem", opacity: 0.1 },
  { top: "75%", left: "20%", rotate: "-25deg", size: "2.8rem", opacity: 0.12 },
  { top: "78%", left: "75%", rotate: "15deg", size: "3rem", opacity: 0.1 },

  { top: "28%", left: "45%", rotate: "-5deg", size: "2.5rem", opacity: 0.08 },
  { top: "58%", left: "50%", rotate: "25deg", size: "2.5rem", opacity: 0.08 },
  { top: "38%", left: "55%", rotate: "-35deg", size: "2.2rem", opacity: 0.08 },
  { top: "82%", left: "50%", rotate: "10deg", size: "2.5rem", opacity: 0.08 },
];

export default function About() {
  return (
    <section
      className="relative w-full min-h-screen overflow-hidden bg-white"
      id="about"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {iconStyles.map((style, idx) => {
          const { Icon } = techIcons[idx % techIcons.length];
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.03,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.2,
                transition: { duration: 0.2 },
              }}
              className="absolute transition-colors duration-300"
              style={{
                top: style.top,
                left: style.left,
                transform: `rotate(${style.rotate})`,
                color: `rgba(0, 0, 0, ${style.opacity})`,
              }}
            >
              <Icon
                size={style.size}
                strokeWidth={1.2}
                className="transition-all duration-300"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-12 gap-y-8">
          {/* Sidebar / Label */}
          <div className="col-span-1 md:col-span-2">
            <div className="sticky top-32">
              <div className="text-neutral-500 text-sm font-mono uppercase tracking-widest mb-8">
                02 / About
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="col-span-1 md:col-span-8 lg:col-span-6">
            <div className="space-y-12">
              <div>
                <h3 className="text-[10vw] md:text-[4.5vw] leading-[0.9] font-bold tracking-tighter uppercase font-sans text-neutral-900">
                  ABOUT
                  <br />
                  <span className="text-neutral-400">ME</span>
                </h3>

                <p className="mt-8 text-base md:text-lg text-neutral-600 max-w-xl font-light">
                  Building fast, scalable, and user-focused digital experiences
                  with modern web and mobile technologies.
                </p>
              </div>

              <div className="space-y-6 text-neutral-700 text-base md:text-lg font-light leading-relaxed">
                <p>
                  I&apos;m a Frontend and React Native Engineer with several
                  years of experience building products across fintech and
                  real-time applications. I enjoy turning complex problems into
                  intuitive experiences that feel fast, reliable, and effortless
                  to use.
                </p>

                <p>
                  My work revolves around{" "}
                  <span className="font-mono text-sm bg-neutral-100 px-2 py-0.5 rounded">
                    React
                  </span>
                  ,
                  <span className="font-mono text-sm bg-neutral-100 px-2 py-0.5 rounded">
                    React Native
                  </span>
                  ,
                  <span className="font-mono text-sm bg-neutral-100 px-2 py-0.5 rounded">
                    TypeScript
                  </span>
                  , and
                  <span className="font-mono text-sm bg-neutral-100 px-2 py-0.5 rounded">
                    JavaScript
                  </span>
                  , building everything from payment flows and authentication
                  systems to real-time features and data-driven interfaces. I
                  care deeply about performance, scalability, and writing code
                  that&apos;s easy to maintain as products grow.
                </p>

                <p>
                  While I spend most of my time on the frontend, I&apos;m
                  equally interested in the bigger picture. Understanding how
                  systems interact, how data flows, and what makes software
                  resilient in production helps me build better products and
                  collaborate more effectively across teams.
                </p>

                <p>
                  Outside of development, you&apos;ll usually find me exploring
                  new technologies, working on side projects, reading about
                  software engineering, following developments in the tech
                  ecosystem, or playing chess.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
