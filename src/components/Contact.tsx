import { ActionLink, ActionButton } from "./Action";
import MotionHeading from "./MotionHeading";
import { useState } from "react";
import { ArrowUpRight, Copy, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";

const email = "moussaid.amine19@gmail.com";
const emailHref = `mailto:${email}?subject=${encodeURIComponent("PFE opportunity — February 2027")}`;

function Contact() {
  const [copying, setCopying] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  async function copyEmail() {
    if (copying) return;
    setCopying(true);
    setCopyStatus("");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Couldn’t copy. Please select the email address.");
    } finally {
      setCopying(false);
    }
  }

  return (
    <section data-motion-group id="contact" className="section-space">
      <div className="page-container">
        <div className="contact-composition grid gap-8 border-t border-border pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12 lg:pt-10">
          <div className="min-w-0">
            <p data-motion-reveal className="mb-3 font-medium text-accent">Contact</p>
            <MotionHeading className="heading-section max-w-[14ch]">{"Let’s build reliable software."}</MotionHeading>
            <p data-motion-reveal className="mt-6 max-w-intro text-lead text-muted">
              Looking for a software engineering intern? I’m interested in
              Java/Spring Boot development, secure full-stack applications, and
              software quality.
            </p>
            <p data-motion-reveal className="mt-6 max-w-intro text-base font-medium text-ink">
              {profile.availability.split(/(February 2027)/).map((part, index) =>
                part === "February 2027" ? <strong key={index} className="font-semibold text-accent">{part}</strong> : part,
              )}
            </p>
          </div>

          <div data-motion-reveal className="min-w-0 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <h3 className="text-sm font-medium text-muted">Start a conversation</h3>
            <a href={emailHref} className="mt-3 inline-flex min-h-11 items-center break-all text-lg font-semibold text-ink underline decoration-border-strong underline-offset-4 hover:text-accent-hover">
              {email}
            </a>
            <div className="mt-5 flex flex-wrap gap-3">
              <ActionLink href={emailHref} variant="primary" magnetic>
                <Mail className="micro-icon micro-icon-diagonal" size={17} aria-hidden="true" />Email me
              </ActionLink>
              <ActionButton type="button" onClick={() => void copyEmail()} disabled={copying} className="disabled:cursor-wait">
                <Copy className="micro-icon micro-icon-diagonal" size={16} aria-hidden="true" />{copying ? "Copying…" : "Copy email"}
              </ActionButton>
            </div>
            <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 min-h-12 text-sm text-muted">{copyStatus}</p>

            <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-border pt-3">
              <a href="https://www.linkedin.com/in/amine-msd/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink hover:text-accent-hover">
                <FaLinkedin size={17} aria-hidden="true" />LinkedIn<ArrowUpRight className="micro-icon micro-icon-diagonal" size={14} aria-hidden="true" />
              </a>
              <a href="https://github.com/MsdAmine" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink hover:text-accent-hover">
                <FaGithub size={17} aria-hidden="true" />GitHub<ArrowUpRight className="micro-icon micro-icon-diagonal" size={14} aria-hidden="true" />
              </a>
            </div>
            <a href="/cv/Amine-Moussaid-CV.pdf" download className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-accent-hover">
              <Download className="micro-icon micro-icon-down" size={16} aria-hidden="true" />Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
