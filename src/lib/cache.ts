interface CacheRecord<T> {
  value: T;
  expiry: number;
}

/**
 * @param key
 * @param value
 * @param ttl
 */
export function setCache<T>(key: string, value: T, ttl: number): void {
  const record: CacheRecord<T> = { value, expiry: Date.now() + ttl };
  localStorage.setItem(key, JSON.stringify(record));
}

/**
 * @param key
 * @returns
 */
export function getCache<T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;

  try {
    const record = JSON.parse(raw) as CacheRecord<T>;
    if (Date.now() > record.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return record.value;
  } catch {
    return null;
  }
}

export function clearCache(key: string): void {
  localStorage.removeItem(key);
}
