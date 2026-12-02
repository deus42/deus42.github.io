import type { Metadata } from 'next';
import { getArticle } from '../../../articles/articles-registry';
import { MovedPage, movedMetadata } from '../../../moved-page';

// Retired URL: /uk/playbook/ moved to /uk/articles/agentic-playbook/.
const { route } = getArticle('agentic-playbook');

export const metadata: Metadata = movedMetadata('uk', route.uk);

export default function PlaybookMovedPage() {
  return <MovedPage lang="uk" route={route} />;
}
