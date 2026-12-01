import type { Metadata } from 'next';
import { PlaybookView } from '../../../playbook/playbook-view';
import { AlternateLocaleMeta, pageMetadata } from '../../../site-metadata';

export const metadata: Metadata = pageMetadata({
  page: 'playbook',
  lang: 'uk',
  title: 'Agentic Playbook — Олексій Гапченко',
  description:
    'Польовий посібник з агентної інженерії: середовище навколо моделі, спільний «другий мозок» і реєстр навичок, ролі моделей, життєвий цикл задачі, гігієна контексту й пастки оператора.',
  author: 'Олексій Гапченко',
  type: 'article',
});

export default function PlaybookPage() {
  return (
    <>
      <AlternateLocaleMeta lang="uk" />
      <PlaybookView lang="uk" />
    </>
  );
}
