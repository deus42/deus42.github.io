import type { Metadata } from 'next';
import { HomeView } from '../home-view';
import { AlternateLocaleMeta, pageMetadata, ROUTES } from '../site-metadata';

export const metadata: Metadata = pageMetadata({
  route: ROUTES.home,
  lang: 'en',
  title: 'Oleksii Gapchenko — Solution Architect',
  description:
    'Oleksii Gapchenko, Solution Architect. Enterprise architecture, product launches across multiple systems, and software I build with AI agents.',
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
