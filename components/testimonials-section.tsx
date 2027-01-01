"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/portfolio-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TestimonialsSection() {
  return (
    <section
      id="temoignages"
      className="relative border-t border-border bg-surface/35 py-24 md:py-32"
    >
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-border pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-sand">
              04 — Témoignages
            </p>
            <h2 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              Ce que disent ceux qui{" "}
              <em className="editorial-italic text-primary">travaillent</em> avec
              moi.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE }}
              className="surface-panel flex h-full flex-col justify-between rounded-2xl p-8 md:p-10"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="editorial-italic block text-5xl leading-none text-primary/70"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-2 text-xl font-medium leading-[1.45] tracking-[-0.02em] text-foreground md:text-2xl">
                  {item.quote}
                </blockquote>
              </div>

              <figcaption className="mt-10 flex items-center gap-4 border-t border-border pt-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background font-mono text-xs font-semibold text-sand">
                  {item.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.author}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    {item.role} · {item.org}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
