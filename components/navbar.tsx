"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { PROFILE } from "@/lib/portfolio-data";

const NAV_LINKS = [
  { id: "projets", href: "#projets", label: "Projets" },
  { id: "expertise", href: "#expertise", label: "Expertise" },
  { id: "parcours", href: "#parcours", label: "Parcours" },
  { id: "temoignages", href: "#temoignages", label: "Avis" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("accueil");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["accueil", ...NAV_LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-border bg-background/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container flex h-20 items-center justify-between gap-4">
          <a
            href="#accueil"
            aria-label={`${PROFILE.name}, retour en haut`}
            className="group flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface font-mono text-xs font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              {PROFILE.monogram}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:inline-block">
              {PROFILE.name}
            </span>
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 rounded-full border border-border/80 bg-surface/60 p-1 backdrop-blur-md md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-border/80 bg-background shadow-sm"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
            >
              Discuter
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border md:hidden"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Hairline scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-primary"
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Navigation mobile"
            className="border-b border-border bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="container flex flex-col divide-y divide-border/70 py-4">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-4 text-lg font-medium tracking-tight transition-colors hover:text-primary"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
