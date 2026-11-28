import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter, Newsreader } from 'next/font/google';
import './globals.css';

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const plex = IBM_Plex_Mono({
  variable: '--font-plex',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

const title = 'Oleksii Gapchenko — Principal Architect & Product Founder';

const description =
  'Oleksii Gapchenko — Principal Architect & Product Founder. Twenty years of enterprise systems, cloud platforms, and large-scale modernization, alongside independent production software: AllCheck, Capsula, and MoneyWave.';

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
      className={`${newsreader.variable} ${inter.variable} ${plex.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
