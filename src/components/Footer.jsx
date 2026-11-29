import { GithubIcon, LinkedinIcon } from "./icons";
import { siteConfig } from "../data/siteConfig";

const socialLink =
  "inline-flex items-center gap-2 rounded text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)] focus-ring";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] py-6">
      <div className="container-page flex flex-col gap-4 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Cleopatra Samwel Andrea · Tanzania</p>
        <div className="flex flex-wrap items-center gap-5">
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className={socialLink}>
            <GithubIcon size={16} /> GitHub
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className={socialLink}>
            <LinkedinIcon size={16} /> LinkedIn
          </a>
          <p>Hosted on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
