import { describe, expect, it } from "vitest";

import { allFeatures, brands, featureCategories, getBrand, statusLabel } from "@/config/features";
import { integrations } from "@/config/integrations";
import { demoLink, footerGroups, getStartedLink, pages, primaryNav } from "@/config/navigation";
import { canShowInstallCommands, isReleased, latestRelease, releaseStatus } from "@/config/release-status";
import { site } from "@/config/site";
import { socials } from "@/config/socials";

const versions = releaseStatus.releases.map((r) => r.version);

describe("features config", () => {
  it("has unique feature ids", () => {
    const ids = allFeatures().map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("references only known brands", () => {
    for (const f of allFeatures()) {
      if (f.brand) expect(() => getBrand(f.brand!)).not.toThrow();
    }
  });

  it("covers every category the spec lists", () => {
    expect(featureCategories.map((c) => c.name)).toEqual([
      "Music experience",
      "Music organization",
      "Discovery",
      "Personalization",
      "Developer functionality",
      "Administration",
    ]);
  });

  it("marks nothing available while no release exists", () => {
    if (!isReleased()) {
      for (const x of [...allFeatures(), ...brands, ...integrations]) expect(x.status).not.toBe("available");
    }
  });

  it("names a real release for every available feature", () => {
    for (const x of [...allFeatures(), ...brands]) {
      if (x.status === "available") expect(versions, `${x.name} since ${x.since}`).toContain(x.since);
      else expect(x.since, x.name).toBeUndefined();
    }
  });

  it("only uses progress on in-development work", () => {
    for (const x of [...allFeatures(), ...brands, ...integrations]) {
      if (x.progress) expect(x.status).toBe("in-development");
    }
  });

  it("labels built-but-unreleased work honestly", () => {
    expect(statusLabel("in-development", "built")).toBe("Built, unreleased");
    expect(statusLabel("in-development", "partial")).toBe("In development");
    expect(statusLabel("planned")).toBe("Planned");
  });
});

describe("release status", () => {
  it("does not offer install commands before images are published and verified", () => {
    if (!releaseStatus.containerImagesPublished || !releaseStatus.installVerified) {
      expect(canShowInstallCommands()).toBe(false);
    }
    if (canShowInstallCommands()) expect(isReleased()).toBe(true);
  });

  it("is consistent about releases", () => {
    if (releaseStatus.releases.length === 0) expect(isReleased()).toBe(false);
    expect(latestRelease()?.version).toBe(versions[0]);
    expect(new Set(versions).size).toBe(versions.length);
  });

  it("lists releases newest first", () => {
    const dates = releaseStatus.releases.map((r) => r.date);
    expect([...dates].sort().reverse()).toEqual(dates);
    for (const v of versions) expect(v).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it("lists each roadmap phase once", () => {
    expect(releaseStatus.phases).toHaveLength(26);
    expect(new Set(releaseStatus.phases).size).toBe(releaseStatus.phases.length);
  });
});

describe("navigation", () => {
  const all = [...primaryNav, getStartedLink, ...footerGroups.flatMap((g) => g.links)];
  const internal = all.filter((l) => !l.external);

  it("never links to a page that is switched off", () => {
    const routeToPage: Record<string, keyof typeof pages> = {
      "/features": "features",
      "/about": "about",
      "/screenshots": "screenshots",
      "/get-started": "getStarted",
      "/extensions": "extensions",
      "/docs": "docs",
      "/demo": "demo",
      "/community": "community",
    };
    for (const link of internal) {
      const path = link.href.split("#")[0] || "/";
      const key = routeToPage[path];
      if (key) expect(pages[key], `${link.label} -> ${link.href}`).toBe(true);
    }
  });

  it("uses absolute https addresses for external links", () => {
    for (const link of all.filter((l) => l.external)) expect(link.href, link.label).toMatch(/^https:\/\//);
  });

  it("links the demo server from the primary navigation", () => {
    expect(demoLink.href).toBe(site.demo.url);
    expect(primaryNav).toContain(demoLink);
  });

  it("does not render community destinations that do not exist", () => {
    const hrefs = [...primaryNav, ...footerGroups.flatMap((g) => g.links)].map((l) => l.href);
    if (socials.discord === null) expect(hrefs.some((h) => h.includes("discord"))).toBe(false);
  });
});
