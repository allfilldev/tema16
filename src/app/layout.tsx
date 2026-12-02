import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { CartProvider } from '@/components/CartProvider';
import { site } from '@/content/site';
import { RevealObserver } from '@/components/RevealObserver';
import './globals.css';

// Archivo variable (sumbu lebar 62 sampai 125 dan tebal 100 sampai 900), self-host di repo.
const archivo = localFont({
  src: '../fonts/Archivo-Variable.woff2',
  weight: '100 900',
  variable: '--font-archivo',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Pakaian Harian Buatan Bandung`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', locale: 'id_ID', siteName: site.name },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { themeColor: '#ff4b12' };

const storeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.contact.email,
  telephone: `+${site.contact.whatsapp}`,
  address: { '@type': 'PostalAddress', streetAddress: site.contact.address, addressCountry: 'ID' },
  sameAs: [site.contact.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Tandai JS aktif sebelum halaman tampil, supaya animasi tidak berkedip. Tanpa JS, semua konten langsung terlihat. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <CartProvider>{children}</CartProvider>
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }} />
      </body>
    </html>
  );
}
