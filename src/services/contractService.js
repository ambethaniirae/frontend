import { fetchFromApi, resolveContentWithPriority } from '@/lib/apiClient';
import { DEMO_CONTRACT } from '@/constants/demoData';

export async function getContractContent() {
  const items = await fetchFromApi('/contract?status=published');
  const firstPublished = Array.isArray(items) && items.length > 0 ? items[0] : null;
  return resolveContentWithPriority(firstPublished, DEMO_CONTRACT);
}
