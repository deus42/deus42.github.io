import type { Metadata } from 'next';
import { getArticle } from '../../articles/articles-registry';
import { MovedPage, movedMetadata } from '../../moved-page';

// Retired URL: /playbook/ moved to /articles/agentic-playbook/.
const { route } = getArticle('agentic-playbook');

export const metadata: Metadata = movedMetadata('en', route.en);

export default function PlaybookMovedPage() {
  return <MovedPage lang="en" route={route} ukTarget={route.uk} />;
}
