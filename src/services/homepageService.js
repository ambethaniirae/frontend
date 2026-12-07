import { fetchFromApi, resolveContentWithPriority } from '@/lib/apiClient';
import { DEMO_HOMEPAGE } from '@/constants/demoData';

export async function getHomepageContent() {
  const published = await fetchFromApi('/homepage/published');
  return resolveContentWithPriority(published, DEMO_HOMEPAGE);
}
