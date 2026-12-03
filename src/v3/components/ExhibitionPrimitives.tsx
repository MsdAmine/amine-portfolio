import type { ReactNode } from "react";

import { ArrowUpRight } from "lucide-react";

import { compositionHref } from "../app/paths";

import SiteLink from "./SiteLink";



export function Dot() { return <span className="orange-dot">.</span>; }

export function Action({ children, href, outline = false }: { children: ReactNode; href: string; outline?: boolean }) {
  return <SiteLink className={`exhibition-action ${outline ? "outline" : ""}`} href={href}><span>{children}</span><ArrowUpRight size={17} strokeWidth={1.4} /></SiteLink>;
}

export function PageFooter() {
  return <footer className="page-footer"><SiteLink className="monogram" href={compositionHref("home")}>AM.</SiteLink><p className="technical-label">Engineering × Design × Motion</p><SiteLink href={compositionHref("contact")}>Start a conversation <ArrowUpRight size={17} strokeWidth={1} /></SiteLink></footer>;
}

export function DraftAnnotations() {
  return <svg className="draft-annotations" viewBox="0 0 800 700" aria-hidden="true"><g fill="none" stroke="#867b68" strokeWidth="0.7"><path d="M194 135H239L303 177" /><path d="M636 287H692L731 250" /><path d="M586 503L644 542H683" /><path d="M200 569V618M188 606H212" /><path d="M535 88V122M525 106H546" /></g><g fill="#28241d" fontFamily="Georgia,serif" fontStyle="italic" fontSize="17"><text x="196" y="125">01</text><text x="716" y="239">02</text><text x="666" y="531">03</text></g><circle cx="303" cy="177" r="3" fill="#ff5a00" /><circle cx="586" cy="503" r="2" fill="#353027" /></svg>;
}
