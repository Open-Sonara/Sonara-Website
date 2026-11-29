# Changelog

Notable changes to the Open Sonara website. This is the website's own history; Sonara's application changelog lives in the [core repository](https://github.com/Open-Sonara/Sonara/blob/main/CHANGELOG.md).

## Unreleased

### Added

- Website Phase 1: brand system, homepage, features directory, about page, navigation with a mobile drawer, GitHub integration with a cached fallback, SEO metadata, sitemap, robots and Open Graph image.
- Central configuration for site identity, navigation and page flags, release status, features, platforms, integrations, ecosystem and community links.
- Standalone and static-export builds, a non-root Docker image, Docker Compose example, CI (typecheck, lint, unit, end-to-end, accessibility, broken links, Docker) and an image publishing workflow.
- Links to the public demo at demo.opensonara.com: a Demo item in the navigation, a "Try the demo" button in the hero and the closing section, and footer and install-section links.
- A release timeline on the homepage (1.0.0, 1.0.1, 1.0.2) with the 26 roadmap phases that shipped in 1.0.0 and the roadmap's "After 1.0" items, and the current version under the hero, read from GitHub with the config as a fallback.
- Install steps for the published Docker images, now that Sonara 1.0 is out.

### Changed

- Feature, brand and integration statuses follow Sonara 1.0: what shipped is "Available" with the release it came in, and the roadmap's "After 1.0" items are "Planned". New entries for offline listening, sharing, two-step sign-in and single sign-on, demo mode, TIDAL, Deezer, SoundCloud, Jamendo, the Internet Archive, feeds and more.
- Documentation links point at the guides in Sonara-Docs, which moved out of the core repository. The platform list links each NAS platform to its folder in Sonara-NAS.
- The Inbox demonstration and the extensions row describe the shipped features instead of planned ones; the extensions row names the official modules and themes.
- Builds use Next.js's default compiler (Turbopack) again; the WebAssembly fallback for glibc 2.28 hosts is gone.

### Fixed

- Long commands in copy boxes can be scrolled with the keyboard, and the copy button no longer covers them.
