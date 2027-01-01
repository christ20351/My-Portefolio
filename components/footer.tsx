import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container py-16 md:py-20">
        <div className="flex flex-col justify-between gap-10 border-b border-border pb-14 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-sand">
              {PROFILE.availability}
            </p>
            <p className="text-[clamp(2.8rem,9vw,7rem)] font-bold leading-[0.9] tracking-[-0.055em] text-foreground">
              {PROFILE.name}
              <span className="text-primary">.</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-xs font-medium text-foreground/85 transition-colors hover:border-foreground/35 hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-xs font-medium text-foreground/85 transition-colors hover:border-foreground/35 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-xs font-medium text-foreground/85 transition-colors hover:border-foreground/35 hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {currentYear} {PROFILE.fullName} — Tous droits réservés.
          </p>
          <a
            href="#accueil"
            className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em] text-foreground/80 transition-colors hover:text-primary"
          >
            Haut de page
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
