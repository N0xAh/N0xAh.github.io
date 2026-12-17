export const projectThemes = {
  homelab: { color: "mint", motif: "systems", tools: ["Proxmox VE", "Docker Compose", "Nextcloud"] },
  "ai-automation-lab": { color: "blue", motif: "workflow", tools: ["Obsidian", "Codex", "n8n", "MCP"] },
  "building-synvea": { color: "clay", motif: "integration", tools: ["Astro"] },
} as const;

export function projectTheme(key: string) {
  return projectThemes[key as keyof typeof projectThemes];
}
