import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="border-b border-border bg-canvas">
        <div className="page-container">
          <div className="h-16 flex items-center justify-between">

            {/* Logo */}
            <a
              href="#home"
              className="font-semibold tracking-tight text-ink hover:text-accent-hover transition-colors duration-150"
            >
              AM
            </a>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted hover:text-ink transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop social links */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="https://github.com/MsdAmine"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-muted hover:text-accent-hover transition-colors duration-150"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/amine-msd/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-muted hover:text-accent-hover transition-colors duration-150"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="#contact"
                className="action-secondary ml-2"
              >
                Contact
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className="lg:hidden inline-flex min-h-11 min-w-11 items-center justify-center text-ink hover:text-accent-hover transition-colors duration-150"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile navigation */}
          {isOpen && (
            <div className="mobile-menu lg:hidden border-t border-border py-5">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-control px-3 py-3 text-sm text-muted hover:bg-surface hover:text-ink transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-5 mt-5 pt-5 border-t border-border">
                <a
                  href="https://github.com/MsdAmine"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-muted hover:text-accent-hover transition-colors duration-150"
                >
                  <FaGithub size={19} />
                </a>

                <a
                  href="https://www.linkedin.com/in/amine-msd/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-muted hover:text-accent-hover transition-colors duration-150"
                >
                  <FaLinkedin size={19} />
                </a>

                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="ml-auto text-sm font-medium text-accent"
                >
                  Contact →
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;