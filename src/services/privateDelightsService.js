import { fetchFromApi, resolveContentWithPriority } from '@/lib/apiClient';
import { DEMO_PRIVATE_DELIGHTS } from '@/constants/demoData';

export async function getPrivateDelightsContent() {
  const items = await fetchFromApi('/private-delights-profile?status=published');
  const firstPublished = Array.isArray(items) && items.length > 0 ? items[0] : null;
  return resolveContentWithPriority(firstPublished, DEMO_PRIVATE_DELIGHTS);
}
