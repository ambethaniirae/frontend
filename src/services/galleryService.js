import { fetchFromApi, resolveContentWithPriority } from '@/lib/apiClient';
import { DEMO_GALLERY } from '@/constants/demoData';

export async function getGalleryItems({ featuredOnly = false } = {}) {
  const query = featuredOnly ? '/gallery?status=published&isFeatured=true' : '/gallery?status=published';
  const items = await fetchFromApi(query);
  const filteredBackend = Array.isArray(items) ? items.filter((item) => item.imageUrl) : null;
  const fallback = featuredOnly ? DEMO_GALLERY.filter((item) => item.isFeatured) : DEMO_GALLERY;
  return resolveContentWithPriority(filteredBackend, fallback);
}
