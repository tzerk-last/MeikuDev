import { ArrowUpRight } from 'lucide-react';
import { about, education, languages, links, person, projects, stack } from '@/data/resume';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { Bullets, Section, TechList } from './primitives';
import { CopyEmail } from './Controls';

export function About() {
  return (
    <Section id="about" eyebrow="about" title="What I work on">
      <div className="max-w-xl space-y-4">
        {about.map((paragraph) => (
          <p key={paragraph} className="text-[0.9375rem] leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}

export function Architecture() {
  return (
    <Section id="architecture" eyebrow="architecture" title="One engine, three clients">
      <ArchitectureDiagram />
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="projects" title="Selected projects">
      <div className="space-y-10">
        {projects.map((project) => (
          <article key={project.name} className="space-y-4">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-base font-semibold tracking-tight">{project.name}</h3>
              <span className="text-sm text-muted">{project.tagline}</span>
            </div>
            <p className="font-mono text-2xs uppercase tracking-[0.1em] text-faint">
              My part: {project.role}
            </p>
            <Bullets items={project.highlights} />
            <TechList items={project.tech} label={`${project.name} technologies`} />
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Stack() {
  return (
    <Section id="stack" eyebrow="stack" title="Technical stack">
      <dl className="space-y-5">
        {stack.map(({ group, items }) => (
          <div key={group} className="grid gap-1.5 sm:grid-cols-[9.5rem_1fr] sm:gap-5">
            <dt className="pt-0.5 font-mono text-2xs uppercase tracking-[0.1em] text-faint">
              {group}
            </dt>
            <dd className="text-[0.9375rem] leading-relaxed text-muted">{items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" eyebrow="education" title="Education">
      <ul className="space-y-6">
        {education.map((entry) => (
          <li key={entry.credential} className="grid gap-1 sm:grid-cols-[9.5rem_1fr] sm:gap-5">
            <span className="pt-0.5 font-mono text-2xs uppercase tracking-[0.1em] text-faint">
              {entry.period}
            </span>
            <span>
              <span className="block text-[0.9375rem] text-ink">{entry.credential}</span>
              <span className="block text-sm text-muted">
                {entry.institution} · {entry.location}
              </span>
              {entry.detail ? (
                <span className="mt-1 block text-sm text-muted">{entry.detail}</span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <h3 className="font-mono text-2xs uppercase tracking-[0.1em] text-faint">Languages</h3>
        <ul className="mt-3 space-y-1.5">
          {languages.map((language) => (
            <li key={language.name} className="text-[0.9375rem] text-muted">
              <span className="text-ink">{language.name}</span> — {language.level}
              {language.note ? <span className="text-faint"> ({language.note})</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" eyebrow="contact" title="Get in touch">
      <div className="space-y-6">
        <p className="max-w-xl text-[0.9375rem] leading-relaxed text-muted">
          Open to backend and developer-tooling roles, remote or in Medellín. The fastest way
          to reach me is email.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${person.email}`} className="link-underline text-[0.9375rem] text-ink">
            {person.email}
          </a>
          <span data-print="hide">
            <CopyEmail email={person.email} />
          </span>
        </div>

        <p className="font-mono text-2xs text-faint">{person.phone}</p>

        <ul className="flex flex-wrap gap-x-5 gap-y-2" data-print="hide">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-sm text-ink transition-opacity duration-150 hover:opacity-70"
              >
                {label}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-faint" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="rule-t py-10" data-print="hide">
      <p className="font-mono text-2xs text-faint">
        Built with Next.js and Tailwind CSS. No analytics, no trackers.
      </p>
    </footer>
  );
}
