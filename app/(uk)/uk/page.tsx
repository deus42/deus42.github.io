import type { Metadata } from 'next';
import { HomeView } from '../../home-view';
import { AlternateLocaleMeta, pageMetadata } from '../../site-metadata';

export const metadata: Metadata = pageMetadata({
  page: 'home',
  lang: 'uk',
  title: 'Олексій Гапченко — архітектор ПЗ',
  description:
    'Олексій Гапченко — архітектор ПЗ. Двадцять років проєктую корпоративні системи й хмарні платформи та створюю власні продукти: AllCheck, Capsula і MoneyWave.',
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
