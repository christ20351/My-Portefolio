import type React from "react";
import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionRoot } from "@/components/motion-root";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Christ Fosso — Développeur Full-Stack & Cybersécurité",
  description:
    "Portfolio de Christ Dimitri Faha Fosso, développeur full-stack et pentester web avec 2 ans d'expérience chez Koryx SARL. Projets ProxyPulse, Koryx Hub, Waylo, VIGIL et Yarid.",
  keywords: [
    "Christ Fosso",
    "Développeur Full-Stack",
    "Cybersécurité",
    "Yaoundé",
    "Cameroun",
    "Koryx SARL",
    "ProxyPulse",
    "Koryx Hub",
    "Waylo",
    "VIGIL",
    "Next.js",
    "FastAPI",
  ],
  authors: [{ name: "Christ Fosso", url: "https://github.com/christ20351" }],
  openGraph: {
    title: "Christ Fosso — Développeur Full-Stack & Cybersécurité",
    description:
      "2 ans d'expérience en développement SaaS, mobile, APIs et cybersécurité web. Découvrez ProxyPulse, Koryx Hub, Waylo, VIGIL et Yarid.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0B0D" },
    { media: "(prefers-color-scheme: light)", color: "#F5F2EC" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/25">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <MotionRoot>
            <div className="film-grain" aria-hidden="true" />
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <div className="flex-1">{children}</div>
              <Footer />
            </div>
          </MotionRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}
