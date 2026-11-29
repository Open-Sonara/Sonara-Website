import type { ReactNode } from "react";
import { ArrowUpRight, Container as ContainerIcon, HardDrive, Server, ShieldCheck } from "lucide-react";

import { CopyCommand } from "@/components/ui/copy-command";
import { Container, SectionHeading } from "@/components/ui/section";
import { platforms, supportLabel } from "@/config/platforms";
import { canShowInstallCommands, releaseStatus } from "@/config/release-status";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const facts = [
  { icon: ContainerIcon, title: "One compose file", text: "PostgreSQL, Valkey, the workers and a gateway start together. One port is exposed." },
  { icon: HardDrive, title: "Your folders stay yours", text: "Mount existing collections read-only. Sonara never changes their ownership or deletes audio." },
  {
    icon: Server,
    title: "Modest hardware",
    text: "Designed for machines like a 4-core NAS or a Raspberry Pi, with amd64 and arm64 images, and benchmarked with 300,000 tracks.",
  },
  {
    icon: ShieldCheck,
    title: "No cloud account",
    text: "No account with Open Sonara or anyone else. Services like MusicBrainz only receive track details, and can be switched off.",
  },
];

const raw = "https://raw.githubusercontent.com/Open-Sonara/Sonara/main";

function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-raised px-1 py-0.5 text-[0.875em] text-ink">{children}</code>;
}

const steps: Array<{ title: string; command?: string; text?: ReactNode }> = [
  {
    title: "Download the compose file and settings",
    command: `curl -fsSLO ${raw}/docker-compose.yml\ncurl -fsSL ${raw}/.env.example -o .env`,
  },
  {
    title: "Choose a password and your music folder",
    text: (
      <>
        In <Code>.env</Code>, set <Code>SONARA_DB_PASSWORD</Code> to a long random password and <Code>SONARA_MUSIC_PATH</Code> to the folder that holds
        your music.
      </>
    ),
  },
  { title: "Start Sonara", command: "docker compose up -d" },
  {
    title: "Finish in the browser",
    text: (
      <>
        Open <Code>http://&lt;server&gt;:8080</Code> and follow the setup wizard.
      </>
    ),
  },
];

export function SelfHosting() {
  const showCommands = canShowInstallCommands();

  return (
    <section id="get-started" aria-labelledby="selfhost-title" className="scroll-mt-20 border-t border-line bg-ground-2 py-24 sm:py-32">
      <Container>
        <SectionHeading
          id="selfhost-title"
          title="Your server. Your collection. Your control."
          lead="Sonara runs on your own hardware, as a set of Docker containers on a Linux box or a NAS. Your music, your listening history and your accounts never leave it."
        />

        <ul className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li key={f.title}>
              <f.icon className="size-6 text-lav" aria-hidden="true" />
              <h3 className="mt-4 font-sans text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{f.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">Installing Sonara</h3>
            {showCommands ? (
              <>
                <p className="mt-2 text-[0.9375rem] text-ink-2">You need a Linux machine or NAS with Docker and the Compose plugin.</p>
                <ol className="mt-6 space-y-6">
                  {steps.map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2">
                      <span className="tabular grid size-7 place-items-center rounded-full border border-line-strong text-sm text-ink-2" aria-hidden="true">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="pt-0.5 font-semibold text-ink">
                          <span className="sr-only">Step {i + 1}: </span>
                          {s.title}
                        </p>
                        {s.text && <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{s.text}</p>}
                        {s.command && <CopyCommand className="mt-3" command={s.command} />}
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
                  <a href={releaseStatus.sources.installation} rel="noopener" className="inline-flex items-center gap-1 font-medium text-lav-bright hover:underline">
                    Full install guide <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a href={site.demo.url} rel="noopener" className="inline-flex items-center gap-1 text-ink-2 hover:text-ink hover:underline">
                    Try the demo first <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </>
            ) : (
              <div className="mt-5 rounded-[var(--radius-card)] border border-line-strong bg-ground p-5 sm:p-6">
                <p className="font-semibold text-ink">There is nothing to install yet.</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">
                  The copy-and-paste install steps appear here once a release is out and the steps have been checked on it.
                </p>
                <a
                  href={releaseStatus.sources.installation}
                  rel="noopener"
                  className="mt-5 inline-flex items-center gap-1 text-[0.9375rem] font-medium text-lav-bright hover:underline"
                >
                  Read the install guide <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">Where it runs</h3>
            <p className="mt-2 text-[0.9375rem] text-ink-2">
              Docker Compose is the reference setup. Each NAS platform has its own files and instructions in{" "}
              <a href={releaseStatus.sources.nas} rel="noopener" className="text-lav-bright underline">
                Sonara-NAS
              </a>
              .
            </p>
            <ul className="mt-5 divide-y divide-line rounded-[var(--radius-card)] border border-line bg-ground">
              {platforms.map((p) => (
                <li key={p.id} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    {p.docs ? (
                      <a href={p.docs} rel="noopener" className="font-medium text-ink hover:underline">
                        {p.name}
                      </a>
                    ) : (
                      <p className="font-medium text-ink">{p.name}</p>
                    )}
                    <p className="text-[0.8125rem] leading-snug text-ink-3">{p.note ?? p.method}</p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 text-[0.8125rem] font-medium",
                      p.support === "tested" && "text-lav-bright",
                      p.support === "documented" && "text-ink-2",
                      (p.support === "planned" || p.support === "not-yet") && "text-ink-3",
                    )}
                  >
                    {supportLabel(p.support)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
