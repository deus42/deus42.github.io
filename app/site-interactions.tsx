'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SiteHeader } from './site-header';
import { useActiveSection } from './site-hooks';
import type { Lang } from './site-metadata';

const COPY_EMAIL = {
  en: {
    button: 'Copy email address',
    copied: 'Email copied.',
    failed: 'Copy failed. Select the address.',
  },
  uk: {
    button: 'Скопіювати email',
    copied: 'Email скопійовано.',
    failed: 'Не вдалося скопіювати. Виділіть адресу вручну.',
  },
} as const;

export function CopyEmail({ lang }: { lang: Lang }) {
  const t = COPY_EMAIL[lang];
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attempt = useRef(0);
  useEffect(
    () => () => {
      attempt.current += 1;
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copyEmail() {
    const id = ++attempt.current;
    if (timer.current) clearTimeout(timer.current);
    setStatus('idle');
    try {
      await navigator.clipboard.writeText('deusson@gmail.com');
      if (attempt.current !== id) return;
      setStatus('copied');
    } catch {
      if (attempt.current !== id) return;
      setStatus('failed');
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (attempt.current === id) setStatus('idle');
    }, 4000);
  }
  return (
    <div className="email-contact">
      <div className="email-row">
        <a className="email-address" href="mailto:deusson@gmail.com">
          deusson@gmail.com
        </a>
        <button
          type="button"
          className="copy-button"
          onClick={copyEmail}
          aria-label={t.button}
        >
          {status === 'copied' ? (
            <Check size={15} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>
      <output className="copy-status" aria-live="polite">
        {status === 'copied'
          ? t.copied
          : status === 'failed'
            ? t.failed
            : ' '}
      </output>
    </div>
  );
}

const HOME_SECTIONS = ['products', 'experience', 'contact'] as const;

/** Homepage header: the language switch follows the section being read. */
export function HomeHeader({ lang }: { lang: Lang }) {
  const activeSection = useActiveSection(HOME_SECTIONS);
  return <SiteHeader lang={lang} page="home" activeSection={activeSection} />;
}

/**
 * Old links used `?lang=uk` on the English routes. Forward them to the
 * Ukrainian route once, keeping any #fragment.
 */
export function LegacyLangRedirect({ target }: { target: string }) {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('lang') === 'uk') {
      window.location.replace(`${target}${window.location.hash}`);
    }
  }, [target]);
  return null;
}
