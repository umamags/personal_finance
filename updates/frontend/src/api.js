const API_BASE = import.meta.env.VITE_API_BASE ?? '';

export async function fetchSite() {
  const res = await fetch(`${API_BASE}/api/site`);
  if (!res.ok) throw new Error(`API returned ${res.status}`);
  const body = await res.json();
  return body.data;
}
