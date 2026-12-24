import Link from "next/link";
import { ArrowRight, GitBranch, Link as LinkIcon, Mail, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const socialLinks = [
  { label: "GitHub", href: personalInfo.github, icon: GitBranch },
  { label: "LinkedIn", href: personalInfo.linkedin, icon: LinkIcon },
  { label: "Email", href: `mailto:${personalInfo.email}`, icon: Mail },
];

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <footer className="portfolio-footer">
        <div className="footer-inner mx-auto max-w-7xl px-6">
          <div className="footer-main">
            <Link href="/#home" className="footer-brand" aria-label="Raymond home">
              <span className="footer-logo">R</span>
              <span>
                <b>{personalInfo.name}</b>
                <small>Build. Explore. Innovate.</small>
              </span>
            </Link>

            <nav className="footer-socials" aria-label="Social links">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"} aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </nav>

            <div className="footer-contact">
              <span><MapPin size={12} /> {personalInfo.location}</span>
              <a href={`mailto:${personalInfo.email}`}>Contact me <ArrowRight size={14} /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>{personalInfo.availability}</span>
            <span>© {personalInfo.name}</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
