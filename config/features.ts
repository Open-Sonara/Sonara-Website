/**
 * Every feature the website mentions, with its real status. Pages render
 * from this file, so updating a status here updates the homepage, the
 * features directory and every badge at once.
 *
 * Status vocabulary (from the website specification):
 *   available       shipped in a published release (`since` names it)
 *   preview         in a published pre-release, may change
 *   in-development  being built; `progress` says how far
 *   planned         intended, not started
 *   experimental    shipped behind a flag, may be removed
 *
 * `progress` qualifies in-development work:
 *   built    implemented and tested on the main branch, not yet released
 *   partial  part of it is built (for example the server side only)
 *
 * Statuses checked against the core repository's README.md, ROADMAP.md and
 * docs/PROGRESS.md on the date in config/release-status.ts. Planned items
 * come from the roadmap's "After 1.0" list.
 */

export type FeatureStatus = "available" | "preview" | "in-development" | "planned" | "experimental";
export type FeatureProgress = "built" | "partial";

export type BrandId =
  | "pulse"
  | "inbox"
  | "echo"
  | "discover"
  | "rewind"
  | "connect"
  | "vision"
  | "split"
  | "radio"
  | "mix"
  | "extensions";

export interface Feature {
  id: string;
  name: string;
  summary: string;
  status: FeatureStatus;
  progress?: FeatureProgress;
  /** The release that first included it, for available features. */
  since?: string;
  brand?: BrandId;
  note?: string;
}

export interface FeatureCategory {
  id: string;
  name: string;
  description: string;
  features: Feature[];
}

export interface FeatureBrand {
  id: BrandId;
  name: string;
  summary: string;
  status: FeatureStatus;
  progress?: FeatureProgress;
  since?: string;
}

const v1 = { status: "available", since: "1.0.0" } as const;
const afterV1 = { status: "planned", note: "Listed under “After 1.0” in the roadmap. No date yet." } as const;

/** Product feature names. Names for parts of one application, not separate installs. */
export const brands: FeatureBrand[] = [
  { id: "inbox", name: "Sonara Inbox", summary: "A watched incoming folder that recognizes, tags and files new music.", ...v1 },
  { id: "echo", name: "Sonara Echo", summary: "Audio fingerprinting, song recognition and duplicate detection.", ...v1 },
  { id: "discover", name: "Sonara Discover", summary: "Music beyond your library, with a reason and a source for every suggestion.", ...v1 },
  { id: "mix", name: "Sonara Mix", summary: "Automatically generated music collections.", ...v1 },
  { id: "radio", name: "Sonara Radio", summary: "Continuous personalized music recommendations.", ...v1 },
  { id: "rewind", name: "Sonara Rewind", summary: "Listening summaries, personalized statistics and interactive music quizzes.", ...v1 },
  { id: "connect", name: "Sonara Connect", summary: "Playback synchronization and remote device control.", ...v1 },
  { id: "pulse", name: "Sonara Pulse", summary: "Public Now Playing API, live events and embeddable listening widgets.", ...v1 },
  { id: "vision", name: "Sonara Vision", summary: "Music videos linked to the recordings they belong to.", ...v1 },
  { id: "split", name: "Sonara Split", summary: "Long-form recording and compilation processing.", ...v1 },
  { id: "extensions", name: "Sonara Extensions", summary: "Modules, themes and templates from one signed registry.", ...v1 },
];

