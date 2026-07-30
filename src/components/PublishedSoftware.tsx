import { ArrowUpRight } from 'lucide-react';
import { products } from '@/data/resume';
import { Bullets, Section, StatusPill, TechList } from './primitives';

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

export function PublishedSoftware() {
  return (
    <Section id="published-software" eyebrow="published-software" title="Published software">
      <div className="space-y-14">
        {products.map((product) => (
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
                  <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
            </div>

            <p className="text-[0.9375rem] leading-relaxed text-ink">{product.tagline}</p>

            <dl className="space-y-5">
              <Field label="Problem">{product.problem}</Field>
              <Field label="Architecture">{product.architecture}</Field>

              <Field label="Distribution">
                <ul className="space-y-2">
                  {product.distribution.map((channel) => (
                    <li key={channel.channel} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-ink"
                        >
                          {channel.channel}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <span className="text-ink">{channel.channel}</span>
                      )}
                      {channel.version ? (
                        <span className="font-mono text-2xs text-faint">{channel.version}</span>
                      ) : null}
                      <StatusPill status={channel.status} />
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

              <Field label="Engineering">
                <Bullets items={product.highlights} />
              </Field>

              <Field label="Built with">
                <TechList items={product.tech} label={`${product.name} technologies`} />
              </Field>
            </dl>
          </article>
        ))}
      </div>
    </Section>
  );
}
