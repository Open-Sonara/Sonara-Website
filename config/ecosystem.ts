/**
 * The Open Sonara repositories. Mobile and desktop clients do not exist yet;
 * the GitHub integration checks which repositories do and only shows
 * statistics for those. `repo` is the GitHub name (case-insensitive).
 */

export interface EcosystemRepo {
  name: string;
  repo: string;
  description: string;
}

export const ecosystem: EcosystemRepo[] = [
  { name: "sonara", repo: "Sonara", description: "Core music streaming and management platform." },
  { name: "sonara-website", repo: "Sonara-Website", description: "This website." },
  { name: "sonara-docs", repo: "Sonara-Docs", description: "Guides for running and extending Sonara." },
  { name: "sonara-nas", repo: "Sonara-NAS", description: "Ready-made files for Unraid, Synology, TrueNAS, Portainer and Raspberry Pi." },
  { name: "sonara-sdk", repo: "Sonara-SDK", description: "Python and TypeScript SDKs for building modules." },
  { name: "sonara-modules", repo: "Sonara-Modules", description: "Official modules: Shazam recognition, the Spectrum visualizer, Listening Journal." },
  { name: "sonara-registry", repo: "Sonara-Registry", description: "The signed index of modules, themes and templates, official and community." },
  { name: "sonara-themes", repo: "Sonara-Themes", description: "Official themes: Midnight, Paper, Nocturne and Ultraviolet." },
  { name: "sonara-mobile", repo: "Sonara-Mobile", description: "Native mobile apps (planned)." },
  { name: "sonara-desktop", repo: "Sonara-Desktop", description: "Desktop apps (planned)." },
  { name: ".github", repo: ".github", description: "Organization profile and shared configuration." },
];
