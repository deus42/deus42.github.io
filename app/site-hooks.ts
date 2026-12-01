'use client';

import { useEffect, useState } from 'react';

/**
 * The section the reader is in, or undefined while the hero is still visible.
 * A section is current once its top crosses a reading line at 30% of the
 * viewport; at the very bottom of the page the last section wins, because
 * short closing sections can never reach the line.
 */
export function useActiveSection(
  ids: readonly string[],
  heroId = 'top',
): string | undefined {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const header = document.querySelector('.site-header');
      const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
      const hero = document.getElementById(heroId);
      if (hero && hero.getBoundingClientRect().bottom > headerBottom) {
        setActive(undefined);
        return;
      }
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        setActive(ids.at(-1));
        return;
      }
      const line = window.innerHeight * 0.3;
      let current: string | undefined;
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [ids, heroId]);

  return active;
}
