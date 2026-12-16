export const diagrams = ["homelab", "workspace", "synvea"] as const;
export type Diagram = (typeof diagrams)[number];

export const articleFormats = ["article", "tutorial", "documentation", "architecture", "experiment", "decision", "retrospective", "changelog"] as const;

export const projectCopy = {
  fr: {
    technologies: "Technologies et outils",
    relatedArticles: "Pour aller plus loin",
    relatedProjects: "Projets associés",
    formats: {
      article: "Article", tutorial: "Tutoriel", documentation: "Documentation", architecture: "Architecture",
      experiment: "Expérimentation", decision: "Choix technique", retrospective: "Retour d’expérience", changelog: "Journal d’évolution",
    },
  },
  en: {
    technologies: "Technology and tools",
    relatedArticles: "Related reading",
    relatedProjects: "Related projects",
    formats: {
      article: "Article", tutorial: "Tutorial", documentation: "Documentation", architecture: "Architecture",
      experiment: "Experiment", decision: "Technical decision", retrospective: "Lessons learned", changelog: "Project updates",
    },
  },
} as const;
