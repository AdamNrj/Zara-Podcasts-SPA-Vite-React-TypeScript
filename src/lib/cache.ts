export function getWithTTL<T>(key: string, ttlMs: number): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: T };
    if (Date.now() - parsed.at > ttlMs) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

export function setWithTTL<T>(key: string, data: T) {
  const payload = JSON.stringify({ at: Date.now(), data });
  localStorage.setItem(key, payload);
}
