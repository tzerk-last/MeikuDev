import { education, links, person, stack } from '@/data/resume';

/**
 * Schema.org Person graph. Emitted as JSON-LD so search engines and any
 * structured-data consumer get the same facts the page renders — nothing here
 * is asserted that is not visible on screen.
 */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: 'Backend Engineer',
    email: `mailto:${person.email}`,
    telephone: person.phone,
    url: person.siteUrl,
    sameAs: links.map((link) => link.href),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Medellín',
      addressCountry: 'CO',
    },
    knowsLanguage: [
      { '@type': 'Language', name: 'Spanish' },
      { '@type': 'Language', name: 'Chinese' },
      { '@type': 'Language', name: 'English' },
    ],
    knowsAbout: stack.flatMap((group) => group.items),
    alumniOf: education.map((entry) => ({
      '@type': 'EducationalOrganization',
      name: entry.institution,
    })),
  };
}
