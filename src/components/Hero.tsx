import { ArrowUpRight, Download } from 'lucide-react';
import { links, person, resumeFile } from '@/data/resume';
import { PrintButton, ShareButton } from './Controls';

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="pb-14 pt-12 sm:pt-16">
      <div className="animate-enter">
        <h1 id="hero-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {person.name}
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
          {person.role}
        </p>

        <p className="mt-7 max-w-xl text-lg leading-snug text-ink sm:text-xl">
          {person.statement}
        </p>

        <p className="mt-4 font-mono text-2xs text-faint">
          {person.location} · {person.timezone} · {person.remote}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5" data-print="hide">
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-sm text-ink transition-opacity duration-150 hover:opacity-70"
          >
            {label}
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 text-faint transition-transform duration-150 group-hover:-translate-y-px group-hover:translate-x-px"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2" data-print="hide">
        <a
          href={resumeFile.href}
          download={resumeFile.filename}
          className="inline-flex items-center gap-1.5 rounded-md border border-ink bg-ink px-2.5 py-1.5 font-mono text-2xs uppercase tracking-[0.08em] text-paper transition-opacity duration-150 hover:opacity-85"
        >
          <Download aria-hidden="true" className="h-3.5 w-3.5" />
          Download CV
          <span className="sr-only">(PDF)</span>
        </a>
        <PrintButton label="Print" />
        <ShareButton title={`${person.name} — ${person.role}`} url={person.siteUrl} />
      </div>

      {/* Plain-text equivalents, print only — an icon link carries nothing on paper. */}
      <ul className="hidden font-mono text-[9pt] text-muted" data-print="show">
        <li>{person.email}</li>
        <li>{person.phone}</li>
        {links.map(({ href }) => (
          <li key={href}>{href.replace(/^https?:\/\//, '')}</li>
        ))}
      </ul>
    </section>
  );
}
