import { fetchFromApi, resolveContentWithPriority } from '@/lib/apiClient';
import { DEMO_RATES } from '@/constants/demoData';

export async function getRatesList() {
  const items = await fetchFromApi('/rates?status=published&isVisible=true');
  return resolveContentWithPriority(items, DEMO_RATES);
}
