import { social, type Language } from "./site";

type Link = { label: string; href: string };

type Experience = {
  title: string;
  organization: string;
  period: string;
  highlights: string[];
  href?: string;
};

type Education = {
  title: string;
  institution: string;
  period: string;
  detail?: string;
};

type Skills = { title: string; items: string[] };

export type ProfileLanguage = Language;

export type Profile = {
  name: string;
  handle: string;
  role: string;
  about: {
    intro: string;
    background: string;
    ariane: string;
    m3: string;
    oteria: string;
    personal: string;
    taiwan: string;
    interests: string;
  };
  links: Link[];
  cv: {
    headline: string;
    summary: string;
    experience: Experience[];
    education: Education[];
    skills: Skills[];
  };
};

const name = "Noah David";
const handle = "n0xah";
const links = Object.entries(social).map(([label, href]) => ({ label, href }));

export const profile: Record<ProfileLanguage, Profile> = {
  fr: {
    name,
    handle,
    role: "Indépendant en ingénierie des systèmes et automatisation",
    about: {
      intro: "Je suis indépendant et je développe Synvea, mon activité d’intégration de systèmes et d’automatisation. La cyberdéfense m’a donné une expérience concrète de l’exploitation et de la sécurité des systèmes. Mon infrastructure personnelle et mon labo IA prolongent ce travail sur des sujets que je choisis.",
      background: "Parcours professionnel",
      ariane: "Pendant trois ans d’alternance en cyberdéfense, j’ai travaillé sur les contrôles de vulnérabilités et de maturité Active Directory. J’ai suivi les audits, vérifié des corrections, automatisé une partie du suivi des actions de sécurité et contribué à l’amélioration du SOC.",
      m3: "En stage à la DSI, j’ai participé à l’installation et à la configuration d’équipements réseau. J’ai cartographié les équipements, analysé des vulnérabilités et préparé un plan de remédiation.",
      oteria: "J’ai obtenu le titre d’Expert en Cybersécurité, niveau 7 (Bac+5, RNCP39999), en 2026 et terminé premier de la promotion Blue Team 2025–2026.",
      personal: "En dehors du travail",
      taiwan: "Après mon alternance, je suis parti seul plusieurs semaines à Taïwan. À mon retour en France, j’ai repris mes projets et commencé à développer activement Synvea.",
      interests: "Je m’intéresse à la technologie, au fonctionnement des entreprises, à la finance et à l’entrepreneuriat. J’aime aussi la randonnée, le ski et la callisthénie.",
    },
    links,
    cv: {
      headline: "Ingénierie des systèmes, cybersécurité et automatisation",
      summary: "Indépendant avec Synvea. Trois ans d’alternance en cyberdéfense, avec des missions de contrôle de vulnérabilités, de suivi d’audits et d’automatisation.",
      experience: [
        {
          title: "Indépendant",
          organization: "Synvea",
          period: "Aujourd’hui",
          highlights: [
            "Développement d’une activité d’intégration de systèmes et d’automatisation.",
            "Mise en ligne et vérification du parcours de contact de la première version du site Synvea.",
          ],
          href: social.Synvea,
        },
        {
          title: "Apprenti ingénieur cybersécurité",
          organization: "ArianeGroup",
          period: "Octobre 2023 – 30 septembre 2026",
          highlights: [
            "Contrôles récurrents de vulnérabilités et de maturité Active Directory.",
            "Suivi des audits, réalisation de contre-audits et automatisation de tâches liées aux plans d’action et aux indicateurs.",
            "Contribution à l’amélioration continue du SOC.",
          ],
        },
        {
          title: "Stage assistant DSI",
          organization: "M3 Groupe",
          period: "Avril – juin 2023",
          highlights: [
            "Participation à l’installation et à la configuration d’équipements réseau.",
            "Cartographie des équipements, analyse de vulnérabilités et préparation d’un plan de remédiation.",
          ],
        },
      ],
      education: [
        {
          title: "Expert en Cybersécurité, niveau 7 (Bac+5, RNCP39999)",
          institution: "Oteria Cyber School",
          period: "2024–2026",
          detail: "Premier de la promotion Blue Team 2025–2026.",
        },
        {
          title: "Bachelor Cybersécurité",
          institution: "Oteria Cyber School",
          period: "2023–2024",
        },
        {
          title: "DUT Réseaux et Télécommunications, parcours Cybersécurité",
          institution: "IUT d’Annecy",
          period: "2021–2023",
        },
      ],
      skills: [
        { title: "Cybersécurité défensive", items: ["Gestion des vulnérabilités", "Maturité Active Directory", "Suivi d’audits"] },
        { title: "Infrastructure", items: ["Linux", "Réseaux", "Docker", "Diagnostic de services"] },
        { title: "Intégration et automatisation", items: ["Python", "PowerShell", "API", "n8n"] },
      ],
    },
  },
  en: {
    name,
    handle,
    role: "Independent systems engineer working on integration and automation",
    about: {
      intro: "I work independently and I’m building Synvea, a systems integration and automation business. My time in cyber defence gave me hands-on experience of how systems are run and secured. My personal infrastructure and AI lab give me room to take that work in directions of my own.",
      background: "Professional experience",
      ariane: "During my three-year cyber defence apprenticeship, I worked on vulnerability and Active Directory maturity checks. I followed up on audits, verified fixes, automated parts of security action tracking and contributed to improvements in the security operations centre.",
      m3: "As an IT intern, I helped install and configure network equipment. I mapped assets, assessed vulnerabilities and prepared a remediation plan.",
      oteria: "I earned the French professional qualification Expert en Cybersécurité, level 7 (RNCP39999), in 2026 and ranked first in the 2025–2026 Blue Team cohort.",
      personal: "Outside work",
      taiwan: "After my apprenticeship, I spent several weeks travelling solo in Taiwan. Back in France, I returned to my projects and began actively building Synvea.",
      interests: "I’m interested in technology, how businesses work, finance and entrepreneurship. I also enjoy hiking, skiing and calisthenics.",
    },
    links,
    cv: {
      headline: "Systems engineering, cybersecurity and automation",
      summary: "Independent through Synvea. Three years as a cyber defence apprentice, working on vulnerability checks, audit follow-up and automation.",
      experience: [
        {
          title: "Independent systems engineer",
          organization: "Synvea",
          period: "Present",
          highlights: [
            "Building a systems integration and automation business.",
            "Launched the first version of the Synvea website and verified its contact flow.",
          ],
          href: social.Synvea,
        },
        {
          title: "Cybersecurity engineering apprentice",
          organization: "ArianeGroup",
          period: "October 2023 – 30 September 2026",
          highlights: [
            "Recurring vulnerability and Active Directory maturity checks.",
            "Audit follow-up, remediation verification and automation of tasks related to action plans and security metrics.",
            "Contributed to continuous improvements in the security operations centre.",
          ],
        },
        {
          title: "IT department intern",
          organization: "M3 Groupe",
          period: "April – June 2023",
          highlights: [
            "Helped install and configure network equipment.",
            "Mapped equipment, assessed vulnerabilities and prepared a remediation plan.",
          ],
        },
      ],
      education: [
        {
          title: "Expert en Cybersécurité, level 7 (Bac+5, RNCP39999)",
          institution: "Oteria Cyber School",
          period: "2024–2026",
          detail: "Ranked first in the 2025–2026 Blue Team cohort.",
        },
        {
          title: "Bachelor in Cybersecurity",
          institution: "Oteria Cyber School",
          period: "2023–2024",
        },
        {
          title: "DUT in Networks and Telecommunications, Cybersecurity track",
          institution: "IUT d’Annecy",
          period: "2021–2023",
        },
      ],
      skills: [
        { title: "Defensive security", items: ["Vulnerability management", "Active Directory maturity", "Audit follow-up"] },
        { title: "Infrastructure", items: ["Linux", "Networking", "Docker", "Service troubleshooting"] },
        { title: "Integration and automation", items: ["Python", "PowerShell", "APIs", "n8n"] },
      ],
    },
  },
};

export function getProfile(lang: ProfileLanguage): Profile {
  return profile[lang];
}
