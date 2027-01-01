"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "@/lib/portfolio-data";

const EASE = [0.22, 1, 0.36, 1] as const;

function getTypeMeta(type: ExperienceItem["type"]) {
  switch (type) {
    case "cyber":
      return {
        label: "Cybersécurité · CTF",
        icon: <ShieldCheck className="h-4 w-4" />,
      };
    case "education":
      return {
        label: "Formation",
        icon: <GraduationCap className="h-4 w-4" />,
      };
    default:
      return {
        label: "Expérience",
        icon: <Briefcase className="h-4 w-4" />,
      };
  }
}

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 30%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="parcours" className="relative border-t border-border py-24 md:py-32">
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-sand">
              03 — Parcours & distinctions
            </p>
            <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
              Terrain, compétitions{" "}
              <em className="editorial-italic text-primary">CTF</em> &
              fondamentaux.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Cliquez sur une étape pour afficher les missions, réalisations et
            compétences mobilisées.
          </p>
        </div>

        <div ref={containerRef} className="relative pl-8 md:pl-12">
          {/* Background static rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-border md:left-[15px]"
          />
          {/* Scroll-driven active progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-primary md:left-[15px]"
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => {
              const isOpen = expandedId === exp.id;
              const meta = getTypeMeta(exp.type);
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border transition-colors md:-left-12 md:h-8 md:w-8 ${
                      isOpen
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground"
                    }`}
                  >
                    {meta.icon}
                  </span>

                  <button
                    type="button"
                    id={`exp-item-${exp.id}`}
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId(isOpen ? "" : exp.id)}
                    className={`surface-panel w-full rounded-2xl p-6 text-left transition-all duration-300 md:p-7 ${
                      isOpen
                        ? "border-foreground/20"
                        : "hover:border-foreground/15"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                          <span className={isOpen ? "text-primary" : "text-sand"}>
                            {exp.period}
                          </span>
                          <span className="text-muted-foreground">·</span>
                          <span className="text-muted-foreground">
                            {meta.label}
                          </span>
                        </div>
                        <h3 className="mt-2 text-xl font-bold tracking-[-0.025em] md:text-2xl">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground/85">
                            {exp.org}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {exp.location}
                          </span>
                        </p>
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 border-t border-border/80 pt-5">
                            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                              {exp.summary}
                            </p>
                            <ul className="mt-4 space-y-2">
                              {exp.impact.map((line) => (
                                <li
                                  key={line}
                                  className="flex items-start gap-2.5 text-sm text-foreground/90"
                                >
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {exp.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-foreground/80"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
