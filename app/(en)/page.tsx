import type { Metadata } from 'next';
import { HomeView } from '../home-view';
import { AlternateLocaleMeta, pageMetadata } from '../site-metadata';

export const metadata: Metadata = pageMetadata({
  page: 'home',
  lang: 'en',
  title: 'Oleksii Gapchenko — Software Architect',
  description:
    'Oleksii Gapchenko — Software Architect. Twenty years designing enterprise systems and cloud platforms, and building independent software: AllCheck, Capsula, and MoneyWave.',
  author: 'Oleksii Gapchenko',
  type: 'profile',
});

export default function Home() {
  return (
    <>
      <AlternateLocaleMeta lang="en" />
      <HomeView lang="en" />
    </>
  );
}
