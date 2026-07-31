import {
  ArrowUpRight,
  Blocks,
  Boxes,
  FolderTree,
  Layers,
  Monitor,
  Sparkles,
  Terminal as TerminalIcon,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { FeatureIcon } from '@/data/resume';
import { products } from '@/data/resume';
import { BUTTON, Bullets, Section, StatusPill, TechList } from './primitives';
import { Terminal } from './Terminal';

/** Named in the data file, resolved to a component here — keeps resume.ts free of markup. */
const FEATURE_ICONS: Record<FeatureIcon, LucideIcon> = {
  scaffold: Zap,
  cli: TerminalIcon,
  vscode: Monitor,
  jetbrains: Blocks,
  templates: FolderTree,
  architecture: Layers,
  dx: Sparkles,
  'cross-platform': Boxes,
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[7.5rem_1fr] sm:gap-5">
      <dt className="pt-0.5 font-mono text-2xs uppercase tracking-[0.1em] text-faint">
        {label}
      </dt>
      <dd className="text-[0.9375rem] leading-relaxed text-muted">{children}</dd>
    </div>
  );
}

export function DeveloperPlatform() {
  return (
    <Section
      id="developer-platform"
      eyebrow="developer-platform"
      title="Developer Platform"
      subtitle="Developer tooling built for Visual Studio Code, JetBrains IDEs and the command line."
    >
      <div className="space-y-14">
        {products.map((product) => {
          const install = product.distribution.find((channel) => channel.install)?.install;
          const registries = product.distribution.filter((channel) => channel.registry);

          return (
            <article key={product.name} className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold tracking-tight">{product.name}</h3>
                {product.repo ? (
                  <a
                    href={product.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-mono text-2xs text-faint transition-colors duration-150 hover:text-ink"
                  >
                    source
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3 w-3 transition-transform duration-150 group-hover:-translate-y-px group-hover:translate-x-px"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </div>

              <p className="text-[0.9375rem] leading-relaxed text-ink">{product.tagline}</p>

              {product.summary ? (
                <p className="max-w-xl text-[0.9375rem] leading-relaxed text-muted">
                  {product.summary}
                </p>
              ) : null}

              <dl className="space-y-5">
                {registries.length ? (
                  <Field label="Available on">
                    <ul className="flex flex-wrap gap-x-2 gap-y-1.5">
                      {registries.map((channel) => (
                        <li key={channel.registry}>
                          {channel.href ? (
                            <a
                              href={channel.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block rounded border border-rule px-1.5 py-0.5 font-mono text-2xs text-muted transition-colors duration-150 hover:border-ink hover:text-ink"
                            >
                              {channel.registry}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            <span className="inline-block rounded border border-rule px-1.5 py-0.5 font-mono text-2xs text-muted">
                              {channel.registry}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </Field>
                ) : null}

                <Field label="Distribution">
                  <ul className="divide-y divide-rule border-y border-rule">
                    {product.distribution.map((channel) => (
                      <li
                        key={channel.channel}
                        className="grid gap-x-5 gap-y-2 py-3 sm:grid-cols-[1fr_auto] sm:items-start"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-[0.9375rem] text-ink">{channel.channel}</span>
                            {channel.version ? (
                              <span className="font-mono text-2xs text-faint">
                                {channel.version}
                              </span>
                            ) : null}
                            <StatusPill status={channel.status} />
                          </div>

                          {channel.install ? (
                            <p className="overflow-x-auto whitespace-pre font-mono text-2xs text-muted">
                              <span className="text-faint">$ </span>
                              {channel.install}
                            </p>
                          ) : null}

                          {channel.commands?.length ? (
                            <ul className="flex flex-wrap gap-x-2 gap-y-1.5">
                              {channel.commands.map((command) => (
                                <li
                                  key={command}
                                  className="rounded border border-rule px-1.5 py-0.5 font-mono text-2xs text-faint"
                                >
                                  {command}
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>

                        {channel.href ? (
                          <a
                            href={channel.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group ${BUTTON} justify-self-start sm:justify-self-end`}
                          >
                            {channel.registry ?? 'View'}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-px group-hover:translate-x-px"
                            />
                            <span className="sr-only">(opens in a new tab)</span>
                          </a>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </Field>

                {product.metrics?.length ? (
                  <Field label="Adoption">
                    <ul className="flex flex-wrap gap-x-8 gap-y-2">
                      {product.metrics.map((metric) => (
                        <li key={metric.label}>
                          <span className="block font-mono text-base text-ink">{metric.value}</span>
                          <span className="font-mono text-2xs uppercase tracking-[0.1em] text-faint">
                            {metric.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Field>
                ) : null}

                {product.note ? <Field label="Scope">{product.note}</Field> : null}
              </dl>

              {product.terminal?.length ? (
                <Terminal lines={product.terminal} copyText={install} />
              ) : null}

              <dl className="space-y-5">
                {product.features?.length ? (
                  <Field label="Capabilities">
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-4">
                      {product.features.map((feature) => {
                        const Icon = FEATURE_ICONS[feature.icon];
                        return (
                          <li key={feature.label} className="group flex items-start gap-2">
                            <Icon
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-faint transition-colors duration-150 group-hover:text-ink"
                            />
                            <span className="text-[0.8125rem] leading-snug text-muted transition-colors duration-150 group-hover:text-ink">
                              {feature.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </Field>
                ) : null}

                <Field label="Problem">{product.problem}</Field>
                <Field label="Architecture">{product.architecture}</Field>

                <Field label="Engineering">
                  <Bullets items={product.highlights} />
                </Field>

                <Field label="Built with">
                  <TechList items={product.tech} label={`${product.name} technologies`} />
                </Field>
              </dl>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
