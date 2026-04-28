const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function supabaseFetch<T = Record<string, unknown>>(
  table: string,
  filters?: string
): Promise<T[]> {
  let url = `${SUPABASE_URL}/rest/v1/${table}`;
  if (filters) url += `?${filters}`;

  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
    },
    next: { revalidate: 300 }, // cache for 5 minutes
  });

  if (!res.ok) return [];
  const text = await res.text();
  return text ? JSON.parse(text) : [];
}
