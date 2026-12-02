import { ArrowUp } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="page-container flex flex-col items-start justify-between gap-2 py-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">© {new Date().getFullYear()} Amine Moussaid</p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-accent-hover">
          Back to top<ArrowUp className="micro-icon micro-icon-up" size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
