'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyEmail() {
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
          aria-label="Copy email address"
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
          ? 'Email copied.'
          : status === 'failed'
            ? 'Copy failed. Select the address.'
            : '\u00a0'}
      </output>
    </div>
  );
}
