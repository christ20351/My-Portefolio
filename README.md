# Christ Fosso — Portfolio

Portfolio personnel de **Christ Dimitri Faha Fosso**, développeur full-stack, étudiant en Systèmes & Réseaux à l'Institut Africain d'Informatique (IAI Cameroun) et passionné de cybersécurité et d'intelligence artificielle.

- **Site en ligne (GitHub Pages)** : https://christ20351.github.io/My-Portefolio/
- **GitHub** : https://github.com/christ20351
- **LinkedIn** : https://linkedin.com/in/Christ-fosso

## Projets mis en avant

- **VIGIL v2.0** — Système de monitoring centralisé temps réel (FastAPI, WebSockets, Python, multi-plateforme Windows/Linux).
- **Yarid** — Marketplace e-commerce multi-vendeurs (Next.js, Node.js, TypeScript, Prisma, PostgreSQL, Turborepo).
- **Skora Console** — Console d'accompagnement pédagogique avec tests adaptatifs et diagnostic de lacunes.
- **LoraOne** — Plateforme B2C de formations en ligne (Express 5, Prisma, Next.js 16, React 19).
- **Network Tools** — Implémentation ICMP (Ping) en Python pur sans dépendances externes.
- **Yoona** — Landing page éditoriale B2B pour un réseau de réapprovisionnement à Yaoundé.

## Stack technique

- **Framework** : Next.js 14 (App Router, export statique)
- **Langage** : TypeScript
- **Styles** : Tailwind CSS + variables CSS éditoriales (mode sombre par défaut + mode clair papier)
- **Typographies** : Space Grotesk, Instrument Serif, JetBrains Mono
- **Animations** : Framer Motion (révélations masquées, parallaxe au scroll, indicateurs `layoutId`, modales animées, respect de `prefers-reduced-motion`)
- **Déploiement** : GitHub Actions → GitHub Pages

## Développement local

```bash
pnpm install
pnpm dev
```

Build statique pour GitHub Pages :

```bash
GITHUB_PAGES=true pnpm build
```