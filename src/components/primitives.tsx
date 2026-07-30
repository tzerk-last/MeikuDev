import type { ReactNode } from 'react';

/**
 * Section eyebrow. Rendered as a path rather than a number because the sections
 * form a namespace, not a sequence — order carries no meaning here.
 */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-2xs uppercase tracking-[0.14em] text-faint">
      /{children}
    </span>
  );
}

interface SectionProps {
  id: string;
  title: string;
  eyebrow: string;
  children: ReactNode;
  /** Suppresses the top hairline on the first section after the hero. */
  seamless?: boolean;
}

export function Section({ id, title, eyebrow, children, seamless }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${seamless ? '' : 'rule-t'} scroll-mt-24 py-14 sm:py-16`}
    >
      <header className="mb-8 flex flex-col gap-1.5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={`${id}-heading`} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}

const STATUS_STYLES = {
  stable: 'text-stable',
  beta: 'text-beta',
  'in development': 'text-faint',
} as const;

export function StatusPill({ status }: { status: keyof typeof STATUS_STYLES }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.1em] ${STATUS_STYLES[status]}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function TechList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-x-2 gap-y-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded border border-rule px-1.5 py-0.5 font-mono text-2xs text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="relative pl-4 text-[0.9375rem] leading-relaxed text-muted">
          <span
            aria-hidden="true"
            className="absolute left-0 top-[0.7em] h-px w-2 bg-rule"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
