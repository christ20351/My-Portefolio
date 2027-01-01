"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES } from "@/lib/portfolio-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState<string>(CAPABILITIES[0].index);

  return (
    <section
      id="expertise"
      className="relative border-t border-border bg-surface/35 py-24 md:py-32"
    >
      <div className="container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial manifesto column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-sand">
              02 — Expertise & vision
            </p>
            <h2 className="text-[clamp(2.2rem,4.6vw,3.7rem)] font-bold leading-[1.03] tracking-[-0.04em]">
              L&apos;exigence du{" "}
              <em className="editorial-italic text-primary">bas niveau</em>, le
              sens du produit.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Diplômé ingénieur de l&apos;Institut Africain d&apos;Informatique
              (IAI Cameroun) avec 2 ans d&apos;expérience, je développe des
              produits SaaS, mobiles et sécurisés chez Koryx SARL. Je passe avec
              aisance d&apos;une socket ICMP en Python pur à une interface
              Next.js ciselée ou un audit OWASP Top 10.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Expérience
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  2 ans de pratique terrain : SaaS, APIs, mobile App Store &
                  sécurité web.
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Profil Cyber
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  TryHackMe (FosX), HackTheBox (HacXYZ123), Burp Suite &
                  pentesting web.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right interactive typographic rows */}
          <div className="divide-y divide-border border-y border-border lg:col-span-7">
            {CAPABILITIES.map((cap, idx) => {
              const isOpen = activeIndex === cap.index;
              return (
                <motion.div
                  key={cap.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                >
                  <button
                    type="button"
                    id={`capability-${cap.index}`}
                    aria-expanded={isOpen}
                    onClick={() => setActiveIndex(cap.index)}
                    onMouseEnter={() => setActiveIndex(cap.index)}
                    className="group w-full py-7 text-left transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-xs transition-colors ${
                            isOpen ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {cap.index}
                        </span>
                        <div>
                          <h3
                            className={`text-2xl font-semibold tracking-[-0.03em] transition-colors md:text-3xl ${
                              isOpen
                                ? "text-foreground"
                                : "text-foreground/70 group-hover:text-foreground"
                            }`}
                          >
                            {cap.title}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {cap.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`mt-2 h-5 w-5 shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 text-primary"
                            : "text-muted-foreground group-hover:text-foreground"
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
                          <div className="pl-9 pt-5 md:pl-10">
                            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                              {cap.description}
                            </p>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {cap.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-foreground/85"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
