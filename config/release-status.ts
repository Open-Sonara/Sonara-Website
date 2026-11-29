/**
 * Where Sonara stands today, checked against the core repository's
 * CHANGELOG.md, ROADMAP.md and docs/PROGRESS.md on the `asOf` date.
 *
 * When a release ships: add it to the top of `releases`, move what it
 * delivers to "available" in config/features.ts, and update `asOf`. The
 * install section shows only while `containerImagesPublished` and
 * `installVerified` are both true. The homepage also reads the latest
 * release from the GitHub API, so a newer tag shows up before this file
 * is updated.
 */

import { site } from "./site";

export type ReleaseStage = "pre-release" | "beta" | "stable";

export interface Release {
  version: string;
  /** Release date as written in the changelog (ISO date). */
  date: string;
  summary: string;
}

export const releaseStatus = {
  stage: "stable" as ReleaseStage,
  /** Date the status below was last checked against the core repository. */
  asOf: "2026-11-29",

  /** ghcr.io/open-sonara/sonara-server, -web and -gateway are public, for amd64 and arm64. */
  containerImagesPublished: true,
  /** The Compose quick start runs end to end on the published images. */
  installVerified: true,

  sources: {
    roadmap: site.github.coreFile("ROADMAP.md"),
    progress: site.github.coreFile("docs/PROGRESS.md"),
    changelog: site.github.coreFile("CHANGELOG.md"),
    releases: site.github.releases,
    installation: site.docs.file("INSTALLATION.md"),
    demoGuide: site.docs.file("DEMO.md"),
    nas: site.github.repoUrl("Sonara-NAS"),
  },

  /** Newest first, from CHANGELOG.md. */
  releases: [
    {
      version: "1.0.2",
      date: "2026-11-28",
      summary:
        "Fixes: workers open their own database connections, service errors reach the browser behind proxies such as Cloudflare, and library folders Sonara can't write to point at PUID/PGID.",
    },
    {
      version: "1.0.1",
      date: "2026-11-28",
      summary: "Fixes the Compose deployment when SONARA_SECRET_KEY is left blank, which is the default.",
    },
    {
      version: "1.0.0",
      date: "2026-11-28",
      summary: "The first release: all 26 roadmap phases, from the server foundation to customizing everything, and a public demo mode.",
    },
  ] satisfies Release[],

  /** The phases delivered in 1.0.0, from ROADMAP.md. */
  phases: [
    "Project foundation",
    "Core music library",
    "Playlists",
    "Import and acquisition",
    "Automatic synchronization",
    "Automatic categorization",
    "Advanced discovery",
    "Advanced playback",
    "Multi-user and statistics",
    "Release preparation",
    "Audio recognition and duplicate tiers",
    "Sonara Inbox",
    "Sonara Rewind",
    "Now Playing API, events and widgets",
    "Multi-provider integrations",
    "Music videos",
    "Workspace and sidebar",
    "Recording relationships and versions",
    "Modules and event webhooks",
    "Compilation importer and virtual tracks",
    "External discovery and wishlist",
    "SDKs and module registry",
    "Paid recognition, Jamendo, Internet Archive, feeds and captions",
    "Shazam module, TIDAL and SoundCloud",
    "One registry for modules, themes and templates",
    "Customize everything",
  ],

  /** "After 1.0" in ROADMAP.md: intended, with no dates. */
  next: [
    "OpenSubsonic API compatibility",
    "ListenBrainz and Last.fm scrobbling",
    "Discord Rich Presence",
    "Home Assistant",
    "Chromecast and AirPlay",
    "Native apps",
  ],
};

export const latestRelease = (): Release | null => releaseStatus.releases[0] ?? null;
export const isReleased = () => releaseStatus.stage !== "pre-release" && releaseStatus.releases.length > 0;
export const canShowInstallCommands = () => releaseStatus.containerImagesPublished && releaseStatus.installVerified;
