export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return `${BASE_PATH}/${path}`;
  return `${BASE_PATH}${path}`;
}

export type ProjectCategory = "all" | "systems" | "fullstack" | "ai";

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
  role: "Ingénieur Logiciel Full-Stack & Cybersécurité",
  location: "Yaoundé, Cameroun",
  coordinates: "3.8480° N, 11.5021° E",
  timezone: "Africa/Douala",
  email: "haurushaurus48@gmail.com",
  phone: "+237 657 93 68 06",
  phoneHref: "tel:+237657936806",
  github: "https://github.com/christ20351",
  linkedin: "https://linkedin.com/in/Christ-fosso",
  cvPath: "/cv/mon CV.pdf.jpg",
  availability: "Disponible pour missions & collaborations — 2027",
  headline: "Je conçois des systèmes rapides, sûrs et mémorables.",
  subheadline:
    "Étudiant en Systèmes & Réseaux à l'IAI Cameroun, développeur full-stack et passionné de cybersécurité offensive et défensive. J'allie architecture rigoureuse, interfaces d'exception et culture terrain.",
  stats: [
    { value: "19+", label: "Dépôts open-source", note: "Sur GitHub" },
    { value: "02", label: "CTF HackTheBox", note: "Red & Blue Team" },
    { value: "06+", label: "Produits livrés", note: "Web, Mobile & Ops" },
    { value: "3e", label: "Année IAI", note: "Systèmes & Réseaux" },
  ],
};

export const MARQUEE_ITEMS = [
  "Full-Stack Engineering",
  "Next.js & TypeScript",
  "FastAPI & Python",
  "Rust Systems",
  "Cybersécurité & CTF",
  "Architecture API",
  "PostgreSQL & Prisma",
  "Intelligence Artificielle",
];

