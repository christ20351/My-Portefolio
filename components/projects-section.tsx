"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Lock,
  Smartphone,
  X,
} from "lucide-react";
import {
  asset,
  type Project,
  type ProjectCategory,
  PROJECTS,
} from "@/lib/portfolio-data";

const EASE = [0.22, 1, 0.36, 1] as const;

const FILTERS: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "saas", label: "SaaS & FinTech" },
  { value: "mobile", label: "Mobile" },
  { value: "fullstack", label: "Full-Stack" },
  { value: "systems", label: "Systèmes & Cyber" },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="projets" className="relative py-24 md:py-32">
      <div className="container">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-sand">
              01 — Sélection de projets
            </p>
            <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
              Des réalisations{" "}
              <em className="editorial-italic text-primary">concrètes</em>, du
              noyau à l&apos;interface.
            </h2>
          </div>

          {/* Filter pills with shared layoutId indicator */}
          <div
            role="tablist"
            aria-label="Filtrer les projets par catégorie"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  id={`filter-${item.value}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.value)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    active
                      ? "text-primary-foreground"
                      : "border border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-primary"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial asymmetric project grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isWide = filter === "all" && idx === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: EASE,
                  }}
                  className={`group flex flex-col ${isWide ? "md:col-span-2" : ""}`}
                >
                  <button
                    type="button"
                    id={`project-card-${project.id}`}
                    onClick={() => setSelected(project)}
                    className={`surface-panel relative overflow-hidden rounded-2xl text-left transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isWide
                        ? "grid grid-cols-1 lg:grid-cols-12"
                        : "flex h-full flex-col"
                    }`}
                  >
                    {/* Visual frame */}
                    <div
                      className={`relative overflow-hidden ${
                        project.id === "vigil"
                          ? "bg-[#06090F]"
                          : "bg-surface-elevated"
                      } ${
                        isWide
                          ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
                          : "aspect-[16/10] w-full"
                      }`}
                    >
                      <img
                        src={asset(project.image)}
                        alt={project.title}
                        className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                          project.id === "vigil"
                            ? "object-contain p-3"
                            : "object-cover object-top"
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
                      <span className="absolute left-4 top-4 rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground backdrop-blur-md">
                        {project.index} · {project.year}
                      </span>
                    </div>

                    {/* Content */}
                    <div
                      className={`flex flex-1 flex-col justify-between p-6 md:p-8 ${
                        isWide ? "lg:col-span-5" : ""
                      }`}
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
                            {project.categoryLabel}
                          </span>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {project.status}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold tracking-[-0.03em] text-foreground md:text-3xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-foreground/75">
                          {project.subtitle}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-8 flex items-end justify-between gap-4 border-t border-border/80 pt-5">
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] text-muted-foreground">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-study detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="surface-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-background"
            >
              <button
                type="button"
                id="close-project-modal"
                aria-label="Fermer la fiche projet"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/85 text-foreground backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
              >
                <X className="h-4 w-4" />
              </button>

              <div
                className={`relative aspect-[16/9] w-full overflow-hidden ${
                  selected.id === "vigil" ? "bg-[#06090F]" : "bg-surface-elevated"
                }`}
              >
                <img
                  src={asset(selected.image)}
                  alt={selected.title}
                  className={`h-full w-full ${
                    selected.id === "vigil"
                      ? "object-contain p-2 sm:p-3"
                      : "object-cover object-top"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-primary">{selected.categoryLabel}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">{selected.year}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-sand">{selected.status}</span>
                </div>

                <h3
                  id="modal-project-title"
                  className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-4xl"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-base font-medium text-foreground/80">
                  {selected.subtitle}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {selected.details}
                </p>

                <div className="mt-8 border-t border-border pt-6">
                  <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
                    Points clés
                  </h4>
                  <ul className="space-y-3">
                    {selected.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-sand">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Visiter le site
                    </a>
                  )}
                  {selected.github && !selected.privateSource && (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-surface"
                    >
                      <Github className="h-4 w-4" />
                      Code source
                    </a>
                  )}
                  {selected.privateSource && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-3 font-mono text-xs text-muted-foreground">
                      <Lock className="h-3.5 w-3.5 text-sand" />
                      Code source privé
                    </span>
                  )}
                  {selected.storeNote && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-3 font-mono text-xs text-foreground/90">
                      <Smartphone className="h-3.5 w-3.5 text-primary" />
                      {selected.storeNote}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
