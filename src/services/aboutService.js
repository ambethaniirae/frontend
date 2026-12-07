import { fetchFromApi, resolveContentWithPriority } from '@/lib/apiClient';
import { DEMO_ABOUT } from '@/constants/demoData';

export async function getAboutContent() {
  const items = await fetchFromApi('/about?status=published');
  const firstPublished = Array.isArray(items) && items.length > 0 ? items[0] : null;
  return resolveContentWithPriority(firstPublished, DEMO_ABOUT);
}
