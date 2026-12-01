import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="section-space">
      <div className="page-container">
        <div className="border-t border-border pt-8">
          <div className="max-w-4xl">
            <p className="text-accent font-medium mb-3">Contact</p>

            <h2 className="heading-section mb-6">
              Let&apos;s Build Something
            </h2>

            <p className="max-w-intro text-muted text-lead mb-10">
              I&apos;m currently preparing for the next step in my software
              engineering career. If you&apos;re interested in my work,
              projects, or potential opportunities, feel free to get in touch.
            </p>

            {/* Contact actions */}
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:moussaid.amine19@gmail.com"
                className="action-primary"
              >
                <Mail size={17} />
                Email Me
              </a>

              <a
                href="https://www.linkedin.com/in/amine-msd/"
                target="_blank"
                rel="noreferrer"
                className="action-secondary"
              >
                <FaLinkedin size={17} />
                LinkedIn
                <ArrowUpRight size={15} />
              </a>

              <a
                href="https://github.com/MsdAmine"
                target="_blank"
                rel="noreferrer"
                className="action-secondary"
              >
                <FaGithub size={17} />
                GitHub
                <ArrowUpRight size={15} />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;