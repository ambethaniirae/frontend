const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api/v1'
).replace(/\/$/, '');

/**
 * Fetches JSON from the Express backend with sensible Next.js revalidation.
 * Returns null if the backend is unavailable so callers can gracefully fall back
 * to development demo data without crashing SSR.
 */
export async function fetchFromApi(endpoint, { revalidate = 30 } = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      next: { revalidate },
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return null;
    }

    const payload = await response.json();
    if (!payload || payload.success === false) {
      return null;
    }

    return payload.data ?? null;
  } catch {
    return null;
  }
}

export function resolveContentWithPriority(backendData, demoData) {
  const hasRealContent = Array.isArray(backendData)
    ? backendData.length > 0
    : Boolean(backendData && typeof backendData === 'object' && Object.keys(backendData).length > 0);

  if (hasRealContent) {
    return {
      data: backendData,
      isDemoFallback: false,
    };
  }

  return {
    data: demoData,
    isDemoFallback: true,
  };
}
