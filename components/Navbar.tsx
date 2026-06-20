"use client";

import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 transition-all duration-200 ease-in-out">
      <div className="flex justify-between items-center px-gutter py-sm max-w-container-max mx-auto">
        <span className="font-headline-md text-headline-md font-bold text-on-surface">
          {profile.name}
        </span>

        <nav className="hidden md:flex items-center gap-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-sm md:hidden">
          <ThemeToggle />
          <button 
            className="text-on-surface-variant p-xs" 
            aria-label="Open menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface/95 backdrop-blur-md border-b border-outline-variant/30 flex flex-col py-sm shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="px-gutter py-sm font-title-md text-title-md text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
