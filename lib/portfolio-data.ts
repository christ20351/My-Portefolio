export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return `${BASE_PATH}/${path}`;
  return `${BASE_PATH}${path}`;
}

export type ProjectCategory = "all" | "saas" | "systems" | "fullstack" | "mobile";

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  year: string;
  status: string;
  image: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  github?: string;
  demo?: string;
  privateSource?: boolean;
  storeNote?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  org: string;
  location: string;
  type: "work" | "cyber" | "education";
  summary: string;
  impact: string[];
  skills: string[];
}

export interface CapabilityGroup {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  org: string;
  initials: string;
}

export const PROFILE = {
  name: "Christ Fosso",
  fullName: "Christ Dimitri Faha Fosso",
  monogram: "CF",
  role: "Développeur Full-Stack & Cybersécurité · 2 ans d'expérience",
  location: "Yaoundé, Cameroun",
  coordinates: "3.8480° N, 11.5021° E",
  timezone: "Africa/Douala",
  email: "haurushaurus48@gmail.com",
  emailSecondary: "christdimitri382@gmail.com",
  phone: "+237 657 93 68 06",
  phoneSecondary: "+237 681 34 35 71",
  phoneHref: "tel:+237657936806",
  github: "https://github.com/christ20351",
  linkedin: "https://linkedin.com/in/Christ-fosso",
  tryhackme: "FosX",
  hackthebox: "HacXYZ123",
  cvPath: "/cv/Fosso_Christ_CV.pdf",
  cvFilename: "Fosso_Christ_CV.pdf",
  availability: "Disponible pour missions & collaborations — 2027",
  headline: "Je conçois des systèmes rapides, sûrs et mémorables.",
  subheadline:
    "Ingénieur full-stack avec 2 ans d'expérience (SaaS, APIs, mobile & cybersécurité web), actuellement chez Koryx SARL. Je construis des produits rapides, sécurisés et prêts pour la production.",
  stats: [
    { value: "2+", label: "Ans d'expérience", note: "Full-Stack & Cyber" },
    { value: "09+", label: "Projets & SaaS", note: "Web, Mobile & Ops" },
    { value: "OWASP", label: "Sécurité Web", note: "Pentest & CTF HTB" },
    { value: "19+", label: "Dépôts GitHub", note: "Open-source & R&D" },
  ],
};

export const MARQUEE_ITEMS = [
  "2 ans d'expérience",
  "Full-Stack Engineering",
  "SaaS & Automatisation",
  "Next.js & TypeScript",
  "FastAPI & Python",
  "Mobile & App Store",
  "Cybersécurité & OWASP",
  "PostgreSQL & Prisma",
];

