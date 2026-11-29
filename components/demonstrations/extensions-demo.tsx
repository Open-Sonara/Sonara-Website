import { Code2, LayoutTemplate, Music2, Palette, PanelsTopLeft, ScanLine } from "lucide-react";

const kinds = [
  { icon: Music2, name: "Music services", line: "More places to import from and discover in." },
  { icon: ScanLine, name: "Recognition", line: "Other ways to identify a recording." },
  { icon: PanelsTopLeft, name: "Pages and panels", line: "New pages, Home sections and slots across the app." },
  { icon: Code2, name: "Custom components", line: "Seek bars, visualizers and backgrounds, run in a sandbox." },
  { icon: Palette, name: "Themes", line: "Colors, fonts, backgrounds and a style for every part." },
  { icon: LayoutTemplate, name: "Templates", line: "Layouts, smart playlist rules and folder naming to reuse." },
];

/** What modules, themes and templates can add, and the official ones that exist. No fictional modules. */
export function ExtensionsDemo() {
  return (
    <div className="rounded-[var(--radius-panel)] border border-line-strong bg-ground-2/60 p-4 sm:p-6">
      <p className="text-sm text-ink-2">What the Sonara registry can add</p>
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {kinds.map((k) => (
          <li key={k.name} className="flex items-start gap-3 rounded-xl border border-line bg-ground p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-raised text-lav-bright">
              <k.icon className="size-[1.1rem]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[0.9375rem] font-medium text-ink">{k.name}</p>
              <p className="text-[0.8125rem] leading-snug text-ink-3">{k.line}</p>
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid gap-2 border-t border-line pt-4 text-[0.8125rem] sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-4">
        <dt className="text-ink-3">Official modules</dt>
        <dd className="text-ink-2">Shazam recognition, Spectrum visualizer, Listening Journal</dd>
        <dt className="text-ink-3">Official themes</dt>
        <dd className="text-ink-2">Midnight, Paper, Nocturne, Ultraviolet</dd>
      </dl>
    </div>
  );
}
