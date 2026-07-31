'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { TerminalLine } from '@/data/resume';
import { BUTTON } from './primitives';

/** Per-character delay while a command is being typed. */
const TYPE_MS = 26;
/** Beat between two finished lines. */
const LINE_MS = 240;
/** Longer pause before the closing success line, so the generation reads as work. */
const WORK_MS = 620;

const LINE_STYLES: Record<TerminalLine['kind'], string> = {
  command: 'text-ink',
  output: 'text-muted',
  success: 'text-stable',
  label: 'text-faint',
  choice: 'text-muted',
};

/** Rendered transcript of one line, used by both the live view and the fallback. */
function Line({ line, text }: { line: TerminalLine; text: string }) {
  return (
    <span className={LINE_STYLES[line.kind]}>
      {line.kind === 'command' ? <span className="text-faint">$ </span> : null}
      {line.kind === 'success' ? <span className="text-stable">✔ </span> : null}
      {line.kind === 'choice' ? (
        <span className={line.selected ? 'text-ink' : 'text-faint'}>
          {line.selected ? '❯ ' : '  '}
        </span>
      ) : null}
      <span className={line.kind === 'choice' && line.selected ? 'text-ink' : undefined}>
        {text}
      </span>
    </span>
  );
}

/**
 * A scripted terminal session that types itself once, the first time it is
 * scrolled into view.
 *
 * The site has no other scroll-triggered motion, so the observer is deliberately
 * scoped to this component and disconnects after firing — the session plays once
 * and holds its finished state rather than looping.
 */
export function Terminal({ lines, copyText }: { lines: readonly TerminalLine[]; copyText?: string }) {
  // Number of lines fully printed, plus how much of the line after them is typed.
  const [done, setDone] = useState(0);
  const [typed, setTyped] = useState(0);
  const [started, setStarted] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const finished = done >= lines.length;

  // Start on first intersection. Reduced motion skips straight to the end: the
  // global CSS rule only reaches CSS animations, not this JS-driven sequence.
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setDone(lines.length);
      return;
    }

    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDone(lines.length);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [lines.length]);

  // Drive the sequence one step at a time. Every branch schedules exactly one
  // timer, and the cleanup clears it, so unmounting mid-run leaks nothing.
  useEffect(() => {
    if (!started || finished) return;

    const line = lines[done];
    if (!line) return;

    // Commands type out; everything else appears whole after a beat.
    if (line.kind === 'command' && typed < line.text.length) {
      const timer = window.setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
      return () => window.clearTimeout(timer);
    }

    const isFinalSuccess = line.kind === 'success' && done === lines.length - 1;
    const timer = window.setTimeout(
      () => {
        setDone((n) => n + 1);
        setTyped(0);
      },
      isFinalSuccess ? WORK_MS : LINE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [started, finished, done, typed, lines]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = useCallback(async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
    } catch {
      // Clipboard is unavailable over plain HTTP or when permission is denied.
      // The command is visible in the transcript, so there is a fallback.
    }
  }, [copyText]);

  const visible = lines.slice(0, done);
  const active = finished ? null : (lines[done] ?? null);

  return (
    <div
      ref={rootRef}
      data-print="hide"
      className="overflow-hidden rounded-md border border-rule bg-raised"
    >
      <div className="flex h-9 items-center justify-between gap-3 border-b border-rule px-3">
        <span className="font-mono text-2xs uppercase tracking-[0.1em] text-faint">Terminal</span>
        {copyText ? (
          <button type="button" onClick={copy} className={`${BUTTON} px-2 py-1`}>
            {copied ? (
              <Check aria-hidden="true" className="h-3 w-3 text-stable" />
            ) : (
              <Copy aria-hidden="true" className="h-3 w-3" />
            )}
            <span>{copied ? 'Copied' : 'Copy'}</span>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? 'Install command copied to clipboard' : ''}
            </span>
          </button>
        ) : null}
      </div>

      {/* The animated view is decorative — the transcript below carries the text
          for assistive technology, un-animated and read once. */}
      {/* Height is reserved up front so lines appearing one by one never reflow the
          page. `em` resolves against this element's own text-2xs, and the 1rem
          padding is inside the box, so the reservation is exact. */}
      <div
        aria-hidden="true"
        className="overflow-x-auto p-4 font-mono text-2xs leading-[1.7]"
        style={{ minHeight: `calc(${(lines.length + 1) * 1.7}em + 2rem)` }}
      >
        {visible.map((line, index) => (
          <div key={`${line.kind}-${line.text}-${index}`} className="whitespace-pre">
            <Line line={line} text={line.text} />
          </div>
        ))}

        {active ? (
          <div className="whitespace-pre">
            <Line
              line={active}
              text={active.kind === 'command' ? active.text.slice(0, typed) : active.text}
            />
            <span className="ml-px inline-block animate-caret text-ink">▌</span>
          </div>
        ) : (
          <div className="whitespace-pre">
            <span className="text-faint">$ </span>
            <span className="ml-px inline-block animate-caret text-ink">▌</span>
          </div>
        )}
      </div>

      <pre className="sr-only">
        {lines
          .map((line) => {
            if (line.kind === 'command') return `$ ${line.text}`;
            if (line.kind === 'success') return `✔ ${line.text}`;
            if (line.kind === 'choice') return `${line.selected ? '> ' : '  '}${line.text}`;
            return line.text;
          })
          .join('\n')}
      </pre>
    </div>
  );
}
