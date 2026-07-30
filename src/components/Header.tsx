import { Download } from 'lucide-react';
import { person, resumeFile, sections } from '@/data/resume';
import { ThemeToggle } from './Controls';

/** Only sections that carry a `nav` label appear in the header. */
const NAV_ITEMS = sections.filter(
  (section): section is (typeof sections)[number] & { nav: string } => 'nav' in section,
);

export function Header() {
  return (
    <header
      data-print="hide"
      className="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-prose items-center gap-6 px-5">
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap font-mono text-2xs uppercase tracking-[0.14em] text-ink transition-opacity duration-150 hover:opacity-65"
        >
          {person.name}
        </a>

        <nav aria-label="Sections" className="hidden min-w-0 flex-1 lg:block">
          <ul className="flex items-center gap-5">
            {NAV_ITEMS.map(({ id, nav }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="whitespace-nowrap font-mono text-2xs text-faint transition-colors duration-150 hover:text-ink"
                >
                  {nav}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href={resumeFile.href}
            download={resumeFile.filename}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-rule px-2.5 py-1.5 font-mono text-2xs uppercase tracking-[0.08em] text-muted transition-colors duration-150 hover:border-ink hover:text-ink"
          >
            <Download aria-hidden="true" className="h-3.5 w-3.5" />
            <span>CV</span>
            <span className="sr-only">(PDF, downloads)</span>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function SkipLink() {
  return (
    <a
      href="#main"
      data-print="hide"
      className="sr-only z-[60] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-md focus:border focus:border-rule focus:bg-raised focus:px-3 focus:py-2 focus:text-sm focus:text-ink"
    >
      Skip to content
    </a>
  );
}
