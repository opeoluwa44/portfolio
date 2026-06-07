import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import MovieHubImage from "@/assets/movie-hub.png";
import ChatSphereImage from "@/assets/chat-sphere.png";
import SpendWise from "@/assets/spend-wise.png";
import Securely from "@/assets/password-generator.png";

interface ProjectProps {
  id: string;
  title: string;
  tech: string;
  url: string;
  description: string;
  fullDescription: string;
  image: StaticImageData | string;
  previewBg: string;
}

export default function Project() {
  const [hoveredProject, setHoveredProject] = useState<ProjectProps | null>(
    null,
  );
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const projects = [
    {
      id: "01",
      title: "Securely",
      tech: "React Native / Expo / TypeScript",
      url: "",
      description:
        "Advanced password generator with customizable security controls.",
      fullDescription:
        "Securely is a mobile password generator built with React Native and Expo that helps users create strong, secure passwords with customizable options like length, symbols, numbers, and case sensitivity. It includes real-time strength feedback, one-tap copy, and a clean, user-friendly interface focused on speed and security.",
      image: Securely,
      previewBg: "bg-gradient-to-br from-emerald-500 to-teal-700",
    },
    {
      id: "02",
      title: "SpendWise",
      tech: "React Native / Expo / Firebase",
      description: "Smart expense tracking and budgeting app",
      fullDescription:
        "SpendWise is a mobile finance management app built with React Native, Expo, and Firebase. It helps users track expenses, plan budgets, and analyze spending through a clean, modern interface. With real-time updates, categorized transactions, and visual insights, users can easily monitor financial goals and make smarter budgeting decisions. The app focuses on performance, scalability, and a seamless cross-platform experience.",
      url: "https://github.com/opeoluwa44/bonus-budget",
      image: SpendWise,
      previewBg: "bg-gradient-to-br from-purple-500 to-pink-700",
    },
    {
      id: "03",
      title: "Movie Hub",
      tech: "React / TMDB API / Framer Motion",
      url: "https://github.com/opeoluwa44/netflix-hub",
      description:
        "Netflix-inspired movie platform for discovering and exploring films.",
      fullDescription:
        "Movie Hub is a Netflix-inspired web application that enables users to discover trending movies, search for specific titles, and view rich movie details. Built with React and modern frontend technologies, the project emphasizes responsive design, smooth animations, API-driven content, and an intuitive user experience across devices.",
      image: MovieHubImage,
      previewBg: "bg-gradient-to-br from-orange-500 to-red-700",
    },
    {
      id: "04",
      title: "Real-time Chat",
      tech: "React Native / Expo / Socket.io / Tailwind / Encryption",
      url: "https://github.com/opeoluwa44/Chatsphere",
      description: "Real-time messaging with WebSocket integration",
      fullDescription:
        "A modern chat application featuring real-time messaging, typing indicators, read receipts, and end-to-end encrypted private conversations.",
      image: ChatSphereImage,
      previewBg: "bg-gradient-to-br from-cyan-500 to-blue-700",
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
      className="w-full bg-[#0a0a0a] text-neutral-200 py-32 cursor-default relative overflow-x-hidden"
      id="work"
    >
      <div className="w-full h-full">
        {/* Section Header */}
        <div className="px-6 md:px-12 mb-12">
          <h2 className="text-sm font-bold tracking-widest uppercase text-neutral-500">
            04 / Featured Work
          </h2>
          <p className="text-neutral-400 mt-2 max-w-2xl">
            Selected projects I&apos;ve built for web and mobile platforms
          </p>
        </div>

        {/* Projects List */}
        <div className="border-t-4 border-neutral-900 mx-6 md:mx-12">
          {projects.map((project, index) => {
            const isHovered = hoveredProject?.id === project.id;

            return (
              <div
                key={project.id}
                className={`relative transition-all duration-500 ease-out ${
                  isHovered ? "scale-[1.02] z-20" : "scale-100 z-0"
                }`}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onMouseMove={handleMouseMove}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative block w-full transition-all duration-500 ease-out ${
                    index === projects.length - 1
                      ? "border-b-4 border-neutral-900"
                      : "border-b border-neutral-800"
                  } ${
                    isHovered
                      ? "bg-white text-black shadow-2xl rounded-lg"
                      : "bg-transparent text-neutral-200"
                  }`}
                  style={{
                    transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  {/* Hover Background with smooth gradient */}
                  <div
                    className={`absolute inset-0 transition-all duration-500 ease-out ${
                      isHovered
                        ? "bg-white opacity-100"
                        : "bg-transparent group-hover:bg-neutral-900/50"
                    }`}
                  ></div>

                  {/* Content */}
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-4 md:gap-y-0 items-start py-8 px-4 md:px-8 transition-all duration-500">
                    {/* Project Number */}
                    <div
                      className={`col-span-1 md:col-span-1 font-mono text-sm tracking-widest transition-all duration-500 ${
                        isHovered
                          ? "text-neutral-500"
                          : "text-neutral-500 group-hover:text-neutral-300"
                      }`}
                    >
                      ({project.id})
                    </div>

                    {/* Project Title */}
                    <div className="col-span-1 md:col-span-6 flex flex-col gap-2">
                      <h3
                        className={`text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tighter transition-all duration-500 ${
                          isHovered
                            ? "text-black"
                            : "text-white group-hover:text-neutral-300"
                        }`}
                      >
                        {project.title}
                      </h3>

                      {/* Description that smoothly expands */}
                      <div
                        className={`overflow-hidden transition-all duration-500 ease-out ${
                          isHovered
                            ? "max-h-40 opacity-100 mt-2"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <p
                          className={`text-sm md:text-base ${
                            isHovered ? "text-neutral-600" : "text-neutral-400"
                          }`}
                        >
                          {project.fullDescription}
                        </p>
                      </div>

                      {/* Mobile description (always visible on mobile) */}
                      {project.description && (
                        <p className="text-neutral-500 text-sm mt-2 md:hidden transition-colors duration-300">
                          {project.description}
                        </p>
                      )}
                    </div>

                    {/* Tech Stack */}
                    <div className="col-span-1 md:col-span-4 md:text-right">
                      <div
                        className={`font-mono text-xs md:text-sm uppercase tracking-wide transition-all duration-500 pt-2 md:pt-4 flex flex-wrap gap-2 justify-start md:justify-end ${
                          isHovered
                            ? "text-neutral-600"
                            : "text-neutral-500 group-hover:text-neutral-300"
                        }`}
                      >
                        {project.tech.split(" / ").map((tech, i) => (
                          <span
                            key={i}
                            className={`inline-block px-2 py-1 rounded text-xs transition-all duration-300 ${
                              isHovered
                                ? "bg-neutral-100 text-neutral-700"
                                : "bg-neutral-800/50 text-neutral-400"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Arrow Icon */}
                    <div className="col-span-1 md:col-span-1 flex justify-end pt-2 md:pt-4">
                      <ArrowUpRight
                        className={`transition-all duration-500 ease-out ${
                          isHovered
                            ? "rotate-45 scale-110 text-black translate-x-1 -translate-y-1"
                            : "text-neutral-500 group-hover:text-white group-hover:rotate-45 group-hover:scale-110"
                        }`}
                        size={24}
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Image Preview - Only shows on desktop when hovered */}
      {hoveredProject && (
        <div
          className="fixed z-50 pointer-events-none hidden md:block"
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
            transform: "translate(10px, 10px)",
            transition: "all 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1)",
          }}
        >
          <div className="relative group/preview animate-in fade-in zoom-in duration-300">
            {/* Preview Container */}
            <div className="w-80 h-48 rounded-lg overflow-hidden shadow-2xl border border-neutral-700/30 bg-transparent">
              {/* Image */}
              <div className="relative w-full h-48">
                {hoveredProject.image ? (
                  <Image
                    src={hoveredProject.image}
                    alt={hoveredProject.title}
                    fill
                    className="object-cover"
                    sizes="320px"
                    unoptimized={process.env.NODE_ENV === "development"}
                  />
                ) : (
                  <div className="text-center p-4">
                    <p className="text-white font-bold text-lg">
                      {hoveredProject.title}
                    </p>
                    <p className="text-neutral-300 text-sm mt-2">
                      Preview coming soon
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Preview Arrow */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-neutral-900 rotate-45 border-l border-t border-neutral-200"></div>
          </div>
        </div>
      )}

      {/* Add animation keyframes */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes zoom-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-in {
          animation:
            fade-in 0.3s ease-out,
            zoom-in 0.2s ease-out;
        }
      `}</style>
    </section>
  );
}
