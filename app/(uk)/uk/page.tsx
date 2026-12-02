import type { Metadata } from 'next';
import { HomeView } from '../../home-view';
import { AlternateLocaleMeta, pageMetadata, ROUTES } from '../../site-metadata';

export const metadata: Metadata = pageMetadata({
  route: ROUTES.home,
  lang: 'uk',
  title: 'Олексій Гапченко — Solution Architect',
  description:
    'Олексій Гапченко — Solution Architect. Двадцять років проєктую корпоративні системи, хмарні платформи й створюю власні продукти: AllCheck, Capsula, MoneyWave, Routewise і Untagged.',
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
