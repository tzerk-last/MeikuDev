/**
 * Single source of truth for the whole site.
 *
 * Everything rendered anywhere — page copy, metadata, JSON-LD, the print
 * stylesheet output — is derived from this file. Edit here, nowhere else.
 *
 * Fields typed as optional are *unverified data*. They are omitted rather than
 * guessed: a metric or link that is `undefined` is not rendered at all, so the
 * page never displays an empty slot or a placeholder. Fill one in and the
 * corresponding UI appears on its own.
 */

export type LinkKind =
  | 'github'
  | 'linkedin'
  | 'npm'
  | 'vscode'
  | 'jetbrains'
  | 'website'
  | 'email';

export interface ProfileLink {
  kind: LinkKind;
  label: string;
  href: string;
}

export interface Metric {
  /** Short label, e.g. "Installs". Rendered in the utility face. */
  label: string;
  /** Pre-formatted value, e.g. "1,204". Omit the metric entirely if unknown. */
  value: string;
}

export interface Distribution {
  channel: string;
  status: 'stable' | 'beta' | 'in development';
  version?: string;
  href?: string;
}

export interface Product {
  name: string;
  tagline: string;
  /** The user-facing problem, in plain terms. */
  problem: string;
  /** How it is put together. Two or three sentences, no adjectives. */
  architecture: string;
  /** Engineering decisions worth defending in an interview. */
  highlights: string[];
  tech: string[];
  distribution: Distribution[];
  metrics?: Metric[];
  repo?: string;
  note?: string;
}

export interface Project {
  name: string;
  tagline: string;
  role: string;
  highlights: string[];
  tech: string[];
  repo?: string;
}

export interface StackGroup {
  group: string;
  items: string[];
}

export interface Education {
  credential: string;
  institution: string;
  location: string;
  period: string;
  detail?: string;
}

export interface Language {
  name: string;
  level: string;
  note?: string;
}

export const person = {
  name: 'Wenjin Yu',
  handle: 'tzerk-last',
  role: 'Backend Engineer · Developer Tooling',
  /** The thesis. One sentence, no adjectives, verifiable. */
  statement: 'I build the tooling other developers install.',
  location: 'Medellín, Colombia',
  timezone: 'UTC-5',
  remote: 'Available for remote work',
  email: 'kevinyuluo3@gmail.com',
  phone: '+57 302 709 1303',
  /** Set this once the site is deployed — used for canonical URLs and OG tags. */
  siteUrl: 'https://wenjinyu.dev',
} as const;

