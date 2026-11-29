/**
 * Navigation and page availability. A route whose page is not built yet is
 * marked `live: false` and is never shown as a working link. When a page
 * ships, flip its flag and point the nav item at it.
 */

import { releaseStatus } from "./release-status";
import { site } from "./site";
import { socials } from "./socials";

export const pages = {
  features: true,
  about: true,
  screenshots: false,
  getStarted: false,
  nas: false,
  ecosystem: false,
  extensions: false,
  docs: false,
  demo: false,
  pulse: false,
  roadmap: false,
  releases: false,
  changelog: false,
  blog: false,
  community: false,
  faq: false,
  privacy: false,
  terms: false,
  licenses: false,
  security: false,
  trademarks: false,
} as const satisfies Record<string, boolean>;

export type PageKey = keyof typeof pages;

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  /** Short line shown in the mobile drawer. */
  hint?: string;
}

/** The public demo server. Opens the real app; visitors get a temporary guest account. */
export const demoLink: NavLink = {
  label: "Demo",
  href: site.demo.url,
  external: true,
  hint: "Try Sonara with a temporary guest account",
};

/** Name of the site an external link opens, for screen readers. */
export function externalSiteName(href: string): string {
  const host = new URL(href).hostname;
  return host === "github.com" ? "GitHub" : host;
}

/** Primary navigation, in the spec's order, without pages that do not exist yet. */
export const primaryNav: NavLink[] = [
  { label: "Features", href: "/features", hint: "Everything Sonara does, with status" },
  { label: "Discover", href: "/#discover", hint: "Recommendations beyond your library" },
  demoLink,
  ...(pages.screenshots ? [{ label: "Screenshots", href: "/screenshots" }] : []),
  ...(pages.extensions ? [{ label: "Extensions", href: "/extensions" }] : []),
  pages.docs
    ? { label: "Documentation", href: "/docs" }
    : {
        label: "Documentation",
        href: site.docs.url,
        external: true,
        hint: "Installation, configuration and guides on GitHub",
      },
  pages.community
    ? { label: "Community", href: "/community" }
    : { label: "Community", href: socials.discussions, external: true, hint: "GitHub Discussions" },
];

export const githubLink: NavLink = { label: "GitHub", href: site.github.coreRepoUrl, external: true };

/** The primary action. Points at the homepage install section until /get-started exists. */
export const getStartedLink: NavLink = pages.getStarted
  ? { label: "Get started", href: "/get-started" }
  : { label: "Get started", href: "/#get-started" };

export interface FooterGroup {
  title: string;
  links: NavLink[];
}

export const footerGroups: FooterGroup[] = [
  {
    title: "Sonara",
    links: [
      { label: "Features", href: "/features" },
      { label: "About", href: "/about" },
      { label: "Live demo", href: site.demo.url, external: true },
      { label: "Releases", href: releaseStatus.sources.releases, external: true },
      { label: "Changelog", href: releaseStatus.sources.changelog, external: true },
      { label: "Roadmap", href: releaseStatus.sources.roadmap, external: true },
    ],
  },
  {
    title: "Documentation",
    links: [
      { label: "Installation", href: releaseStatus.sources.installation, external: true },
      { label: "Configuration", href: site.docs.file("CONFIGURATION.md"), external: true },
      { label: "Backups", href: site.docs.file("BACKUPS.md"), external: true },
      { label: "Troubleshooting", href: site.docs.file("TROUBLESHOOTING.md"), external: true },
      { label: "Modules and themes", href: site.docs.file("MODULES.md"), external: true },
      { label: "REST API", href: site.github.coreFile("docs/API.md"), external: true },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Discussions", href: socials.discussions, external: true },
      { label: "Issues", href: socials.issues, external: true },
      { label: "Contributing", href: socials.contributing, external: true },
      { label: "Security policy", href: socials.security, external: true },
    ],
  },
  {
    title: "Open Sonara",
    links: [
      { label: "GitHub organization", href: site.github.orgUrl, external: true },
      { label: "Registry", href: site.github.repoUrl("Sonara-Registry"), external: true },
      { label: "NAS templates", href: releaseStatus.sources.nas, external: true },
      { label: "Website source", href: site.github.websiteRepoUrl, external: true },
      { label: "License (AGPL-3.0)", href: site.github.coreFile("LICENSE"), external: true },
    ],
  },
];
