"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { Magnetic } from "@/components/magnetic-button";
import { asset, MARQUEE_ITEMS, PROFILE } from "@/lib/portfolio-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [yaoundeTime, setYaoundeTime] = useState<string>("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  useEffect(() => {
    const formatTime = () => {
      try {
        return new Intl.DateTimeFormat("fr-FR", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
      } catch {
        return "";
      }
    };
    setYaoundeTime(formatTime());
    const id = window.setInterval(() => setYaoundeTime(formatTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative overflow-x-clip pt-24 sm:pt-28"
    >
      {/* Subtle warm editorial ambient wash — zero neon purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-primary/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-6%] top-[36%] h-[360px] w-[360px] rounded-full bg-sand/[0.06] blur-[110px]"
      />

      {/* Oversized scroll-linked background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[54%] select-none overflow-hidden opacity-[0.03] dark:opacity-[0.035]"
      >
        <motion.p
          style={{ x: watermarkX }}
          className="whitespace-nowrap font-sans text-[clamp(8rem,22vw,20rem)] font-bold leading-none tracking-[-0.06em]"
        >
          SYSTEMS · CODE · SECURITY
        </motion.p>
      </div>

      <div className="container relative z-10 pb-14 md:pb-20">
        {/* Top editorial metadata strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
        >
          <span className="flex items-center gap-2.5 text-foreground/90">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
            Portfolio · Édition 2027
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{PROFILE.location}</span>
            {yaoundeTime && (
              <span className="tabular-nums text-foreground/80">
                WAT {yaoundeTime}
              </span>
            )}
          </div>
        </motion.div>

        {/* Main asymmetric editorial hero grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: display headline & CTA */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-sand"
            >
              {PROFILE.role}
            </motion.p>

            <h1 className="text-[clamp(2.6rem,5.75vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.045em] text-foreground">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
                  className="block"
                >
                  Je conçois des
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
                  className="block"
                >
                  systèmes{" "}
                  <em className="editorial-italic text-primary">rapides,</em>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay: 0.32, ease: EASE }}
                  className="block"
                >
                  sûrs et{" "}
                  <em className="editorial-italic text-foreground/85">
                    mémorables.
                  </em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground"
            >
              {PROFILE.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.54, ease: EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <a
                  id="hero-cta-projects"
                  href="#projets"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Explorer mes projets
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  id="hero-cta-cv"
                  href={asset(PROFILE.cvPath)}
                  download="CV-Christ-Fosso.jpg"
                  className="inline-flex items-center gap-2.5 rounded-full border border-border px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/40 hover:bg-surface"
                >
                  <Download className="h-4 w-4" />
                  Télécharger CV
                </a>
              </Magnetic>

              <div className="ml-1 flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil GitHub de Christ Fosso"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/35 hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Profil LinkedIn de Christ Fosso"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/35 hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right column: editorial portrait frame with scroll parallax */}
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(14% 0% 0% 0% round 16px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            transition={{ duration: 0.95, delay: 0.25, ease: EASE }}
            style={{ y: portraitY }}
            className="lg:col-span-4"
          >
            <div className="group relative mx-auto max-w-[340px] overflow-hidden rounded-2xl border border-border bg-surface lg:max-w-none">
              <div className="relative aspect-[4/4.6] w-full overflow-hidden">
                <motion.img
                  style={{ scale: portraitScale }}
                  src={asset("/photo.jpg")}
                  alt="Portrait de Christ Dimitri Faha Fosso"
                  className="h-full w-full object-cover object-top grayscale-[45%] contrast-[1.08] brightness-[0.9] transition-all duration-700 group-hover:grayscale-0 group-hover:brightness-[0.96] dark:brightness-[0.82] dark:contrast-[1.12] dark:sepia-[10%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,hsl(var(--background)/0.45)_100%)] opacity-80 dark:opacity-100" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sand">
                    {PROFILE.coordinates}
                  </p>
                  <p className="mt-1 text-base font-semibold tracking-tight text-foreground">
                    {PROFILE.name}
                  </p>
                </div>
                <a
                  href="#contact"
                  aria-label="Contacter Christ Fosso"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:rotate-12"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.65, ease: EASE }}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-border pt-8 md:mt-20 md:grid-cols-4 md:gap-8"
        >
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-3xl font-bold tracking-[-0.04em] text-foreground md:text-4xl">
                {stat.value}
              </p>
              <p className="text-sm font-medium text-foreground/90">
                {stat.label}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {stat.note}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Seamless infinite kinetic marquee */}
      <div className="border-y border-border bg-surface/50 py-5">
        <div className="marquee-viewport">
          <div className="marquee-track items-center">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/80 md:text-sm">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
