import type { Metadata } from 'next';
import { HomeView } from '../../home-view';
import { AlternateLocaleMeta, pageMetadata, ROUTES } from '../../site-metadata';

export const metadata: Metadata = pageMetadata({
  route: ROUTES.home,
  lang: 'uk',
  title: 'Олексій Гапченко — Solution Architect',
  description:
    'Олексій Гапченко, Solution Architect. Корпоративна архітектура, запуски продуктів одразу в кількох системах і застосунки, які я створюю з AI-агентами.',
  author: 'Олексій Гапченко',
  type: 'profile',
});

export default function Home() {
  return (
    <>
      <AlternateLocaleMeta lang="uk" />
      <HomeView lang="uk" />
    </>
  );
}