export const featureCategories: FeatureCategory[] = [
  {
    id: "experience",
    name: "Music experience",
    description: "Listening to your own collection in a modern streaming interface.",
    features: [
      {
        id: "streaming",
        name: "Streaming",
        summary: "Stream your original files, or on-demand Opus, AAC or MP3 transcodes for slower connections, with seeking.",
        ...v1,
      },
      {
        id: "player",
        name: "Persistent music player",
        summary: "A player that keeps going while you browse, with a full-screen view, a queue you can reorder and Media Session controls.",
        ...v1,
      },
      {
        id: "offline",
        name: "Installable app and offline listening",
        summary: "Install Sonara on phones and desktops as a web app, and download music to listen offline.",
        ...v1,
      },
      {
        id: "playlists",
        name: "Custom playlists",
        summary: "Playlists in folders, with custom covers, merging, drag-and-drop ordering, in-playlist search and M3U8, JSON or CSV export.",
        ...v1,
      },
      {
        id: "smart-playlists",
        name: "Smart playlists",
        summary: "Playlists built from rules in a visual editor, with nested all/any groups, that refresh as your library and listening change.",
        ...v1,
      },
      { id: "favorites", name: "Favorites", summary: "Liked Songs, plus favorite albums, artists and playlists.", ...v1 },
      { id: "queue", name: "Queue management", summary: "A server-side queue that is remembered between sessions and devices.", ...v1 },
      {
        id: "lyrics",
        name: "Lyrics",
        summary: "Synchronized lyrics from tags, .lrc files and LRCLIB, stored for offline use, with click-to-seek and timing offsets.",
        ...v1,
      },
      {
        id: "music-videos",
        name: "Music videos",
        summary:
          "Official, lyric and live videos linked to recordings, from YouTube, Vimeo, Dailymotion or your own files, with a switch between audio and video that keeps your place.",
        ...v1,
        brand: "vision",
        note: "Local videos get captions and hardware-accelerated transcoding (NVENC, Quick Sync, VA-API, VideoToolbox) with a software fallback.",
      },
      {
        id: "playback-customization",
        name: "Playback customization",
        summary: "Gapless playback, crossfade, loudness normalization, an equalizer, playback speed and a sleep timer.",
        ...v1,
      },
      {
        id: "device-sync",
        name: "Device synchronization",
        summary: "Move playback between your devices and control one from another.",
        ...v1,
        brand: "connect",
      },
      { id: "casting", name: "Chromecast and AirPlay", summary: "Play to Chromecast and AirPlay speakers and TVs.", ...afterV1 },
    ],
  },
  {
    id: "organization",
    name: "Music organization",
    description: "A library that scans, identifies, enriches and tidies itself.",
    features: [
      {
        id: "playlist-migration",
        name: "Playlist migration",
        summary:
          "Import playlists from Spotify, TIDAL, Deezer, Apple Music, YouTube, SoundCloud, Jamendo, CSV, JSON, M3U and plain text, matched to your library by a version-aware engine you can review.",
        ...v1,
        note: "Spotify imports are metadata only: Sonara never downloads or decrypts audio from DRM-protected services.",
      },
      {
        id: "playlist-sync",
        name: "Playlist sync",
        summary:
          "Subscribe to playlists, channels and feeds and keep them in sync on a schedule, with automatic or approved acquisition from sources you authorize.",
        ...v1,
      },
      {
        id: "inbox",
        name: "Sonara Inbox",
        summary:
          "Drop files in an incoming folder and have them recognized, de-duplicated, tagged and filed by your routing rules, with a quarantine and an operation journal you can roll back.",
        ...v1,
        brand: "inbox",
      },
      {
        id: "watched-folders",
        name: "Watched folders",
        summary: "Full, incremental and scheduled scans of multiple library folders; unchanged files are skipped.",
        ...v1,
      },
      {
        id: "file-organization",
        name: "Automatic file organization",
        summary: "New music is filed into your libraries with conditional folder templates, by copying, moving, hardlinking or reflinking.",
        ...v1,
        note: "Existing collections can be mounted read-only and are never moved.",
      },
      {
        id: "enrichment",
        name: "Metadata enrichment",
        summary: "MusicBrainz, Cover Art Archive and optional Last.fm data, with field locks, history and undo.",
        ...v1,
      },
      {
        id: "genre-classification",
        name: "Genre classification",
        summary: "Genres, moods, eras and languages with confidence scores, optional local audio analysis, and a review queue for uncertain ones.",
        ...v1,
      },
      {
        id: "fingerprinting",
        name: "Audio fingerprinting",
        summary: "Chromaprint fingerprints for every track, kept in a permanent local store.",
        ...v1,
        brand: "echo",
      },
      {
        id: "recognition",
        name: "Song recognition",
        summary: "Identify untagged or misnamed files with AcoustID and MusicBrainz, or a song playing nearby with your microphone.",
        ...v1,
        brand: "echo",
        note: "AudD, ACRCloud and the official Shazam module (built on an unofficial API) are optional and never required.",
      },
      {
        id: "duplicates",
        name: "Duplicate detection",
        summary:
          "Duplicates sorted into tiers (exact file, identical recording, probable, related) and handled the way you choose. Different versions are never merged.",
        ...v1,
        brand: "echo",
      },
      {
        id: "compilation-splitting",
        name: "Compilation splitting",
        summary:
          "Turn album-length files, DJ mixes and concerts into tracks from chapters, CUE sheets or pasted timestamps, as split files or virtual tracks.",
        ...v1,
        brand: "split",
      },
      {
        id: "recording-relationships",
        name: "Recording relationships",
        summary:
          "Covers, remixes, live takes and more than 30 other version types, linked to the song they share and detected from titles, tags and MusicBrainz.",
        ...v1,
        note: "Your version preferences apply to search, imports, mixes, radio and smart playlists.",
      },
    ],
  },
  {
    id: "discovery",
    name: "Discovery",
    description: "Finding what to play next, computed on your own server.",
    features: [
      {
        id: "external-recommendations",
        name: "External music recommendations",
        summary: "Suggestions from beyond your library, from Deezer, Last.fm and modules, each with its reason and source.",
        ...v1,
        brand: "discover",
      },
      {
        id: "mixes",
        name: "Personalized mixes",
        summary: "Daily mixes, On Repeat, Repeat Rewind, mood and time-of-day mixes from your listening.",
        ...v1,
        brand: "mix",
      },
      { id: "artist-radio", name: "Artist radio", summary: "An endless station seeded by an artist.", ...v1, brand: "radio" },
      { id: "track-radio", name: "Track radio", summary: "An endless station seeded by a single track.", ...v1, brand: "radio" },
      {
        id: "missing-originals",
        name: "Missing original recordings",
        summary: "Notice when you have a cover or an edit but not the original, with a setting for each version type.",
        ...v1,
      },
      {
        id: "cover-remix-discovery",
        name: "Cover and remix discovery",
        summary: "Find other versions of songs you love, in your library and on connected services.",
        ...v1,
      },
      {
        id: "wishlist",
        name: "Discovery wishlist",
        summary: "Save discoveries for later. Items resolve themselves when the music arrives in your library.",
        ...v1,
      },
      {
        id: "providers",
        name: "Connected music services",
        summary:
          "Spotify, TIDAL, Deezer, YouTube, SoundCloud, Jamendo, the Internet Archive, MusicBrainz and Last.fm, with status and quotas on one page.",
        ...v1,
      },
    ],
  },
  {
    id: "personalization",
    name: "Personalization",
    description: "Making the app and your listening history your own.",
    features: [
      {
        id: "sidebar",
        name: "Customizable sidebar",
        summary: "A resizable Your Library sidebar with pins, folders, filters and your own order, or a simple sidebar instead.",
        ...v1,
      },
      {
        id: "themes",
        name: "Themes",
        summary:
          "Themes set colors, fonts and backgrounds, and choose a style for every part of the interface. Every theme is checked for contrast.",
        ...v1,
      },
      {
        id: "layouts",
        name: "Workspace layouts",
        summary: "A resizable side panel for Now Playing, the queue, lyrics and video, with layout presets and layouts you save.",
        ...v1,
      },
      { id: "history", name: "Listening history", summary: "Recently played and a full history, with play-counting rules.", ...v1 },
      {
        id: "statistics",
        name: "Listening statistics",
        summary: "Listening time, top lists, streaks and your most active hours and days, private to each person.",
        ...v1,
      },
      {
        id: "rewind",
        name: "Sonara Rewind",
        summary: "Look back at a week, a year or your whole history, with story cards and share cards that reveal nothing about your server.",
        ...v1,
        brand: "rewind",
      },
      {
        id: "quizzes",
        name: "Interactive quizzes",
        summary: "Music quizzes built from your own listening, with verified answers and optional leaderboards.",
        ...v1,
        brand: "rewind",
      },
      {
        id: "sharing",
        name: "Sharing and collaboration",
        summary: "Share playlists with the people on your server and edit them together, with an activity history.",
        ...v1,
      },
    ],
  },
  {
    id: "developers",
    name: "Developer functionality",
    description: "Building on top of Sonara.",
    features: [
      {
        id: "rest-api",
        name: "REST API",
        summary: "A versioned REST API with an OpenAPI reference served by your own server at /api/docs.",
        ...v1,
      },
      {
        id: "websocket-api",
        name: "Live events",
        summary: "A versioned event WebSocket and server-sent events, with missed-event recovery.",
        ...v1,
        brand: "pulse",
      },
      {
        id: "now-playing",
        name: "Now Playing widgets",
        summary: "Embeddable widgets fed by your own server, as an iframe, script, SVG, PNG, OBS source or Markdown, with scoped API keys.",
        ...v1,
        brand: "pulse",
      },
      {
        id: "webhooks",
        name: "Webhooks",
        summary: "Signed, retried notifications to Discord or any other service when things happen on your server.",
        ...v1,
      },
      {
        id: "modules",
        name: "Module system",
        summary: "Modules add music services, recognition, pages, panels and sandboxed components, after an administrator reviews their permissions.",
        ...v1,
        brand: "extensions",
      },
      { id: "sdk", name: "SDKs", summary: "Python and TypeScript SDKs with a mock server and example modules.", ...v1 },
      {
        id: "community-extensions",
        name: "Community extensions",
        summary: "One signed registry of official and community modules, themes and templates. Nothing installs automatically.",
        ...v1,
        brand: "extensions",
      },
      { id: "subsonic", name: "OpenSubsonic API", summary: "Use Subsonic-compatible apps with your Sonara server.", ...afterV1 },
    ],
  },
  {
    id: "administration",
    name: "Administration",
    description: "Running Sonara for yourself or a household.",
    features: [
      {
        id: "docker",
        name: "Docker deployment",
        summary: "One docker compose up, one exposed port, amd64 and arm64 images.",
        ...v1,
        note: "Ready-made files for Unraid, Synology, TrueNAS, Portainer and Raspberry Pi are in Sonara-NAS.",
      },
      {
        id: "multi-user",
        name: "Multi-user accounts",
        summary: "Separate accounts with roles, invitations and optional public registration.",
        ...v1,
      },
      {
        id: "sign-in",
        name: "Two-step sign-in and single sign-on",
        summary: "Optional TOTP two-step sign-in with recovery codes, and OpenID Connect single sign-on.",
        ...v1,
      },
      {
        id: "permissions",
        name: "Permissions",
        summary: "Roles and permissions checked on every admin action, content restrictions per person, and an audit log.",
        ...v1,
      },
      {
        id: "library-management",
        name: "Library management",
        summary: "Multiple library folders, read-only collections and a managed library for new music.",
        ...v1,
      },
      {
        id: "storage",
        name: "Storage management",
        summary: "Disk-space guards for downloads, a size-limited transcoding cache and low-disk notifications.",
        ...v1,
      },
      { id: "jobs", name: "Background jobs", summary: "A durable scheduler and workers that survive restarts.", ...v1 },
      {
        id: "backups",
        name: "Backups",
        summary: "Scheduled and manual backups with tested restores, and a maintenance mode.",
        ...v1,
      },
      {
        id: "integrations",
        name: "Integration management",
        summary: "Enable, configure and check external services from one settings page.",
        ...v1,
      },
      {
        id: "demo-mode",
        name: "Demo mode",
        summary:
          "Run a public demo with temporary guest accounts that can't bring content in, take files out or change what other people see.",
        ...v1,
        note: "The demo at demo.opensonara.com runs in this mode.",
      },
    ],
  },
];

export const allFeatures = (): Feature[] => featureCategories.flatMap((c) => c.features);

export const getFeature = (id: string): Feature => {
  const f = allFeatures().find((x) => x.id === id);
  if (!f) throw new Error(`Unknown feature id "${id}" in config/features.ts`);
  return f;
};

export const getBrand = (id: BrandId): FeatureBrand => {
  const b = brands.find((x) => x.id === id);
  if (!b) throw new Error(`Unknown brand id "${id}" in config/features.ts`);
  return b;
};

/** Human label for a status, used by every badge on the site. */
export function statusLabel(status: FeatureStatus, progress?: FeatureProgress): string {
  switch (status) {
    case "available":
      return "Available";
    case "preview":
      return "Preview";
    case "experimental":
      return "Experimental";
    case "planned":
      return "Planned";
    case "in-development":
      return progress === "built" ? "Built, unreleased" : "In development";
  }
}
