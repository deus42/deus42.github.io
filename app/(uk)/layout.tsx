import type { Metadata, Viewport } from 'next';
import { fontClassName } from '../fonts';
import { baseMetadata, siteViewport } from '../site-metadata';
import '../globals.css';

export const metadata: Metadata = baseMetadata;

export const viewport: Viewport = siteViewport;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk" className={fontClassName}>
      <body>{children}</body>
    </html>
  );
}
