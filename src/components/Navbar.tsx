import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

import { useTheme } from "../hooks/useTheme";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const { theme, isTransitioning, toggleTheme } = useTheme();
  const themeLabel = theme === "light" ? "Switch to dark theme" : "Switch to light theme";
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav aria-label="Primary navigation" className="studio-navigation border-b border-border bg-canvas">
        <div className="page-container">
          <div className="h-16 flex items-center justify-between">
            <a
              href="#home"
              aria-label="AM — Amine Moussaid — home"
              onClick={() => setIsOpen(false)}
              className="inline-flex min-h-11 items-center gap-2 text-xl font-semibold tracking-tight text-ink hover:text-accent-hover"
            >
              AM
              <span aria-hidden="true" className="h-px w-4 bg-accent" />
            </a>

            <div className="ml-auto hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-micro-link inline-flex min-h-11 items-center text-sm text-muted hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="ml-4 flex items-center gap-1 md:ml-6">
              <button
                type="button"
                aria-label={themeLabel}
                title={themeLabel}
                aria-disabled={isTransitioning}
                onClick={(event) => void toggleTheme(event.currentTarget)}
                className="theme-toggle relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control text-muted hover:text-accent-hover"
              >
                <Moon size={20} aria-hidden="true" className={`theme-icon ${theme === "light" ? "theme-icon-visible" : ""}`} />
                <Sun size={20} aria-hidden="true" className={`theme-icon ${theme === "dark" ? "theme-icon-visible" : ""}`} />
              </button>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="md:hidden inline-flex min-h-11 min-w-11 items-center justify-center text-ink hover:text-accent-hover"
              >
                {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div
            id="mobile-navigation"
            hidden={!isOpen}
            className="mobile-menu md:hidden border-t border-border py-4"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-control px-3 py-3 text-sm text-muted hover:bg-surface hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
