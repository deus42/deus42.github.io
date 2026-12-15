import { IBM_Plex_Mono, Inter, Literata, Newsreader } from 'next/font/google';

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
});

// Ukrainian titles and leads use Literata even for Latin product names.
const literata = Literata({
  variable: '--font-serif-cyrillic',
  subsets: ['latin', 'cyrillic'],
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
  weight: ['400', '500'],
  display: 'swap',
});

export const fontClassName = `${newsreader.variable} ${literata.variable} ${inter.variable} ${plex.variable}`;