export const PROJECTS: Project[] = [
  {
    id: "vigil",
    index: "01",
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
    featured: true,
  },
  {
    id: "yarid",
    index: "02",
    title: "Yarid",
    subtitle: "Marketplace e-commerce multi-vendeurs",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    year: "2025—2026",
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
    featured: true,
  },
  {
    id: "skora",
    index: "03",
    title: "Skora Console",
    subtitle: "Console d'accompagnement pédagogique adaptatif",
    category: "ai",
    categoryLabel: "IA & EdTech",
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
    featured: true,
  },
  {
    id: "loraone",
    index: "04",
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
    index: "05",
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
    index: "06",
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
    subtitle: "APIs fiables, typées et prêtes pour la charge",
    description:
      "Conception de services REST et temps réel (WebSockets), modélisation relationnelle exigeante, authentification sécurisée et déploiement automatisé.",
    stack: ["Node.js", "Express 5", "FastAPI", "Python", "Spring Boot", "PostgreSQL", "Prisma", "MySQL"],
  },
  {
    index: "02",
    title: "Frontend & Mobile",
    subtitle: "Interfaces rapides, éditoriales et fluides",
    description:
      "Expériences web et mobiles haute finition avec animations chorégraphiées, accessibilité, performance Core Web Vitals et design systems durables.",
    stack: ["Next.js", "React 19", "React Native", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    index: "03",
    title: "Systèmes, Réseaux & Cyber",
    subtitle: "Culture bas niveau, défense et pentest web",
    description:
      "Développement d'outils réseau sans dépendances, monitoring multi-plateforme Linux/Windows, participation active aux CTF Red & Blue Team.",
    stack: ["Rust", "Linux", "TCP/IP & ICMP", "Pentest Web", "HackTheBox CTF", "CI/CD GitHub Actions"],
  },
  {
    index: "04",
    title: "IA Appliquée & Produit",
    subtitle: "Outils intelligents ancrés dans le réel",
    description:
      "Intégration de diagnostics adaptatifs, d'automatisations IA et d'interfaces pragmatiques qui font gagner du temps aux équipes et aux utilisateurs.",
    stack: ["Diagnostic adaptatif", "Automation Python", "Data Science", "Prototypage rapide", "UX Produit"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "yarid",
    period: "Mai 2025 — Présent",
    role: "Développeur Backend",
    org: "Yarid Company",
    location: "Remote · Yaoundé",
    type: "work",
    summary:
      "Développement en équipe de la marketplace e-commerce Yarid permettant aux vendeurs de proposer leurs produits et de traiter les commandes clients.",
    impact: [
      "Conception des APIs backend et de la base de données PostgreSQL avec Prisma",
      "Travail collaboratif en monorepo TypeScript / Turborepo dans le respect des délais",
    ],
    skills: ["Node.js", "TypeScript", "Prisma", "PostgreSQL", "Travail d'équipe"],
  },
  {
    id: "htb-holmes",
    period: "22 — 26 Sept. 2025",
    role: "Blue Teamer — Holmes CTF",
    org: "HackTheBox",
    location: "En ligne",
    type: "cyber",
    summary:
      "Participation au Holmes CTF 2025, premier événement en ligne orienté défense (Blue Team) organisé par HackTheBox — certificat de participation obtenu.",
    impact: [
      "Investigation d'incidents, analyse de traces et raisonnement défensif sous contrainte de temps",
      "Collaboration structurée et persévérance sur des scénarios cyber réalistes",
    ],
    skills: ["Blue Team", "Forensics", "Analyse", "HackTheBox"],
  },
  {
    id: "htb-ambassador",
    period: "01 — 03 Août 2025",
    role: "Red Teamer — Ambassador CTF",
    org: "HackTheBox",
    location: "En ligne",
    type: "cyber",
    summary:
      "Participation au Meetup Ambassador CTF organisé par la plateforme de hacking éthique HackTheBox — certificat de participation obtenu.",
    impact: [
      "Exploration offensive, résolution de challenges web et réseau en équipe",
      "Développement d'automatisations rapides et gestion de la pression en compétition",
    ],
    skills: ["Red Team", "Pentest Web", "CTF", "Esprit d'équipe"],
  },
  {
    id: "sliim",
    period: "Janv. — Mars 2025",
    role: "Support Technique & Formateur",
    org: "Sliim Technologies",
    location: "Remote · Yaoundé",
    type: "work",
    summary:
      "Accompagnement technique des clients autour du produit Cristal5 et animation de sessions de formation à la prise en main du logiciel.",
    impact: [
      "Résolution méthodique des incidents et vulgarisation claire des workflows",
      "Communication orientée utilisateur et pédagogie active",
    ],
    skills: ["Pédagogie", "Support N1/N2", "Communication", "Cristal5"],
  },
  {
    id: "iai",
    period: "Nov. 2023 — Présent",
    role: "Formation Systèmes & Réseaux (3e année)",
    org: "Institut Africain d'Informatique (IAI)",
    location: "Yaoundé, Cameroun",
    type: "education",
    summary:
      "Cursus en Génie Informatique / Systèmes et Réseaux, enrichi par des projets personnels full-stack, cybersécurité et intelligence artificielle.",
    impact: [
      "Acquisition des fondamentaux systèmes Linux, réseaux, algorithmique et génie logiciel",
      "Apprentissage autonome de Rust, Next.js, FastAPI et sécurité offensive",
    ],
    skills: ["Linux", "Réseaux", "Génie Logiciel", "SQL", "Java"],
  },
  {
    id: "bac",
    period: "2022 — 2023",
    role: "Baccalauréat Scientifique (Série C)",
    org: "Lycée Bilingue d'Ekounou",
    location: "Yaoundé, Cameroun",
    type: "education",
    summary:
      "Spécialisation mathématiques et sciences physiques, avec participation à des ateliers de programmation et projets scientifiques. Obtenu avec mention.",
    impact: [
      "Bases rigoureuses en logique mathématique et résolution de problèmes",
      "Premiers pas structurés en algorithmique et informatique",
    ],
    skills: ["Mathématiques", "Physique", "Algorithmique"],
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
