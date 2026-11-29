/**
 * Deployment platforms and how far each is supported.
 *
 *   tested      the reference deployment, run end to end on published images
 *   documented  Sonara-NAS has ready-made files and step-by-step instructions
 *   planned     intended, not written yet
 *   not-yet     no instructions; the Compose file may still work
 */

import { site } from "./site";

export type PlatformSupport = "tested" | "documented" | "planned" | "not-yet";

export interface Platform {
  id: string;
  name: string;
  support: PlatformSupport;
  method: string;
  note?: string;
  docs?: string;
  maintainedBy?: "official" | "community";
}

const installGuide = site.docs.file("INSTALLATION.md");
const nas = (folder: string) => `${site.github.repoUrl("Sonara-NAS")}/tree/main/${folder}`;

export const platforms: Platform[] = [
  {
    id: "docker-compose",
    name: "Docker Compose on Linux",
    support: "tested",
    method: "docker compose up -d with the provided compose file",
    docs: installGuide,
    maintainedBy: "official",
  },
  { id: "unraid", name: "Unraid", support: "documented", method: "Docker Compose Manager plugin", docs: nas("unraid"), maintainedBy: "official" },
  { id: "synology", name: "Synology DSM 7.2+", support: "documented", method: "Container Manager project", docs: nas("synology"), maintainedBy: "official" },
  { id: "truenas", name: "TrueNAS SCALE 24.10+", support: "documented", method: "Apps, Install via YAML", docs: nas("truenas"), maintainedBy: "official" },
  { id: "portainer", name: "Portainer", support: "documented", method: "Stack from the Sonara-NAS repository", docs: nas("portainer"), maintainedBy: "official" },
  {
    id: "raspberry-pi",
    name: "Raspberry Pi and ARM boards",
    support: "documented",
    method: "Docker Compose, tuned for small CPUs",
    docs: nas("raspberry-pi"),
    maintainedBy: "official",
  },
  { id: "qnap", name: "QNAP", support: "not-yet", method: "Container Station (not documented yet)" },
  { id: "omv", name: "OpenMediaVault", support: "not-yet", method: "Compose plugin (not documented yet)" },
];

export function supportLabel(s: PlatformSupport): string {
  switch (s) {
    case "tested":
      return "Tested";
    case "documented":
      return "Ready-made files";
    case "planned":
      return "Planned";
    case "not-yet":
      return "Not documented yet";
  }
}
