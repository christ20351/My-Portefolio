import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page introuvable | Christ Fosso",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        Erreur 404
      </p>
      <h1 className="mt-4 text-5xl font-bold tracking-[-0.04em] sm:text-6xl">
        Page <em className="editorial-italic text-foreground/80">introuvable.</em>
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted-foreground sm:text-base">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
