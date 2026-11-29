import { ArrowUpRight } from "lucide-react";

import { StatusMark } from "@/components/ui/status-badge";
import { GitHubIcon } from "@/components/ui/icons";
import { Container, SectionHeading } from "@/components/ui/section";
import { releaseStatus } from "@/config/release-status";
import { site } from "@/config/site";
import { socials } from "@/config/socials";
import type { ProjectData } from "@/lib/github";
import { formatDate } from "@/lib/utils";

const principles = [
  { title: "Transparent development", text: "Code, roadmap, changelog and progress tracker are public, and so are the decisions behind them." },
  { title: "Community contributions", text: "Bug reports, ideas, documentation, modules, themes and code are all welcome." },
  { title: "Extensible architecture", text: "Modules, themes and templates plug in through a signed, versioned protocol." },
  { title: "Independent deployment", text: "Your installation is yours. It does not depend on any Open Sonara server." },
];

const links = [
  { label: "Repository", href: site.github.coreRepoUrl },
  { label: "Documentation", href: site.docs.url },
  { label: "Contribution guide", href: socials.contributing },
  { label: "Issue tracker", href: socials.issues },
  { label: "Feature requests and discussions", href: socials.discussions },
];

/** How many releases the timeline shows before pointing at GitHub. */
const SHOWN_RELEASES = 5;

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[0.8125rem] text-ink-3">{label}</dt>
      <dd className="mt-0.5 truncate text-[0.9375rem] font-medium text-ink">{value}</dd>
    </div>
  );
}

export function OpenSource({ project }: { project: ProjectData }) {
  const core = project.core;
  const releases = releaseStatus.releases.slice(0, SHOWN_RELEASES);
  const first = releaseStatus.releases.at(-1);

  return (
    <section id="open-source" aria-labelledby="oss-title" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading
              id="oss-title"
              title="Built in the open. Made for everyone."
              lead={`Sonara is free software under the ${site.license.core.name}. You can read every line, run it however you like and help shape where it goes.`}
            />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {principles.map((p) => (
                <li key={p.title}>
                  <h3 className="font-sans text-base font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{p.text}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-10 flex flex-wrap gap-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    rel="noopener"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line-strong px-4 text-[0.9375rem] text-ink transition-colors hover:border-lav/60"
                  >
                    {l.label}
                    <ArrowUpRight className="size-4 text-ink-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            {core && (
              <div className="rounded-[var(--radius-card)] border border-line bg-ground-2 p-5 sm:p-6">
                <a href={core.url} rel="noopener" className="group inline-flex items-center gap-2.5 font-semibold text-ink">
                  <GitHubIcon className="size-5" />
                  <span className="group-hover:underline">{core.fullName}</span>
                  <ArrowUpRight className="size-4 text-ink-3" aria-hidden="true" />
                </a>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                  <Stat label="Latest release" value={project.latestRelease ? project.latestRelease.tag : "None yet"} />
                  <Stat label="License" value={core.license ?? "See repository"} />
                  {core.language && <Stat label="Main language" value={core.language} />}
                  {core.pushedAt && <Stat label="Last update" value={formatDate(core.pushedAt)} />}
                  <Stat label="Stars" value={core.stars.toLocaleString("en")} />
                  {project.contributors !== null && <Stat label="Contributors" value={project.contributors.toLocaleString("en")} />}
                </dl>
                <p className="mt-5 border-t border-line pt-4 text-[0.8125rem] text-ink-3">
                  {project.source === "live"
                    ? "Live from the GitHub API, refreshed hourly."
                    : `GitHub was unreachable; showing data saved on ${formatDate(project.fetchedAt)}.`}
                </p>
              </div>
            )}

            <div className="rounded-[var(--radius-card)] border border-line bg-ground-2 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-sans text-base font-semibold text-ink">Releases</h3>
                <a href={releaseStatus.sources.changelog} rel="noopener" className="inline-flex items-center gap-1 text-[0.8125rem] text-lav-bright hover:underline">
                  Changelog <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>

              <ol className="mt-5 space-y-5">
                {releases.map((r, i) => (
                  <li key={r.version} className="relative grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3">
                    {i < releases.length - 1 && <span className="absolute top-5 bottom-[-1.25rem] left-[0.4375rem] w-px bg-line-strong" aria-hidden="true" />}
                    <StatusMark tone="available" className="relative mt-1 size-3.5 text-lav-bright" />
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <a href={site.github.release(r.version)} rel="noopener" className="font-semibold text-ink hover:underline">
                          {r.version}
                        </a>
                        <time dateTime={r.date} className="text-[0.8125rem] text-ink-3">
                          {formatDate(r.date)}
                        </time>
                        {i === 0 && <span className="text-[0.8125rem] font-medium text-lav-bright">Latest</span>}
                      </p>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{r.summary}</p>
                      {r === first && (
                        <details className="group mt-2">
                          <summary className="cursor-pointer text-[0.8125rem] text-lav-bright hover:underline">
                            The {releaseStatus.phases.length} roadmap phases in {r.version}
                          </summary>
                          <ol className="mt-3 grid gap-x-5 gap-y-1.5 text-[0.8125rem] leading-snug text-ink-2 sm:grid-cols-2">
                            {releaseStatus.phases.map((name, n) => (
                              <li key={name} className="grid grid-cols-[1.5rem_minmax(0,1fr)]">
                                <span className="tabular text-ink-3">{n + 1}</span>
                                {name}
                              </li>
                            ))}
                          </ol>
                        </details>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              {releaseStatus.releases.length > SHOWN_RELEASES && (
                <a href={releaseStatus.sources.releases} rel="noopener" className="mt-4 inline-flex items-center gap-1 text-[0.8125rem] text-lav-bright hover:underline">
                  All releases <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              )}

              <div className="mt-6 border-t border-line pt-5">
                <h4 className="font-sans text-sm font-semibold text-ink">What comes next</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {releaseStatus.next.map((n) => (
                    <li key={n} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line px-3 text-[0.8125rem] text-ink-2">
                      <StatusMark tone="planned" className="size-2.5 text-ink-3" />
                      {n}
                      <span className="sr-only"> (planned)</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-3">
                  From the core repository&rsquo;s changelog and{" "}
                  <a href={releaseStatus.sources.roadmap} rel="noopener" className="underline hover:text-ink-2">
                    roadmap
                  </a>
                  , checked {formatDate(releaseStatus.asOf)}. Nothing that comes next has a date.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
