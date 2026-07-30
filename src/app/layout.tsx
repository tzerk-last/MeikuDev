import type { Metadata, Viewport } from 'next';
import './globals.css';
import { person } from '@/data/resume';
import { personSchema } from '@/lib/schema';

const DESCRIPTION =
  'Backend engineer in C#/.NET and Laravel who builds developer tooling — a project generator shipped as a VS Code extension, an npm CLI and a JetBrains plugin from one shared Node.js engine.';

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),
  title: {
    default: `${person.name} — Backend Engineer & Developer Tooling`,
    template: `%s — ${person.name}`,
  },
  description: DESCRIPTION,
  applicationName: `${person.name} — Resume`,
  authors: [{ name: person.name, url: person.siteUrl }],
  creator: person.name,
  keywords: [
    'backend engineer',
    'developer tooling',
    'C#',
    '.NET',
    'ASP.NET Core',
    'Laravel',
    'Node.js',
    'VS Code extension',
    'JetBrains plugin',
    'CLI',
    'PostgreSQL',
    'Docker',
    'Medellín',
    'Colombia',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    siteName: person.name,
    title: `${person.name} — Backend Engineer & Developer Tooling`,
    description: DESCRIPTION,
    url: person.siteUrl,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${person.name} — Backend Engineer & Developer Tooling`,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/icon.svg' }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcfcfd' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0e' },
  ],
  width: 'device-width',
  initialScale: 1,
};

/**
 * Runs before first paint so the stored theme is applied without a flash.
 * Inlined deliberately: any deferred script would paint the wrong theme first.
 */
const THEME_BOOTSTRAP = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
