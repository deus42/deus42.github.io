import type { Metadata } from 'next';
import { PlaybookView } from '../../playbook/playbook-view';
import { AlternateLocaleMeta, pageMetadata } from '../../site-metadata';

export const metadata: Metadata = pageMetadata({
  page: 'playbook',
  lang: 'en',
  title: 'Agentic Playbook — Oleksii Gapchenko',
  description:
    'A field manual for agentic engineering: the harness around the model, a shared second brain and skill registry, model roles, the task lifecycle, context hygiene, and operator traps.',
  author: 'Oleksii Gapchenko',
  type: 'article',
});

export default function PlaybookPage() {
  return (
    <>
      <AlternateLocaleMeta lang="en" />
      <PlaybookView lang="en" />
    </>
  );
}
