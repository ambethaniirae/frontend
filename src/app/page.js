import { getHomepageContent } from '@/services/homepageService';
import { getGalleryItems } from '@/services/galleryService';
import { getRatesList } from '@/services/ratesService';

import HeroSection from '@/components/home/HeroSection';
import IntroductionSection from '@/components/home/IntroductionSection';
import FeaturedGallerySection from '@/components/home/FeaturedGallerySection';
import ProfileSummarySection from '@/components/home/ProfileSummarySection';
import FeaturedRatesSection from '@/components/home/FeaturedRatesSection';
import DepositPreviewSection from '@/components/home/DepositPreviewSection';
import ContactSection from '@/components/home/ContactSection';

export const metadata = {
  title: 'Home',
};

export default async function HomePage() {
  const [homepageRes, galleryRes, ratesRes] = await Promise.all([
    getHomepageContent(),
    getGalleryItems({ featuredOnly: true }),
    getRatesList(),
  ]);

  const homepage = homepageRes.data;
  const featuredGallery = galleryRes.data;
  const rates = ratesRes.data;

  const order = homepage.sectionsOrder || [
    'hero',
    'introduction',
    'featuredGallery',
    'profileSummary',
    'featuredRates',
    'depositPreview',
    'contact',
  ];
  const visibility = homepage.sectionVisibility || {};

  const renderSection = (key) => {
    if (visibility[key] === false) return null;

    switch (key) {
      case 'hero':
        return <HeroSection key={key} homepage={homepage} />;
      case 'introduction':
        return <IntroductionSection key={key} introduction={homepage.introduction} />;
      case 'featuredGallery':
        return <FeaturedGallerySection key={key} items={featuredGallery} />;
      case 'profileSummary':
        return <ProfileSummarySection key={key} profileSummary={homepage.profileSummary} />;
      case 'featuredRates':
        return <FeaturedRatesSection key={key} rates={rates} />;
      case 'depositPreview':
        return <DepositPreviewSection key={key} depositPreview={homepage.depositPreview} />;
      case 'contact':
        return <ContactSection key={key} contact={homepage.contactSection} />;
      default:
        return null;
    }
  };

  return <div>{order.map((sectionKey) => renderSection(sectionKey))}</div>;
}
