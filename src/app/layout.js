import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AgeGateModal from '@/components/shared/AgeGateModal';
import { getHomepageContent } from '@/services/homepageService';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Ayah Bella — Editorial Portfolio & Private Arrangements',
    template: '%s | Ayah Bella',
  },
  description:
    'An intimate editorial sanctuary celebrating timeless elegance, warmth, and refined companionship.',
  openGraph: {
    title: 'Ayah Bella — Editorial Portfolio',
    description:
      'An intimate editorial sanctuary celebrating timeless elegance, warmth, and refined companionship.',
    type: 'website',
  },
};

export default async function RootLayout({ children }) {
  const { data: homepage } = await getHomepageContent();
  const brandName = homepage?.brandName || 'Ayah Bella';

  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#faf8f5] text-[#1c1917] antialiased">
        <AgeGateModal brandName={brandName} />
        <Header brandName={brandName} />
        <main className="flex-1">{children}</main>
        <Footer brandName={brandName} footer={homepage?.footer} />
      </body>
    </html>
  );
}
