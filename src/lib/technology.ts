import type { Diagram } from "./projects";

type Bilingual = { fr: string; en: string };

export const technologyDomains = {
  systems: { fr: "Systèmes", en: "Systems" },
  virtualization: { fr: "Virtualisation et conteneurs", en: "Virtualisation and containers" },
  network: { fr: "Réseau", en: "Networking" },
  security: { fr: "Sécurité et accès", en: "Security and access" },
  storage: { fr: "Stockage", en: "Storage" },
  sync: { fr: "Synchronisation", en: "Sync" },
  automation: { fr: "Automatisation", en: "Automation" },
  ai: { fr: "Agents IA", en: "AI agents" },
  knowledge: { fr: "Gestion des connaissances", en: "Knowledge management" },
  development: { fr: "Développement", en: "Development" },
  interfaces: { fr: "Interfaces et protocoles", en: "Interfaces and protocols" },
} satisfies Record<string, Bilingual>;

export const technologyLogos = {
  nextcloud: { file: "nextcloud.svg", width: 26, height: 26, url: "https://nextcloud.com/", credit: "Nextcloud · selfh.st/icons · CC BY 4.0", license: "https://creativecommons.org/licenses/by/4.0/" },
  syncthing: { file: "syncthing.svg", width: 26, height: 26, url: "https://syncthing.net/", credit: "Syncthing · Jakob Borg & Gilli Sigurdsson · MPL 2.0", license: "https://github.com/syncthing/syncthing/tree/main/assets" },
  git: { file: "git.svg", width: 26, height: 26, url: "https://git-scm.com/", credit: "Git · Jason Long · CC BY 3.0", license: "https://creativecommons.org/licenses/by/3.0/" },
  astro: { file: "astro-icon.svg", width: 21, height: 26, url: "https://astro.build/", credit: "Astro", license: "https://astro.build/press/" },
  n8n: { file: "n8n.svg", width: 28, height: 11, url: "https://n8n.io/", credit: "n8n", license: "https://guidelines.n8n.design/logo" },
} as const;

type Technology = {
  name: string;
  detail: Bilingual;
  logo?: keyof typeof technologyLogos;
};

type Group = { domain: keyof typeof technologyDomains; tools: Technology[] };