export const PROJECTS: Project[] = [
  {
    id: "proxypulse",
    index: "01",
    title: "ProxyPulse",
    subtitle: "SaaS d'automatisation de visites Google & SEO",
    category: "saas",
    categoryLabel: "SaaS & Automatisation",
    year: "2026",
    status: "En production · Koryx",
    image: "/projects/proxypulse.jpg",
    summary:
      "Plateforme SaaS conçue chez Koryx SARL pour automatiser des visites organiques via Google sur des sites web afin d'améliorer leur référencement naturel.",
    details:
      "ProxyPulse orchestre le pilotage de navigateurs automatisés, des scénarios de navigation configurables et une exécution planifiée pour simuler des parcours réalistes de recherche et d'engagement SEO à grande échelle.",
    highlights: [
      "Pilotage automatisé de navigateurs et scénarios de navigation personnalisables",
      "Planification et orchestration distribuée des campagnes de visites Google",
      "Interface SaaS complète pour suivre l'exécution et optimiser les paramètres SEO",
    ],
    stack: ["SaaS", "Automatisation", "Browser Automation", "Full-Stack", "API REST"],
    demo: "https://proxypulse.koryx.net",
    privateSource: true,
    featured: true,
  },
  {
    id: "koryxhub",
    index: "02",
    title: "Koryx Hub",
    subtitle: "Plateforme d'analyse de marché & signaux en direct",
    category: "saas",
    categoryLabel: "SaaS & FinTech",
    year: "2026",
    status: "En production · Koryx",
    image: "/projects/koryxhub.jpg",
    summary:
      "Hub de trading développé chez Koryx SARL regroupant signaux Forex, or, indices, énergie et crypto suivis en direct, graphiques temps réel et calendrier économique.",
    details:
      "Conçu pour une transparence totale : chaque signal publié (entrée, stop loss, objectifs) est suivi bougie par bougie et archivé dans l'historique complet. La plateforme intègre lecture de tendance multi-unités (H1/H4/D1), alertes en direct et authentification Google.",
    highlights: [
      "Suivi en temps réel des signaux day & swing sur Forex, métaux, indices et crypto",
      "Graphiques interactifs avec indicateurs propriétaires, alertes et historique vérifié",
      "Lecture de structure de marché (H1, H4, D1) et calendrier économique public",
    ],
    stack: ["Next.js", "TypeScript", "Temps réel", "Auth Google", "FinTech"],
    demo: "https://hub.koryx.net",
    privateSource: true,
    featured: true,
  },
  {
    id: "waylo",
    index: "03",
    title: "Waylo",
    subtitle: "Suivi de bus scolaire en temps réel",
    category: "mobile",
    categoryLabel: "Mobile · App Store",
    year: "2026",
    status: "Disponible sur l'App Store",
    image: "/projects/waylo.jpg",
    summary:
      "Application mobile et plateforme web permettant aux parents et établissements de suivre les trajets de bus scolaires en temps réel.",
    details:
      "Waylo apporte sérénité et visibilité au quotidien autour du transport scolaire : suivi GPS des véhicules en direct, suivi des itinéraires et expérience fluide accessible directement sur iOS via l'App Store ainsi que sur le web.",
    highlights: [
      "Géolocalisation et suivi des bus scolaires en temps réel",
      "Expérience mobile publiée et disponible sur l'App Store",
      "Portail dédié pour coordonner trajets, arrêts et visibilité des familles",
    ],
    stack: ["Mobile", "App Store (iOS)", "Temps réel", "GPS Tracking", "TypeScript"],
    demo: "https://waylo.skora.app",
    privateSource: true,
    storeNote: "Disponible sur l'App Store",
    featured: true,
  },
  {
    id: "vigil",
    index: "04",
    title: "VIGIL v2.0",
    subtitle: "Système de monitoring centralisé temps réel",
    category: "systems",
    categoryLabel: "Systèmes & Cyber",
    year: "2026",
    status: "Open-source · MIT",
    image: "/vigil-dashboard.png",
    summary:
      "Plateforme auto-hébergée de supervision multi-machines avec agents légers Windows/Linux, serveur FastAPI WebSocket et interface temps réel.",
    details:
      "VIGIL permet aux équipes techniques de surveiller un parc de machines sans cloud ni abonnement. Chaque agent remonte les métriques CPU, RAM, disque, réseau et processus vers un serveur central FastAPI via WebSockets persistants.",
    highlights: [
      "Agents multi-plateformes légers avec installation automatisée (Windows & Linux)",
      "Streaming WebSocket bidirectionnel temps réel et gestion d'état en ligne / hors ligne",
      "Dashboard de sécurité centralisé avec alertes, activité et gestion des agents",
    ],
    stack: ["Python 3.11+", "FastAPI", "WebSockets", "Linux", "Windows", "Monitoring"],
    github: "https://github.com/christ20351/VIGIL",
    demo: "https://vigil-monitoring.vercel.app",
  },
  {
    id: "yarid",
    index: "05",
    title: "Yarid",
    subtitle: "Marketplace e-commerce multi-vendeurs",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2024—2025",
    status: "En production",
    image: "/yarid.png",
    summary:
      "Conception backend et architecture API d'une plateforme e-commerce permettant aux marchands de publier leurs catalogues et gérer les commandes clients.",
    details:
      "Développé en équipe chez Yarid Company dans un monorepo Turborepo. L'architecture repose sur des services TypeScript typés de bout en bout, une modélisation PostgreSQL via Prisma ORM et une interface Next.js orientée conversion.",
    highlights: [
      "Architecture monorepo Turborepo pour partager les schémas et la logique métier",
      "Modélisation relationnelle complète vendeurs / catalogues / paniers / commandes",
      "APIs REST performantes pensées pour la montée en charge et la fiabilité",
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "Prisma ORM", "PostgreSQL", "Turborepo"],
    demo: "https://yarid.cm",
    privateSource: true,
  },
  {
    id: "skora",
    index: "06",
    title: "Skora Console",
    subtitle: "Console d'accompagnement pédagogique adaptatif",
    category: "saas",
    categoryLabel: "EdTech & SaaS",
    year: "2026",
    status: "Prototype avancé",
    image: "/projects/skora.jpg",
    summary:
      "Interface de diagnostic scolaire qui transforme un bulletin en parcours de remédiation ciblé grâce à des tests adaptatifs par notion.",
    details:
      "Skora Console implémente la boucle pédagogique complète : saisie du bulletin, identification de la matière prioritaire, test adaptatif (+1/-1 sur la difficulté), diagnostic fin des lacunes, génération de fiches de renfort imprimables et suivi de progression.",
    highlights: [
      "Moteur adaptatif calibrant dynamiquement la difficulté par notion taguée",
      "Diagnostic automatique de sévérité et suivi de résolution des lacunes",
      "Expérience fluide Next.js 16 + Framer Motion orientée clarté pour les équipes",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Framer Motion"],
    github: "https://github.com/christ20351/skora-console",
  },
  {
    id: "loraone",
    index: "07",
    title: "LoraOne",
    subtitle: "Plateforme B2C de formations en ligne",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2026",
    status: "Complet",
    image: "/projects/loraone.jpg",
    summary:
      "Écosystème e-learning complet combinant catalogue de cours, quiz interactifs, sessions présentielles, back-office équipe et portail apprenant.",
    details:
      "Conçu avec une API Express 5 robuste reliée à Prisma (PostgreSQL / MySQL) et un frontend Next.js 16 / React 19 découpé entre l'espace équipe et le portail apprenant immersif, accompagné d'une suite de tests API end-to-end en Python.",
    highlights: [
      "API complète : auth, formations, quiz, sessions, inscriptions, stats et uploads",
      "Double espace équipe interne et portail apprenant avec suivi de progression",
      "Scripts d'automatisation dev/watchdog et tests end-to-end en Python",
    ],
    stack: ["Node.js 24", "Express 5", "Next.js 16", "React 19", "Prisma", "PostgreSQL"],
    github: "https://github.com/christ20351/lite-udemy",
  },
  {
    id: "network-tools",
    index: "08",
    title: "Network Tools",
    subtitle: "Outils réseau écrits from scratch",
    category: "systems",
    categoryLabel: "Systèmes & Cyber",
    year: "2026",
    status: "Open-source",
    image: "/projects/nettools.jpg",
    summary:
      "Implémentation pure Python du protocole ICMP (Ping) sans aucune dépendance externe : sockets brutes, RTT, TTL et perte de paquets.",
    details:
      "Collection d'outils bas niveau destinée à maîtriser les couches IP et ICMP sans boîte noire. Supporte la résolution DNS, les statistiques détaillées min/max/moyenne et l'extraction directe du TTL depuis les en-têtes IP sur Windows, Linux et macOS.",
    highlights: [
      "Zéro bibliothèque tierce — construction manuelle des paquets et checksums ICMP",
      "Compatibilité multi-plateforme (Windows, Linux, macOS)",
      "Mesure précise des temps aller-retour (RTT), TTL et taux de perte",
    ],
    stack: ["Python", "Raw Sockets", "ICMP", "TCP/IP", "DNS"],
    github: "https://github.com/christ20351/My-Network-Tool-build-from-scratch",
  },
  {
    id: "yoona",
    index: "09",
    title: "Yoona",
    subtitle: "Identité & landing page B2B supply-chain",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2026",
    status: "Livré",
    image: "/projects/yoona.jpg",
    summary:
      "Landing page éditoriale et parcours de pré-inscription pour un service de réapprovisionnement et de livraison coordonné à Yaoundé.",
    details:
      "Expérience vitrine rapide et entièrement autonome conçue pour présenter la proposition de valeur de Yoona auprès des commerces, restaurants et partenaires logistiques, avec responsive mobile soigné et schéma de réseau clair.",
    highlights: [
      "Direction artistique éditoriale pensée pour la confiance B2B locale",
      "Architecture HTML/CSS/JS ultralégère sans surcharge de framework",
      "Parcours complet de la découverte au formulaire waitlist et FAQ interactive",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "UI/UX Design", "Responsive"],
    github: "https://github.com/christ20351/Yoooona",
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: "01",
    title: "Architecture & Backend",
    subtitle: "APIs fiables, SaaS & automatisation",
    description:
      "Conception de services REST et temps réel (WebSockets), bases de données PostgreSQL exigeantes, automatisation / scraping et intégrations d'APIs tierces prêtes pour la production.",
    stack: ["Node.js", "Express", "FastAPI", "Python", "PostgreSQL", "Prisma", "Automatisation", "Scraping"],
  },
  {
    index: "02",
    title: "Frontend & Mobile",
    subtitle: "Interfaces rapides, éditoriales & App Store",
    description:
      "Expériences web et mobiles haute finition avec animations chorégraphiées, suivi temps réel, accessibilité, performance et publication sur mobile.",
    stack: ["Next.js", "React", "React Native", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    index: "03",
    title: "Cybersécurité & Pentest Web",
    subtitle: "Audits OWASP Top 10, Red & Blue Team",
    description:
      "Approche Secure by Design : audits complets et détection de vulnérabilités (XSS, CSRF, SQLi), rédaction de rapports PoC, correctifs et participation aux CTF HackTheBox / TryHackMe.",
    stack: ["Burp Suite", "OWASP ZAP", "Kali Linux", "Nmap", "OWASP Top 10", "XSS / CSRF / SQLi", "Rust", "Linux"],
  },
  {
    index: "04",
    title: "Produits Métier & IA",
    subtitle: "Outils concrets à fort impact terrain",
    description:
      "Livraison rapide de plateformes complètes (FinTech, EdTech, SaaS SEO, mobilité scolaire, e-commerce) avec une forte autonomie produit et technique.",
    stack: ["FinTech & Signaux", "SEO Automation", "Suivi GPS Temps Réel", "Diagnostic adaptatif", "Git / GitHub"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "koryx",
    period: "2026 — Présent",
    role: "Développeur Full-Stack",
    org: "Koryx SARL",
    location: "Yaoundé, Cameroun",
    type: "work",
    summary:
      "Conception et développement de plusieurs produits SaaS et plateformes métier en production, dont ProxyPulse et Koryx Hub.",
    impact: [
      "ProxyPulse (proxypulse.koryx.net) : SaaS d'automatisation de visites Google pour le SEO — pilotage de navigateurs, scénarios configurables et exécution planifiée",
      "Koryx Hub (hub.koryx.net) : plateforme d'analyse de marché et de signaux en direct (Forex, or, indices, énergie, crypto) avec historique transparent",
      "Plateforme de mise en relation bailleurs / locataires (annonces, filtres, messagerie) et outils métier internes",
    ],
    skills: ["Next.js", "TypeScript", "Node.js", "Automatisation", "APIs REST", "PostgreSQL"],
  },
  {
    id: "shaderl",
    period: "2024 — 2025",
    role: "Stagiaire Développeur Full-Stack",
    org: "Shaderl Company",
    location: "Yaoundé, Cameroun",
    type: "work",
    summary:
      "Contribution à une application de paiement bancaire sécurisée (projet confidentiel) selon les principes Secure by Design.",
    impact: [
      "Développement d'interfaces React et d'APIs Node.js performantes",
      "Chiffrement des données sensibles, gestion sécurisée des sessions et validation stricte des entrées",
    ],
    skills: ["React", "Node.js", "Secure by Design", "Chiffrement", "Sessions"],
  },
  {
    id: "afec",
    period: "2024 — 2025",
    role: "Stagiaire Cybersécurité & Pentesting Web",
    org: "AFEC Cameroun",
    location: "Yaoundé, Cameroun",
    type: "cyber",
    summary:
      "Audit complet et tests d'intrusion web orientés OWASP Top 10 avec accompagnement sur la remédiation.",
    impact: [
      "Détection de failles XSS, CSRF et injections SQL via Burp Suite, OWASP ZAP et Nmap",
      "Rédaction de rapports détaillés avec PoC, classification des risques et mise en œuvre des correctifs",
    ],
    skills: ["Burp Suite", "OWASP ZAP", "Nmap", "OWASP Top 10", "XSS / CSRF / SQLi"],
  },
  {
    id: "htb-holmes",
    period: "Sept. 2025",
    role: "Blue Teamer — Holmes CTF",
    org: "HackTheBox (HacXYZ123)",
    location: "En ligne",
    type: "cyber",
    summary:
      "Participation au Holmes CTF 2025, événement international orienté défense (Blue Team) organisé par HackTheBox — certificat obtenu.",
    impact: [
      "Investigation d'incidents, analyse de traces et raisonnement défensif sous contrainte de temps",
      "Également actif sur TryHackMe sous le pseudo FosX",
    ],
    skills: ["Blue Team", "Forensics", "Analyse", "HackTheBox"],
  },
  {
    id: "htb-ambassador",
    period: "Août 2025",
    role: "Red Teamer — Ambassador CTF",
    org: "HackTheBox (HacXYZ123)",
    location: "En ligne",
    type: "cyber",
    summary:
      "Participation au Meetup Ambassador CTF organisé par HackTheBox — certificat de participation obtenu.",
    impact: [
      "Exploration offensive, résolution de challenges web et réseau en équipe",
      "Développement de scripts d'automatisation rapides en compétition",
    ],
    skills: ["Red Team", "Pentest Web", "CTF", "Python"],
  },
  {
    id: "yarid",
    period: "2023 — 2025",
    role: "Développeur Full-Stack / Backend",
    org: "Yarid Company",
    location: "Remote · Yaoundé",
    type: "work",
    summary:
      "Développement d'applications web complètes et de la marketplace e-commerce Yarid permettant aux vendeurs de proposer leurs produits et gérer les commandes.",
    impact: [
      "APIs REST performantes (React, Next.js, Node.js, PostgreSQL, Prisma) en monorepo Turborepo",
      "Responsive design, optimisation et résolution de bugs critiques en production",
    ],
    skills: ["Next.js", "Node.js", "TypeScript", "Prisma", "PostgreSQL"],
  },
  {
    id: "iai-ing",
    period: "2025",
    role: "Diplôme d'Ingénieur",
    org: "Institut Africain d'Informatique (IAI Cameroun)",
    location: "Yaoundé, Cameroun",
    type: "education",
    summary:
      "Diplôme d'Ingénieur obtenu à l'IAI Cameroun, complété par le DTS en Informatique (2024 — 2025).",
    impact: [
      "Spécialisation génie logiciel, systèmes, réseaux et sécurité informatique",
      "Solides bases en architecture logicielle, bases de données et programmation multi-langages",
    ],
    skills: ["Génie Logiciel", "Systèmes & Réseaux", "Sécurité", "SQL", "Java"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "tagne",
    quote:
      "Christ est une personne très pragmatique et réactive face aux tâches confiées. Sa passion pour le code ne fait aucun doute.",
    author: "Tagne Miguel",
    role: "CTO",
    org: "Escrutin",
    initials: "TM",
  },
  {
    id: "wambo",
    quote:
      "En tant qu'encadreur académique de Faha Fosso Christ, je constate une progression constante : il a une vraie curiosité technique et s'en sort déjà remarquablement bien.",
    author: "Wambo Jeremy",
    role: "Enseignant",
    org: "IAI Cameroun",
    initials: "WJ",
  },
];
