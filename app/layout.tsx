import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter, Literata, Newsreader } from 'next/font/google';
import './globals.css';

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
});

// Newsreader ships Latin only; Literata (same optical-size lineage) carries
// Cyrillic text so Ukrainian pages keep an editorial serif voice.
const literata = Literata({
  variable: '--font-serif-cyrillic',
  subsets: ['cyrillic'],
  style: ['normal', 'italic'],
  weight: ['400', '500'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  display: 'swap',
});

const plex = IBM_Plex_Mono({
  variable: '--font-plex',
  subsets: ['latin', 'cyrillic'],
  weight: '400',
  display: 'swap',
});

const title = 'Oleksii Gapchenko — Software Architect';

const description =
  'Oleksii Gapchenko — Software Architect. Twenty years designing enterprise systems and cloud platforms, and building independent software: AllCheck, Capsula, and MoneyWave.';

export const metadata: Metadata = {
  metadataBase: new URL('https://deus42.github.io/'),
  title,
  description,
  alternates: { canonical: '/' },
  authors: [{ name: 'Oleksii Gapchenko' }],
  openGraph: {
    title,
    description,
    type: 'profile',
    locale: 'en_US',
    url: 'https://deus42.github.io/',
    images: [{ url: '/og-card.png', width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: '/og-card.png', alt: title }],
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#faf9f6',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${literata.variable} ${inter.variable} ${plex.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
