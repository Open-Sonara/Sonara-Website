/**
 * External services Sonara talks to, and what it does with each. Sonara is
 * not affiliated with any of these services; each integration is subject to
 * that service's own terms. Checked against the core repository's README.md
 * and docs/PROGRESS.md on the date in config/release-status.ts.
 */

import type { FeatureProgress, FeatureStatus } from "./features";

export interface Integration {
  id: string;
  name: string;
  role: string;
  status: FeatureStatus;
  progress?: FeatureProgress;
  note?: string;
}

const v1 = { status: "available" } as const;
const afterV1 = { status: "planned", note: "Listed under “After 1.0” in the roadmap." } as const;

export const integrations: Integration[] = [
  {
    id: "spotify",
    name: "Spotify",
    role: "Playlist and Liked Songs import from data exports or your account, and monitored playlists.",
    ...v1,
    note: "Metadata only. Sonara never downloads or decrypts audio from Spotify.",
  },
  {
    id: "tidal",
    name: "TIDAL",
    role: "Catalog and playlist import through TIDAL's developer platform, including your own playlists. Metadata only.",
    ...v1,
  },
  { id: "deezer", name: "Deezer", role: "Playlist import, and suggestions for Discover.", ...v1 },
  { id: "apple-music", name: "Apple Music", role: "Playlist import.", ...v1 },
  {
    id: "youtube",
    name: "YouTube",
    role: "Playlist and channel import with ongoing sync, and music videos. Downloads only from sources an administrator authorizes.",
    ...v1,
  },
  {
    id: "soundcloud",
    name: "SoundCloud",
    role: "Search, playlist import and downloads where allowed, with your own app credentials; embedded players without them.",
    ...v1,
  },
  { id: "jamendo", name: "Jamendo", role: "Creative Commons music: import, subscriptions, and downloads where artists allow them.", ...v1 },
  { id: "internet-archive", name: "Internet Archive", role: "Import and subscriptions, with downloads only for openly licensed recordings.", ...v1 },
  { id: "feeds", name: "RSS, Atom and podcast feeds", role: "Import and subscribe; episodes download under the same authorization rules.", ...v1 },
  { id: "files", name: "CSV, JSON, M3U and text", role: "Import playlists exported from other services and players.", ...v1 },
  { id: "musicbrainz", name: "MusicBrainz", role: "Identifiers and authoritative metadata for enrichment.", ...v1 },
  { id: "coverartarchive", name: "Cover Art Archive", role: "Album artwork.", ...v1 },
  { id: "lastfm", name: "Last.fm", role: "Optional tags for genre gaps and mood suggestions, and suggestions for Discover, with your own API key.", ...v1 },
  { id: "lrclib", name: "LRCLIB", role: "Synced lyrics, downloaded and stored for offline use.", ...v1 },
  { id: "acoustid", name: "AcoustID", role: "Recognizing recordings from their fingerprints.", ...v1 },
  {
    id: "paid-recognition",
    name: "AudD and ACRCloud",
    role: "Optional paid recognition for what the free services miss, within a daily limit you set.",
    ...v1,
  },
  {
    id: "shazam",
    name: "Shazam",
    role: "Optional recognition through the official Shazam module.",
    ...v1,
    note: "Built on the unofficial ShazamIO client, clearly labeled and never required.",
  },
  { id: "video-hosts", name: "Vimeo and Dailymotion", role: "Music videos, played in their own embedded players.", ...v1 },
  { id: "discord", name: "Discord", role: "Notifications through webhooks.", ...v1 },
  { id: "oidc", name: "OpenID Connect", role: "Single sign-on with your own identity provider.", ...v1 },
  { id: "scrobbling", name: "ListenBrainz and Last.fm scrobbling", role: "Send your plays, if you choose to.", ...afterV1 },
  { id: "discord-presence", name: "Discord Rich Presence", role: "Show what you are listening to on Discord.", ...afterV1 },
  { id: "home-assistant", name: "Home Assistant", role: "Control and follow playback from your smart home.", ...afterV1 },
];
