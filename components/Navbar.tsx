import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

export default function Navbar() {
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

        {/* Mobile menu trigger — wire up to a drawer/sheet as the site grows */}
        <button className="md:hidden text-on-surface-variant" aria-label="Open menu">
          <span className="material-symbols-outlined" aria-hidden="true">
            menu
          </span>
        </button>
      </div>
    </header>
  );
}
