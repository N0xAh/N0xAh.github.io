export const languages = ["fr", "en"] as const;
export type Language = (typeof languages)[number];
export type LocalizedPaths = Partial<Record<Language, string>>;

export const sections = ["home", "about", "projects", "articles", "contact", "cv"] as const;
export type Section = (typeof sections)[number];

export const segments = {
  fr: { home: "", about: "a-propos", projects: "projets", articles: "blog", contact: "contact", cv: "cv" },
  en: { home: "", about: "about", projects: "projects", articles: "blog", contact: "contact", cv: "cv" },
} satisfies Record<Language, Record<Section, string>>;

export function sectionPath(lang: Language, section: Section): string {
  const segment = segments[lang][section];
  return segment ? `/${lang}/${segment}/` : `/${lang}/`;
}

export function sectionPaths(section: Section): Record<Language, string> {
  return { fr: sectionPath("fr", section), en: sectionPath("en", section) };
}

export const social = {
  GitHub: "https://github.com/N0xAh",
  LinkedIn: "https://www.linkedin.com/in/noah-david1/",
  Synvea: "https://synvea.fr/",
};

export const cvPdfPath = (lang: Language) => `/assets/docs/cv_noah_david_${lang}.pdf`;

export const copy = {
  fr: {
    language: "Français",
    navigation: "Navigation principale",
    skip: "Aller au contenu",
    intro: "Cybersécurité, infrastructure, IA et automatisation",
    overview: "Je suis Noah David. J’aime comprendre comment les systèmes fonctionnent, les sécuriser et les faire travailler ensemble. Après trois ans en cyberdéfense chez ArianeGroup, je développe Synvea, j’administre mon infrastructure personnelle et j’expérimente avec des agents IA.",
    sections: { home: "Accueil", about: "À propos", projects: "Projets", articles: "Articles", contact: "Contact", cv: "CV" },
    descriptions: {
      home: "Noah David. Cybersécurité, infrastructure personnelle, agents IA et automatisation. Fondateur de Synvea.",
      about: "Mon parcours en cyberdéfense, la création de Synvea et mes centres d’intérêt.",
      projects: "Les services que j’héberge, les intégrations que je teste et l’activité que je développe avec Synvea.",
      articles: "Tutoriels, retours d’expérience et réflexions sur la technologie, l’entrepreneuriat et mes autres centres d’intérêt.",
      contact: "Échangeons sur une opportunité technique, un partenariat ou un projet d’entreprise.",
      cv: "Formation, expériences professionnelles et compétences de Noah David.",
    },
    featured: "Mes projets",
    latest: "Derniers articles",
    index: "Dans le carnet",
    career: "Mon parcours",
    seeProjects: "Voir mes projets",
    allProjects: "Tous les projets",
    allArticles: "Tous les articles",
    updated: "Mis à jour le",
    stages: {
      "in-use": "En usage",
      "experimenting": "Expérimentations en cours",
      "in-development": "En développement",
      "completed": "Terminé",
    },
    emptyArticles: "Aucun article pour le moment.",
    otherArticles: "Parcourir les articles en anglais",
    draftArticles: "Brouillons en prévisualisation locale",
    draft: "Brouillon · aperçu local",
    readingTime: "min de lecture",
    categories: "Catégories",
    tags: "Tags",
    rss: "Flux RSS",
    taxonomy: { category: "Catégorie", tag: "Tag" },
    backProjects: "Retour aux projets",
    backArticles: "Retour aux articles",
    pending: "Contenus en préparation.",
    social: "Liens de Noah David",
    contactTitle: "Échangeons.",
    opportunities: "Opportunités et partenariats",
    opportunitiesDetail: "Je suis ouvert aux opportunités en ingénierie, intégration et automatisation, ainsi qu’aux projets et partenariats entrepreneuriaux.",
    linkedInLabel: "M’écrire sur LinkedIn",
    business: "Un projet pour votre entreprise",
    businessDetail: "Pour une demande d’intégration, de digitalisation ou d’automatisation, retrouvez mes services et le contact professionnel sur Synvea.",
    synveaLabel: "Découvrir Synvea",
    cvLabels: { pdf: "Télécharger le CV en PDF", experience: "Expériences", education: "Formation", skills: "Compétences" },
    imageAlt: "Noah David, carnet de terrain en infrastructure et automatisation.",
  },
  en: {
    language: "English",
    navigation: "Main navigation",
    skip: "Skip to content",
    intro: "Cybersecurity, infrastructure, AI and automation",
    overview: "I’m Noah David. I like figuring out how systems work, securing them and connecting them. After three years in cyber defence at ArianeGroup, I’m building Synvea, running my own infrastructure and experimenting with AI agents.",
    sections: { home: "Home", about: "About", projects: "Projects", articles: "Articles", contact: "Contact", cv: "CV" },
    descriptions: {
      home: "Noah David. Cybersecurity, personal infrastructure, AI agents and automation. Founder of Synvea.",
      about: "My background in cyber defence, why I started Synvea and what I’m interested in.",
      projects: "The services I host, the integrations I test and the business I’m building through Synvea.",
      articles: "Tutorials, lessons from experience and reflections on technology, entrepreneurship and my other interests.",
      contact: "Get in touch about a technical opportunity, a partnership or a project for your business.",
      cv: "Noah David’s education, professional experience and skills.",
    },
    featured: "My projects",
    latest: "Latest articles",
    index: "In the notebook",
    career: "My background",
    seeProjects: "Explore my projects",
    allProjects: "All projects",
    allArticles: "All articles",
    updated: "Updated",
    stages: {
      "in-use": "In use",
      "experimenting": "Experiments in progress",
      "in-development": "In development",
      "completed": "Completed",
    },
    emptyArticles: "No articles yet.",
    otherArticles: "Browse the French articles",
    draftArticles: "Drafts in local preview",
    draft: "Draft · local preview",
    readingTime: "min read",
    categories: "Categories",
    tags: "Tags",
    rss: "RSS feed",
    taxonomy: { category: "Category", tag: "Tag" },
    backProjects: "Back to projects",
    backArticles: "Back to articles",
    pending: "Content is in preparation.",
    social: "Noah David’s links",
    contactTitle: "Let’s talk.",
    opportunities: "Opportunities and partnerships",
    opportunitiesDetail: "I’m open to technical roles in engineering, integration and automation, as well as entrepreneurial projects and partnerships.",
    linkedInLabel: "Message me on LinkedIn",
    business: "A project for your business",
    businessDetail: "For systems integration, digitisation or automation work, find my services and business contact details on Synvea.",
    synveaLabel: "Visit Synvea",
    cvLabels: { pdf: "Download CV as PDF", experience: "Experience", education: "Education", skills: "Skills" },
    imageAlt: "Noah David, field notes on infrastructure and automation.",
  },
} as const;

export function formatDate(date: string, lang: Language) {
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

export const aliases = {
  "/": "/fr/",
  "/fr/projects/": "/fr/projets/",
  "/en/projets/": "/en/projects/",
  "/fr/projets/labo-agents-ia/": "/fr/projets/ecosysteme-de-travail/",
  "/en/projects/ai-automation-lab/": "/en/projects/personal-workspace/",
} as const;
