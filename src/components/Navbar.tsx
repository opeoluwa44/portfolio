"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";

interface NavbarProps {
  handleToggle: () => void;
  sidebar: boolean;
}

export default function Navbar({ handleToggle, sidebar }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const spanOne = clsx(
    "block w-full h-[2px] rounded-full transition-all duration-300 origin-center bg-foreground",
    sidebar && "rotate-45 translate-y-[11px]",
  );
  const spanTwo = clsx(
    "block w-full h-[2px] rounded-full transition-all duration-300 bg-foreground",
    sidebar && "opacity-0 scale-x-0",
  );
  const spanThree = clsx(
    "block w-full h-[2px] rounded-full transition-all duration-300 origin-center bg-foreground",
    sidebar && "-rotate-45 -translate-y-[11px]",
  );

  return (
    <nav
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 flex justify-between items-center transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border py-3"
          : "bg-transparent py-6",
        "px-6 md:px-12",
      )}
    >
      <Link
        className="px-2 py-1 transition-colors duration-300 text-foreground hover:text-muted-foreground text-sm font-bold tracking-tight uppercase"
        href="/"
      >
        Opeoluwa Bello
      </Link>

      <div className="hidden md:flex flex-row gap-6 items-center">
        <Link
          href="#work"
          className="px-2 py-1 text-foreground hover:text-muted-foreground text-xs font-medium uppercase tracking-wide cursor-pointer transition-colors"
        >
          Work
        </Link>
        <Link
          href="#about"
          className="px-2 py-1 text-foreground hover:text-muted-foreground text-xs font-medium uppercase tracking-wide cursor-pointer transition-colors"
        >
          About
        </Link>
        <Link
          href="#stack"
          className="px-2 py-1 text-foreground hover:text-muted-foreground text-xs font-medium uppercase tracking-wide cursor-pointer transition-colors"
        >
          Stack
        </Link>
        <Link
          href="#contact"
          className="px-2 py-1 text-foreground hover:text-muted-foreground text-xs font-medium uppercase tracking-wide cursor-pointer transition-colors"
        >
          Contact
        </Link>

        <Link
          href="#contact"
          className="ml-4 inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background text-xs font-medium rounded-full hover:bg-neutral-200 transition-colors"
        >
          Let&apos;s Talk
          <svg
            className="w-3 h-3"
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
        </Link>
      </div>

      <button
        className="md:hidden relative w-8 h-6 flex flex-col justify-between items-center z-[60]"
        aria-label="Toggle menu"
        onClick={handleToggle}
      >
        <span className={spanOne} />
        <span className={spanTwo} />
        <span className={spanThree} />
      </button>
    </nav>
  );
}
