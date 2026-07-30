'use client';

import { useCallback, useEffect, useState } from 'react';
import { Check, Copy, Moon, Printer, Share2, Sun } from 'lucide-react';

const BUTTON =
  'inline-flex items-center gap-1.5 rounded-md border border-rule px-2.5 py-1.5 font-mono text-2xs uppercase tracking-[0.08em] text-muted transition-colors duration-150 hover:border-ink hover:text-ink';

/**
 * Resolves the initial theme the same way the pre-hydration script in the
 * document head does, so the button label matches what is on screen.
 */
function currentTheme(): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(currentTheme());
    setMounted(true);
  }, []);

  const toggle = useCallback(() => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      window.localStorage.setItem('theme', next);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies). The toggle
      // still works for this session; it just will not be remembered.
    }
    setTheme(next);
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      className={BUTTON}
      aria-label={mounted ? `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme` : 'Switch theme'}
    >
      {mounted && theme === 'dark' ? (
        <Sun aria-hidden="true" className="h-3.5 w-3.5" />
      ) : (
        <Moon aria-hidden="true" className="h-3.5 w-3.5" />
      )}
      <span className="hidden sm:inline">Theme</span>
    </button>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard is unavailable over plain HTTP or when permission is denied.
      // The address is visible next to this button, so there is a fallback.
    }
  }, [email]);

  return (
    <button type="button" onClick={copy} className={BUTTON}>
      {copied ? (
        <Check aria-hidden="true" className="h-3.5 w-3.5 text-stable" />
      ) : (
        <Copy aria-hidden="true" className="h-3.5 w-3.5" />
      )}
      <span>{copied ? 'Copied' : 'Copy email'}</span>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${email} copied to clipboard` : ''}
      </span>
    </button>
  );
}

export function PrintButton({ label = 'Resume PDF' }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={BUTTON}>
      <Printer aria-hidden="true" className="h-3.5 w-3.5" />
      <span>{label}</span>
    </button>
  );
}

export function ShareButton({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && 'share' in navigator);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const share = useCallback(async () => {
    const target = url || window.location.href;
    if (canNativeShare) {
      try {
        await navigator.share({ title, url: target });
        return;
      } catch {
        // User dismissed the sheet, or the browser refused. Fall through to copy.
      }
    }
    try {
      await navigator.clipboard.writeText(target);
      setCopied(true);
    } catch {
      // Nothing further to try; leave the button in its resting state.
    }
  }, [canNativeShare, title, url]);

  return (
    <button type="button" onClick={share} className={BUTTON}>
      {copied ? (
        <Check aria-hidden="true" className="h-3.5 w-3.5 text-stable" />
      ) : (
        <Share2 aria-hidden="true" className="h-3.5 w-3.5" />
      )}
      <span>{copied ? 'Link copied' : 'Share'}</span>
    </button>
  );
}
