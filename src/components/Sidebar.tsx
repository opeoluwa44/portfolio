"use client";

import React from "react";
import clsx from "clsx";

interface SidebarProps {
  sidebar: boolean;
  handleToggle: () => void;
}

function Sidebar({ sidebar, handleToggle }: SidebarProps) {
  const navLinks = [
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#stack", label: "Stack" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-background/80 backdrop-blur-sm transition-opacity duration-500 md:hidden",
          sidebar
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        onClick={handleToggle}
        aria-hidden="true"
      />

      {/* Sidebar Panel */}
      <div
        className={clsx(
          "fixed top-0 right-0 z-50 h-full w-[280px] bg-background border-l border-border flex flex-col justify-between transition-transform duration-500 ease-out md:hidden",
          sidebar ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Close Button */}
        <button
          className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center text-foreground hover:text-accent transition-colors"
          onClick={handleToggle}
          aria-label="Close menu"
        >
          <svg
            className="w-6 h-6"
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

        {/* Navigation */}
        <nav className="flex flex-col items-start gap-6 px-8 pt-24">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-2xl font-bold uppercase tracking-tight text-foreground hover:text-accent transition-colors duration-300"
              onClick={handleToggle}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="px-8 pb-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-3 bg-foreground text-background text-sm font-medium rounded-full hover:bg-neutral-200 transition-colors"
            onClick={handleToggle}
          >
            Let&#39;s Talk
            <svg
              className="w-4 h-4"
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
        </div>
      </div>
    </>
  );
}

export default Sidebar;