export const projectTechnology: Record<Diagram, Group[]> = {
  homelab: [
    { domain: "systems", tools: [
      { name: "Linux et Fedora", detail: {
        fr: "Fedora est mon environnement de travail. Côté serveurs, Linux héberge mes services à la maison comme sur VPS.",
        en: "Fedora is my workstation environment. On the server side, Linux runs my services at home and on VPSs.",
      } },
    ] },
    { domain: "virtualization", tools: [
      { name: "Proxmox VE", detail: {
        fr: "Je répartis les services du homelab entre machines virtuelles et conteneurs système LXC selon leurs besoins en ressources et en isolation.",
        en: "I split homelab services between virtual machines and LXC system containers based on their resource and isolation needs.",
      } },
      { name: "Docker Compose", detail: {
        fr: "Je décris les services applicatifs, leurs volumes et leurs dépendances dans des fichiers Compose. Portainer me donne une vue sur les conteneurs d’un environnement local.",
        en: "Compose files define application services, their volumes and dependencies. Portainer gives me a view of the containers in a local environment.",
      } },
    ] },
    { domain: "network", tools: [
      { name: "AdGuard Home", detail: {
        fr: "Il résout les noms de mes services sur le réseau local, pour que je puisse les retrouver sans retenir leurs adresses.",
        en: "It resolves service names on my local network so I can reach them without remembering their addresses.",
      } },
      { name: "Caddy et Traefik", detail: {
        fr: "Caddy achemine les requêtes vers Nextcloud dans le homelab. Sur VPS, Traefik oriente le trafic vers plusieurs applications auto-hébergées.",
        en: "Caddy routes requests to Nextcloud in the homelab. On the VPS, Traefik directs traffic to several self-hosted applications.",
      } },
    ] },
    { domain: "security", tools: [
      { name: "OPNsense", detail: {
        fr: "Le pare-feu applique les règles réseau du homelab. Le VPN WireGuard me donne un accès privé pour l’administrer à distance.",
        en: "The firewall enforces the homelab’s network rules. The WireGuard VPN gives me private access for remote administration.",
      } },
      { name: "Tailscale", detail: {
        fr: "Je relie certains appareils pour retrouver mes services privés quand je change de réseau.",
        en: "I connect selected devices so I can still reach my private services when I switch networks.",
      } },
      { name: "Segmentation réseau", detail: {
        fr: "Dans le labo, je teste comment isoler des groupes de services et limiter le trafic entre eux.",
        en: "In the lab, I test how to isolate groups of services and limit traffic between them.",
      } },
    ] },
    { domain: "storage", tools: [
      { name: "Nextcloud", logo: "nextcloud", detail: {
        fr: "J’héberge Nextcloud pour centraliser mes fichiers personnels et y accéder depuis mes différents appareils.",
        en: "I host Nextcloud to keep my personal files in one place and access them from my devices.",
      } },
      { name: "PostgreSQL", detail: {
        fr: "La base conserve les données de n8n sur le VPS pour que les workflows restent disponibles lorsque le conteneur applicatif est recréé.",
        en: "The database stores n8n’s data on the VPS so workflows remain available when the application container is recreated.",
      } },
    ] },
    { domain: "sync", tools: [
      { name: "Syncthing", logo: "syncthing", detail: {
        fr: "Je garde une copie locale de dossiers choisis, dont mes notes, en les synchronisant directement entre mes appareils.",
        en: "I keep a local copy of selected folders, including my notes, by syncing them directly between devices.",
      } },
    ] },
  ],
  workspace: [
    { domain: "knowledge", tools: [
      { name: "Obsidian", detail: {
        fr: "Mes notes, décisions et journaux de projet sont reliés dans Obsidian. Le format Markdown me permet de les relire et de transmettre le contexte utile à un agent.",
        en: "Obsidian links my notes, decisions and project logs. Markdown makes them easy to read and lets me share the relevant context with an agent.",
      } },
    ] },
    { domain: "development", tools: [
      { name: "Git", logo: "git", detail: {
        fr: "L’historique des dépôts me permet de vérifier où en est le code et de relire les changements, y compris ceux réalisés avec un agent.",
        en: "Repository history lets me check the state of the code and review changes, including those made with an agent.",
      } },
    ] },
    { domain: "ai", tools: [
      { name: "Codex", detail: {
        fr: "C’est mon agent principal sur le poste. Je lui confie du travail dans les dépôts, avec le contexte du projet et des critères de vérification.",
        en: "It’s my main agent on the workstation. I give it tasks in repositories along with project context and a way to verify the result.",
      } },
      { name: "Hermes Agent", detail: {
        fr: "J’utilise régulièrement Hermes en complément de Codex. Il me permet de reprendre des tâches avec un autre agent tout en retrouvant les mêmes consignes et méthodes de travail.",
        en: "I use Hermes regularly alongside Codex. It lets me pick up tasks with another agent while using the same instructions and working methods.",
      } },
    ] },
    { domain: "automation", tools: [
      { name: "Agent Vault", detail: {
        fr: "Je configure les accès aux outils séparément des consignes de travail et j’accorde à chaque agent les permissions dont il a besoin.",
        en: "I configure tool access separately from task instructions and give each agent the permissions it needs.",
      } },
      { name: "n8n", logo: "n8n", detail: {
        fr: "Mon instance auto-hébergée me permet de relier des services, de tester des workflows à part et de relire leurs exécutions.",
        en: "My self-hosted instance lets me connect services, test workflows separately and review their runs.",
      } },
    ] },
    { domain: "interfaces", tools: [
      { name: "MCP et API REST", detail: {
        fr: "MCP expose des outils aux agents. Les API REST me donnent un accès direct aux fonctions des services quand c’est plus adapté à l’intégration.",
        en: "MCP exposes tools to agents. REST APIs give me direct access to service functions when that better fits the integration.",
      } },
    ] },
  ],
  synvea: [
    { domain: "development", tools: [
      { name: "Astro", logo: "astro", detail: {
        fr: "Astro génère le site public de Synvea et ce portfolio. Je peux faire évoluer le contenu dans le dépôt et prévisualiser chaque changement localement.",
        en: "Astro generates Synvea’s public site and this portfolio. I can update content in the repository and preview each change locally.",
      } },
    ] },
    { domain: "automation", tools: [
      { name: "n8n", logo: "n8n", detail: {
        fr: "Je m’en sers pour prototyper des workflows qui relient des services par leurs API. Je peux vérifier le déroulement et la circulation des données avant de retenir une intégration.",
        en: "I use it to prototype workflows that connect services through their APIs. I can check how the workflow runs and how data moves before choosing an integration.",
      } },
    ] },
  ],
};
