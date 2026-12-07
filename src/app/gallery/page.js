import { getGalleryItems } from '@/services/galleryService';
import SectionHeader from '@/components/shared/SectionHeader';
import GalleryClient from '@/components/gallery/GalleryClient';

export const metadata = {
  title: 'Gallery',
  description: 'Curated editorial photography and portrait collections.',
};

export default async function GalleryPage() {
  const { data: items } = await getGalleryItems();

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
      <SectionHeader
        eyebrow="Photography"
        title="Editorial Gallery"
        subtitle="Select any photograph to view in full detail."
      />

      <div className="mt-14">
        <GalleryClient items={items} />
      </div>
    </section>
  );
}
