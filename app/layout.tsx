import type { Metadata } from 'next';
import { Roboto, Roboto_Condensed } from 'next/font/google';
import './globals.css';

const roboto = Roboto({ variable: '--font-roboto', subsets: ['latin'], display: 'swap' });
const robotoCondensed = Roboto_Condensed({ variable: '--font-roboto-condensed', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://captiveaire-region-73.boyens-james.chatgpt.site'),
  title: 'CaptiveAire Region 73 | Commercial HVAC & Ventilation',
  description: 'Contact the CaptiveAire Region 73 team for commercial HVAC, ventilation, application engineering, equipment selection, and project support.',
  icons: { icon: '/caslogo.svg' },
  openGraph: { title: 'CaptiveAire — Region 73', description: 'Commercial HVAC & Ventilation Solutions', type: 'website', images: [{ url: '/og.png', width: 1536, height: 1024, alt: 'CaptiveAire Region 73 — Commercial HVAC & Ventilation Solutions' }] },
  twitter: { card: 'summary_large_image', title: 'CaptiveAire — Region 73', description: 'Commercial HVAC & Ventilation Solutions', images: ['/og.png'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${roboto.variable} ${robotoCondensed.variable}`}>{children}</body></html>;
}
