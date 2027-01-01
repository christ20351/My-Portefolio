"use client";

import type React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Magnetic } from "@/components/magnetic-button";
import { PROFILE } from "@/lib/portfolio-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject || `Contact portfolio — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Bonjour Christ,\n\n${formData.message}\n\n—\n${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    window.setTimeout(() => setSentNotice(false), 5000);
  };

  return (
    <section id="contact" className="relative border-t border-border py-24 md:py-32">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left direct contact column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-sand">
                05 — Contact
              </p>
              <h2 className="text-[clamp(2.3rem,5vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.04em]">
                Construisons quelque chose d&apos;
                <em className="editorial-italic text-primary">ambitieux.</em>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                Un produit web, une API robuste, un audit ou une collaboration
                technique ? Écrivez-moi directement — je réponds rapidement.
              </p>

              {/* Click-to-copy email spotlight */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="link-underline text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-primary md:text-xl"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copier l'adresse e-mail"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/35 hover:text-foreground"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" />
                      Copié
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copier
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-12 divide-y divide-border border-y border-border">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-primary"
              >
                <span className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>
                    <span className="block">{PROFILE.email}</span>
                    <span className="block font-mono text-[11px] text-muted-foreground">
                      {PROFILE.emailSecondary}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </a>
              <a
                href={PROFILE.phoneHref}
                className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-primary"
              >
                <span className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>
                    <span className="block">{PROFILE.phone}</span>
                    <span className="block font-mono text-[11px] text-muted-foreground">
                      {PROFILE.phoneSecondary}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </a>
              <div className="flex items-center justify-between py-4 text-sm">
                <span className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  {PROFILE.location}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-sand">
                  UTC+1
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right form column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="lg:col-span-7"
          >
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="surface-panel rounded-2xl p-6 sm:p-8 md:p-10"
            >
              <div className="mb-8 flex items-center justify-between border-b border-border pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span>Nouveau message</span>
                <span className="text-sand">Réponse &lt; 24h</span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Nom complet
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ex. Jean Dupont"
                    className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="vous@entreprise.com"
                    className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
                >
                  Sujet
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Développement web, API, sécurité, collaboration..."
                  className="h-12 w-full rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="mt-6 space-y-2">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Parlez-moi de votre besoin, de vos objectifs et de vos délais..."
                  className="w-full resize-none rounded-xl border border-input bg-background/60 p-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
                <Magnetic className="flex w-full justify-center sm:w-auto">
                  <button
                    type="submit"
                    id="contact-submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Envoyer via e-mail
                  </button>
                </Magnetic>
                <p className="text-xs text-muted-foreground">
                  Ouvre votre client mail avec le message pré-rempli.
                </p>
              </div>

              {sentNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-4 text-center font-mono text-xs text-primary"
                >
                  Brouillon prêt — merci pour votre message !
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
