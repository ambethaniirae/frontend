import { fetchFromApi, resolveContentWithPriority } from '@/lib/apiClient';
import { DEMO_DEPOSIT_POLICY } from '@/constants/demoData';

export async function getDepositPolicyContent() {
  const items = await fetchFromApi('/deposit-policy?status=published');
  const firstPublished = Array.isArray(items) && items.length > 0 ? items[0] : null;
  return resolveContentWithPriority(firstPublished, DEMO_DEPOSIT_POLICY);
}
