import React from "react";

interface SidebarProps {
  sidebar: boolean;
  handleToggle: () => void;
}

function Sidebar({ sidebar, handleToggle }: SidebarProps) {
  return (
    <>
      {sidebar && (
        <div className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden opacity-100 pointer-events-auto">
          <a
            href="#about"
            className="text-3xl font-bold uppercase tracking-tight text-white hover:text-neutral-400 cursor-pointer translate-y-0 opacity-100 transition-all duration-500"
            onClick={handleToggle}
          >
            About
          </a>
          <a
            href="#work"
            className="text-3xl font-bold uppercase tracking-tight text-white hover:text-neutral-400 cursor-pointer translate-y-0 opacity-100 transition-all duration-500"
            onClick={handleToggle}
          >
            Featured Work
          </a>
          <a
            href="#contact"
            className="text-3xl font-bold uppercase tracking-tight text-white hover:text-neutral-400 cursor-pointer translate-y-0 opacity-100 transition-all duration-500"
            onClick={handleToggle}
          >
            Contact
          </a>
        </div>
      )}
    </>
  );
}

export default Sidebar;
