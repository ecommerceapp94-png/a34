export const delay = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export async function mockFetch<T>(producer: () => T, latencyMs = 650): Promise<T> {
  await delay(latencyMs);
  return producer();
}

export async function mockPaginate<T>(
  all: T[],
  page: number,
  pageSize: number,
  latencyMs = 500,
): Promise<{ items: T[]; page: number; pageSize: number; total: number; hasMore: boolean }> {
  await delay(latencyMs);
  const start = page * pageSize;
  const end = start + pageSize;
  const items = all.slice(start, end);
  return { items, page, pageSize, total: all.length, hasMore: end < all.length };
}
