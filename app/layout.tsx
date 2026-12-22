import type { Metadata, Viewport } from 'next';
import { Hind_Siliguri, Playfair_Display, Fredoka } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/config';

const hind = Hind_Siliguri({
  variable: '--font-hind',
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
});

const playfair = Playfair_Display({ variable: '--font-playfair', subsets: ['latin'], style: ['italic'], weight: ['600'] });
const fredoka = Fredoka({ variable: '--font-fredoka', subsets: ['latin'], weight: ['500', '600'] });

const DESCRIPTION =
  'Concept Gain-এর তিনটি বই: Brain Gym Part 1 (অঙ্ক ও অ্যাক্টিভিটি), Part 2 (ইংরেজি ও বাংলা), Brain Boost (লজিক ও প্যাটার্ন)। আগে নমুনা পড়ুন, তারপর অর্ডার করুন।';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'FlashcardBD (flashcardbd.com) — Concept Gain শিশুদের বই | ব্রেন জিম, ব্রেন বুস্ট',
    template: '%s | FlashcardBD',
  },
  description: DESCRIPTION,
  keywords: ['ব্রেন জিম', 'ব্রেন বুস্ট', 'শিশুদের অঙ্কের বই', 'ফোনিক্স বই', 'CPA পদ্ধতি', 'প্যাটার্ন পাজল', 'Concept Gain'],
  alternates: { canonical: '/' },
 
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    siteName: 'FlashcardBD',
    url: SITE.url,
    title: 'FlashcardBD — Concept Gain শিশুদের বই',
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: 'FlashcardBD',
      alternateName: ['flashcardbd.com', 'FlashcardBD.com'],
      inLanguage: 'bn-BD',
    },
    {
      '@type': 'Store',
      '@id': `${SITE.url}/#store`,
      name: 'FlashcardBD',
      url: SITE.url,
      telephone: SITE.phoneTel,
      description: DESCRIPTION,
      areaServed: 'BD',
      sameAs: [SITE.facebookPageUrl, SITE.facebookGroupUrl],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="bn" className={`${hind.variable} ${playfair.variable} ${fredoka.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
    </html>
  );
}