export const links: ProfileLink[] = [
  { kind: 'github', label: 'GitHub', href: 'https://github.com/tzerk-last' },
  { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/wenjinyu/' },
  // Add these two and the buttons appear automatically:
  // { kind: 'npm', label: 'npm', href: 'https://www.npmjs.com/~<username>' },
  // { kind: 'vscode', label: 'VS Code Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=<id>' },
  // { kind: 'jetbrains', label: 'JetBrains Marketplace', href: 'https://plugins.jetbrains.com/plugin/<id>' },
];

export const about = [
  'Backend developer working in C#/.NET and PHP/Laravel who also builds and ships developer tooling. Most of my work sits on one side or the other of that line: REST APIs and authentication on the server, or the tools other engineers run on their own machines.',
  'The tooling side is TabBuilder — a project generator distributed three ways, as a VS Code extension, an npm CLI and a JetBrains plugin, all driven by a single Node.js engine rather than three parallel implementations.',
] as const;

export const products: Product[] = [
  {
    name: 'TabBuilder',
    tagline: 'Project generator for VS Code, the terminal and JetBrains IDEs',
    problem:
      'Starting a project means the same scaffolding every time — directory layout, config, entry points. Editor ecosystems make it worse: tooling written for one IDE has to be rebuilt from scratch for the next, so the same generator gets written three times and drifts apart three ways.',
    architecture:
      'One generation engine in Node.js, three thin clients. The engine owns the pipeline; filesystem access and user interaction sit behind interfaces so nothing in the core imports an editor API. Clients supply their own implementations of those interfaces: the VS Code extension talks to it in-process, the CLI wraps it directly, and the JetBrains plugin drives it as a child process over a line-delimited JSON protocol on stdio.',
    highlights: [
      'Extracted the generation logic into a shared Core consumed by all three clients, abstracting filesystem and UI access behind interfaces so the engine has no dependency on the VS Code API — which removed the need to maintain three parallel copies of the same pipeline.',
      'Built framework support as Strategy implementations over a six-stage generation pipeline, so adding a framework does not require touching the pipeline itself.',
      'Ported the tool to IntelliJ by writing only the UI layer in Kotlin and driving the existing Node.js engine over an NDJSON protocol on stdio, reusing the generation logic instead of reimplementing it for the platform.',
      'Rebuilt the CLI experience on custom @inquirer/core prompts — split-screen wizard, live progress checklist — so terminal and editor users get the same flow.',
    ],
    tech: [
      'Node.js',
      'JavaScript',
      'Kotlin',
      'VS Code Extension API',
      'IntelliJ Platform SDK',
      'NDJSON over stdio',
      '@inquirer/core',
      'npm',
      'monorepo',
    ],
    distribution: [
      { channel: 'VS Code extension', status: 'stable', version: 'v3.2' },
      { channel: 'CLI (npm)', status: 'stable' },
      { channel: 'JetBrains plugin', status: 'beta' },
    ],
    // metrics: [
    //   { label: 'Installs', value: '—' },
    //   { label: 'Weekly downloads', value: '—' },
    //   { label: 'Stars', value: '—' },
    // ],
    note: '11 frameworks across 5 languages.',
  },
];

export const projects: Project[] = [
  {
    name: 'BankOS',
    tagline: 'Multi-tenant banking platform',
    role: 'Authentication and registration API',
    highlights: [
      'Built the auth and registration API in Laravel with JWT on a database-per-tenant architecture, resolving the tenant from the subdomain so a token stays scoped to the data of its own tenant.',
      'Traced and fixed a failure where every JWT was invalidated on container restart, which surfaced only in the Docker environment and not in local development.',
    ],
    tech: ['Laravel', 'PHP', 'JWT', 'PostgreSQL', 'Docker', 'stancl/tenancy'],
  },
];

export const stack: StackGroup[] = [
  { group: 'Languages', items: ['C#', 'JavaScript', 'PHP', 'SQL', 'Kotlin'] },
  {
    group: 'Backend',
    items: ['ASP.NET Core', 'Entity Framework Core', 'Laravel', 'Node.js', 'REST APIs', 'JWT'],
  },
  { group: 'Data', items: ['PostgreSQL', 'MySQL'] },
  { group: 'Infrastructure', items: ['Docker', 'Linux', 'Git', 'VPS administration over SSH'] },
  {
    group: 'Developer tooling',
    items: [
      'VS Code Extension API',
      'IntelliJ Platform SDK',
      'npm publishing',
      'CLI design',
      'Monorepos',
    ],
  },
  { group: 'Frontend', items: ['React', 'Blazor'] },
];

export const education: Education[] = [
  {
    credential: 'BSc Systems Engineering',
    institution: 'Tecnológico de Antioquia',
    location: 'Medellín, Colombia',
    period: 'From 08/2026',
  },
  {
    credential: 'Software Development, intensive program',
    institution: 'Riwi',
    location: 'Medellín, Colombia',
    period: '11/2025 – 08/2026',
  },
];

export const languages: Language[] = [
  { name: 'Spanish', level: 'Native' },
  { name: 'Mandarin Chinese', level: 'Native' },
  { name: 'English', level: 'A2', note: 'technical reading; actively studying' },
];

/**
 * The downloadable resume. Lives in /public and is served as a static asset.
 * Replace the file at that path to update it — no code change needed.
 */
export const resumeFile = {
  href: '/Wenjin-Yu-CV.pdf',
  /** Filename the browser saves it under. */
  filename: 'Wenjin-Yu-CV.pdf',
} as const;

/**
 * Section registry.
 *
 * `label` is the path-style eyebrow printed above each section heading.
 * `nav` is the shorter form used in the header — only sections marked with one
 * appear there, because a navigation bar that lists every section is a table of
 * contents, not navigation.
 */
export const sections = [
  { id: 'about', label: 'about' },
  { id: 'published-software', label: 'published-software', nav: 'software' },
  { id: 'architecture', label: 'architecture' },
  { id: 'projects', label: 'projects', nav: 'projects' },
  { id: 'stack', label: 'stack', nav: 'stack' },
  { id: 'education', label: 'education' },
  { id: 'contact', label: 'contact', nav: 'contact' },
] as const;
