import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { useMagneticAction } from "../hooks/useMagneticAction";

type ActionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "secondary"; magnetic?: boolean };

export function ActionLink({ children, className = "", variant = "secondary", magnetic = false, ...props }: ActionLinkProps) {
  const ref = useMagneticAction(magnetic);
  return (
    <a {...props} ref={ref} className={`action-${variant} action-enhanced ${className}`}>
      <span className="action-visual">{children}</span>
    </a>
  );
}

export function ActionButton({ children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...props} className={`action-secondary action-enhanced ${className}`}>
      <span className="action-visual">{children}</span>
    </button>
  );
}
