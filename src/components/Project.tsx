"use client";

import { motion, useInView } from "framer-motion";
import { useState, useRef } from "react";
import Image, { StaticImageData } from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import MovieHubImage from "@/assets/movie-hub.png";
import ChatSphereImage from "@/assets/chat-sphere.png";
import Luxury from "@/assets/luxPortrait.png";
import HealthPilot from "@/assets/HealthPilot.png";
import SpendWise from "@/assets/spend-wise.png";
import Securely from "@/assets/password-generator.png";
import TicTacSlam from "@/assets/tictacslam.png";

interface ProjectProps {
  id: string;
  title: string;
  tech: string[];
  url: string;
  liveUrl?: string;
  description: string;
  fullDescription: string;
  problem: string;
  solution: string;
  role: string;
  features: string[];
  challenges: string;
  learned: string;
  image: StaticImageData | string;
  type: "mobile" | "web" | "both";
}

export default function Project() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<ProjectProps | null>(
    null,
  );

  const projects: ProjectProps[] = [
    {
      id: "01",
      title: "Securely",
      tech: ["React Native", "Expo", "TypeScript"],
      url: "",
      description:
        "Advanced password generator with customizable security controls.",
      fullDescription:
        "Securely is a mobile password generator built with React Native and Expo that helps users create strong, secure passwords with customizable options like length, symbols, numbers, and case sensitivity.",
      problem:
        "Users struggle to create and manage strong, unique passwords across multiple accounts.",
      solution:
        "A mobile app that generates secure passwords with real-time strength feedback and one-tap copy functionality.",
      role: "Sole Developer",
      features: [
        "Customizable password generation",
        "Real-time strength indicator",
        "One-tap copy to clipboard",
        "Clean, intuitive interface",
      ],
      challenges:
        "Implementing secure random generation and providing real-time feedback without compromising performance.",
      learned:
        "Deepened understanding of React Native animations, secure coding practices, and user experience design for utility apps.",
      image: Securely,
      type: "mobile",
    },
    {
      id: "02",
      title: "SpendWise",
      tech: ["React Native", "Expo", "Firebase"],
      url: "https://github.com/opeoluwa44/bonus-budget",
      description: "Smart expense tracking and budgeting app",
      fullDescription:
        "SpendWise is a mobile finance management app built with React Native, Expo, and Firebase. It helps users track expenses, plan budgets, and analyze spending through a clean, modern interface.",
      problem:
        "People struggle to track expenses and maintain budgets without complex tools.",
      solution:
        "A simple, beautiful mobile app that makes expense tracking effortless with real-time updates and visual insights.",
      role: "Sole Developer",
      features: [
        "Expense tracking and categorization",
        "Budget planning and alerts",
        "Visual spending insights",
        "Real-time data synchronization",
      ],
      challenges:
        "Designing an intuitive data visualization system and ensuring real-time sync across devices.",
      learned:
        "Mastered Firebase real-time database integration, data visualization techniques, and fintech UX patterns.",
      image: SpendWise,
      type: "mobile",
    },
    {
      id: "03",
      title: "Movie Hub",
      tech: ["React", "TMDB API", "Framer Motion"],
      url: "https://github.com/opeoluwa44/netflix-hub",
      description:
        "Netflix-inspired movie platform for discovering and exploring films.",
      fullDescription:
        "Movie Hub is a Netflix-inspired web application that enables users to discover trending movies, search for specific titles, and view rich movie details.",
      problem:
        "Movie discovery platforms often lack engaging interfaces and smooth user experiences.",
      solution:
        "A Netflix-inspired web app with smooth animations, responsive design, and rich movie details powered by TMDB API.",
      role: "Sole Developer",
      features: [
        "Trending and popular movies",
        "Advanced search functionality",
        "Detailed movie information",
        "Smooth animations and transitions",
      ],
      challenges:
        "Optimizing API calls and implementing smooth animations while maintaining performance.",
      learned:
        "Improved skills in API integration, animation with Framer Motion, and responsive web design.",
      image: MovieHubImage,
      type: "web",
    },
    {
      id: "04",
      title: "Real-time Chat",
      tech: ["React Native", "Expo", "Socket.io", "Tailwind", "Encryption"],
      url: "https://github.com/opeoluwa44/Chatsphere",
      description: "Real-time messaging with WebSocket integration",
      fullDescription:
        "A modern chat application featuring real-time messaging, typing indicators, read receipts, and end-to-end encrypted private conversations.",
      problem:
        "Communication apps often lack privacy features and real-time responsiveness.",
      solution:
        "A secure chat app with real-time messaging, typing indicators, read receipts, and end-to-end encryption.",
      role: "Sole Developer",
      features: [
        "Real-time messaging",
        "Typing indicators",
        "Read receipts",
        "End-to-end encryption",
      ],
      challenges:
        "Implementing reliable WebSocket connections and secure encryption in a mobile environment.",
      learned:
        "Gained expertise in Socket.io, real-time application architecture, and mobile security best practices.",
      image: ChatSphereImage,
      type: "both",
    },
    {
      id: "05",
      title: "Luxury Lifestyle E-Commerce",
      tech: ["React", "Vite", "TypeScript", "Tailwind CSS"],
      url: "https://github.com/opeoluwa44/Luxury---eCommerce",

      description: "A modern luxury e-commerce website",

      fullDescription:
        "A modern luxury e-commerce website built with React, Vite, TypeScript, and Tailwind CSS, featuring a premium visual experience, responsive design, smooth interactions, and an intuitive shopping journey.",

      problem:
        "Luxury e-commerce experiences need to balance visually rich product presentation with performance and usability. Large product images and content-heavy interfaces can negatively impact loading times and the overall shopping experience.",

      solution:
        "I built a responsive and visually focused shopping experience with optimized product imagery, intuitive product browsing, filtering, and streamlined shopping flows. The interface was designed to maintain a premium aesthetic while remaining fast and easy to navigate.",

      role: "Sole Developer",

      features: [
        "Premium luxury-focused UI",
        "Responsive design",
        "Product browsing and filtering",
        "Optimized product imagery",
        "Smooth micro-interactions",
        "Intuitive shopping experience",
      ],

      challenges:
        "Creating a premium visual experience while keeping the interface responsive and performant required careful attention to image optimization, responsive layouts, component structure, and interaction design.",

      learned:
        "Improved my ability to build polished e-commerce interfaces with React and TypeScript while gaining practical experience in responsive design, image optimization, reusable components, and creating user-focused shopping experiences.",

      image: Luxury,
      type: "web",
    },

    {
      id: "06",
      title: "Health Pilot - AI Powered Health Companion",
      tech: ["React", "Vite", "TypeScript", "Tailwind CSS"],
      url: "https://github.com/opeoluwa44/Health-Pilot",

      description:
        "An AI-powered health companion for exploring health information and wellness insights",

      fullDescription:
        "A modern AI-powered health companion designed to help users explore health-related questions, understand symptoms, track wellness, and access personalized health insights through an intuitive and accessible digital experience.",

      problem:
        "Finding understandable and accessible health information online can be overwhelming. Users often have to navigate through large amounts of information before finding relevant answers to their questions.",

      solution:
        "I built an intuitive AI-powered interface that allows users to ask health-related questions and explore information through a conversational experience. The application focuses on clear information presentation, responsive design, and an approachable user experience.",

      role: "Sole Developer",

      features: [
        "AI-powered health assistant",
        "Conversational health interface",
        "Health question exploration",
        "Symptom information",
        "Wellness tracking",
        "Responsive design",
        "Modern and accessible UI",
      ],

      challenges:
        "Designing an AI-powered health experience required careful consideration of how information should be presented clearly and responsibly. I also focused on creating a conversational interface that feels natural while keeping the overall experience simple and easy to navigate.",

      learned:
        "Gained practical experience integrating AI-powered functionality into a modern React application while improving my understanding of conversational UI design, responsive interfaces, state management, and building user-focused digital experiences.",

      image: HealthPilot,
      type: "web",
    },
    {
      id: "07",
      title: "TicTacSlam - Multiplayer Tic-Tac-Toe Game",
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Framer Motion",
      ],
      url: "https://github.com/opeoluwa44/tic-tac-slam",

      description:
        "A feature-rich Tic-Tac-Toe gaming platform with real-time online multiplayer, persistent matches, computer opponents, and competitive leaderboards.",

      fullDescription:
        "TicTacSlam is a modern Tic-Tac-Toe gaming platform that transforms a classic game into an interactive, connected experience. Players can compete online, play locally, challenge a computer opponent, and progress through rounds and matches. Powered by Supabase, the platform supports real-time gameplay and match persistence, while its leaderboard adds a competitive dimension. Built as an installable Progressive Web App (PWA), TicTacSlam brings accessible, cross-device gaming into a single experience.",

      problem:
        "Many simple browser-based games offer limited ways to play, with little support for real-time competition, persistent match progress, or different playing modes. I wanted to create a more complete gaming experience that combines the simplicity of Tic-Tac-Toe with online multiplayer, local play, and competitive features.",

      solution:
        "I built TicTacSlam as a multi-mode gaming platform with online multiplayer, local gameplay, and a computer opponent. Supabase powers its online game experience and persistent match data, while the rounds-and-matches system and leaderboard give players more ways to engage. I also made the application installable as a PWA, bringing the convenience of an app-like experience to the web.",

      role: "Sole Developer",

      features: [
        "Real-time online multiplayer",
        "Live game board synchronization",
        "Local gameplay",
        "Computer opponent",
        "Round-based and multi-match gameplay",
        "Persistent match data",
        "Competitive leaderboard",
        "Installable Progressive Web App (PWA)",
        "Responsive user interface",
        "Animated interactions",
      ],

      challenges:
        "One of the key challenges was bringing multiple gameplay modes together while maintaining a consistent experience. Online multiplayer required synchronized board updates and reliable match-state handling, while match persistence added another layer of complexity. I also worked on integrating rounds, matches, local play, and computer-controlled opponents into a cohesive gaming experience.",

      learned:
        "Deepened my experience building full-stack interactive applications, integrating Supabase for real-time functionality and data persistence, managing complex game states, and designing multiple gameplay modes. I also strengthened my understanding of Progressive Web Apps, responsive UI development, and creating engaging user experiences.",

      image: TicTacSlam,
      type: "web",
    },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setMousePosition({
      x: e.clientX + 20,
      y: e.clientY + 20,
    });
  };

  return (
    <section
      className="w-full bg-background text-foreground py-24 md:py-32"
      id="work"
    >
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
            04 / Selected Work
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Things I&apos;ve built
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            A selection of products and experiments focused on usability,
            performance, and real-world problems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-24">
          {projects.map((project, index) => {
            const isHovered = hoveredProject === project.id;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onMouseMove={handleMouseMove}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                  {/* Project Visual */}
                  <div
                    className={`relative ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-[4/3] rounded-2xl border border-border bg-card overflow-hidden">
                      {/* Device Frame */}
                      <div className="absolute inset-0 flex items-center justify-center p-8">
                        {project.type === "mobile" ? (
                          /* Phone Mockup */
                          <div className="relative w-48 h-96 bg-neutral-900 rounded-[2rem] border-4 border-neutral-800 shadow-2xl overflow-hidden">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-neutral-800 rounded-b-xl" />
                            <div className="absolute inset-2 top-8 rounded-[1.5rem] overflow-hidden bg-neutral-950">
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                              />
                            </div>
                          </div>
                        ) : project.type === "web" ? (
                          /* Browser Mockup */
                          <div className="relative w-full max-w-md bg-neutral-900 rounded-xl border border-neutral-800 shadow-2xl overflow-hidden">
                            <div className="flex items-center gap-2 px-4 py-3 bg-neutral-800/50 border-b border-neutral-700">
                              <div className="w-3 h-3 rounded-full bg-red-500/80" />
                              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                              <div className="w-3 h-3 rounded-full bg-green-500/80" />
                              <div className="flex-1 mx-4">
                                <div className="w-full h-4 bg-neutral-700/50 rounded-full" />
                              </div>
                            </div>
                            <div className="relative aspect-video bg-neutral-950">
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                              />
                            </div>
                          </div>
                        ) : (
                          /* Both - Show mobile */
                          <div className="relative w-48 h-96 bg-neutral-900 rounded-[2rem] border-4 border-neutral-800 shadow-2xl overflow-hidden">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-neutral-800 rounded-b-xl" />
                            <div className="absolute inset-2 top-8 rounded-[1.5rem] overflow-hidden bg-neutral-950">
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Hover overlay */}
                      <div
                        className={`absolute inset-0 bg-accent/5 transition-opacity duration-500 ${
                          isHovered ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Project Info */}
                  <div
                    className={`flex flex-col gap-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-muted-foreground">
                        ({project.id})
                      </span>
                      <div className="flex gap-2">
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full border border-border hover:border-muted-foreground transition-colors"
                            aria-label="View source code"
                          >
                            <span className="text-xs font-mono text-muted-foreground">
                              GH
                            </span>
                          </a>
                        )}
                      </div>
                    </div>

                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full border border-border text-xs font-mono text-muted-foreground group-hover:border-muted-foreground group-hover:text-foreground transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors mt-2"
                    >
                      View Case Study
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl p-8 md:p-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-border transition-colors"
              aria-label="Close modal"
            >
              <svg
                className="w-5 h-5 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="space-y-8">
              <div>
                <span className="text-xs font-mono text-muted-foreground">
                  ({selectedProject.id})
                </span>
                <h3 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      Overview
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {selectedProject.fullDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      Problem
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      Solution
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      My Role
                    </h4>
                    <p className="text-sm text-foreground">
                      {selectedProject.role}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      Technology
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded border border-border text-xs font-mono text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      Key Features
                    </h4>
                    <ul className="space-y-1">
                      {selectedProject.features.map((feature, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-accent mt-1">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      Challenges
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedProject.challenges}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-2">
                      What I Learned
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedProject.learned}
                    </p>
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-4 pt-8 border-t border-border">
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-full hover:bg-neutral-200 transition-colors"
                  >
                    <span className="text-xs font-mono">GH</span>
                    View Source
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-medium rounded-full hover:border-muted-foreground transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
