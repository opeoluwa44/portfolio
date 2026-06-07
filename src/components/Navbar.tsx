"use client";

import Link from "next/link";
import clsx from "clsx";

interface NavbarProps {
  handleToggle: () => void;
  sidebar: boolean;
}

export default function Navbar({ handleToggle, sidebar }: NavbarProps) {
  const spanOne = clsx(
    "block w-full h-[2px] rounded-full transition-all duration-300 origin-center bg-white",
    sidebar && "rotate-45 translate-y-[11px]",
  );
  const spanTwo = clsx(
    "block w-full h-[2px] rounded-full transition-all duration-300 bg-white",
    sidebar && "opacity-0 scale-x-0",
  );
  const spanThree = clsx(
    "block w-full h-[2px] rounded-full transition-all duration-300 origin-center bg-white",
    sidebar && "-rotate-45 -translate-y-[11px]",
  );
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 md:px-12 md:py-8 transition-all duration-300  bg-[#0a0a0a]/90">
      <Link
        className="px-2 py-1 transition-colors duration-300 text-white hover:text-neutral-400 text-sm font-bold tracking-tight uppercase"
        href="/"
      >
        Opeoluwa Bello
      </Link>
      <div className="hidden md:flex flex-row gap-3 items-center">
        <Link
          href="#about"
          className="px-2 py-1 text-white hover:text-neutral-400 text-xs font-medium uppercase cursor-pointer"
        >
          About
        </Link>
        <Link
          href="#work"
          className="px-2 py-1 text-white hover:text-neutral-400 text-xs font-medium uppercase cursor-pointer"
        >
          Featured Work
        </Link>
        <Link
          href="#contact"
          className="px-2 py-1 text-white hover:text-neutral-400 text-xs font-medium uppercase cursor-pointer"
        >
          Contact
        </Link>
      </div>

      <button
        className="md:hidden relative w-8 h-6 flex flex-col justify-between items-center z-[60]"
        aria-label="Toggle menu"
        onClick={handleToggle}
      >
        <span className={spanOne}></span>
        <span className={spanTwo}></span>
        <span className={spanThree}></span>
      </button>
    </nav>
  );
}
