import type { ITunesFeed, ITunesLookupResponse } from "../types/itunes";

async function withTimeout<T>(promise: Promise<T>, ms = 8000): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);

  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) =>
        ctrl.signal.addEventListener("abort", () =>
          reject(new Error("timeout"))
        )
      ),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

function stripBom(str: string): string {
  return str.replace(/^\uFEFF/, "");
}

async function fetchJSONThroughCors<T>(url: string): Promise<T> {
  const proxies = [
    (u: string) => u,
    (u: string) =>
      `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
    (u: string) =>
      `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`,
  ];

  for (const wrap of proxies) {
    const target = wrap(url);
    try {
      const res = await withTimeout(fetch(target, { cache: "no-cache" }), 9000);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (wrap === proxies[2]) {
        const raw = (await res.json()) as { contents?: string };
        if (!raw.contents) throw new Error("Respuesta vacía en fallback JSON");
        return JSON.parse(stripBom(raw.contents)) as T;
      }

      return (await res.json()) as T;
    } catch (err) {
      console.warn("⚠️ Falló intento:", target, err);
    }
  }

  throw new Error("❌ Todos los intentos de fetch fallaron.");
}

const TOP_100_URL =
  "https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json";

const lookupUrl = (id: string): string =>
  `https://itunes.apple.com/lookup?id=${id}&media=podcast&entity=podcastEpisode&limit=200`;

export async function fetchTopPodcasts(): Promise<ITunesFeed> {
  try {
    const data = await fetchJSONThroughCors<ITunesFeed>(TOP_100_URL);
    if (!data?.feed?.entry?.length) {
      console.warn("⚠️ El feed llegó vacío o malformado.");
    }
    return data;
  } catch (err) {
    console.error("❌ Error al cargar Top Podcasts:", err);
    throw err;
  }
}

export async function fetchPodcastDetail(
  podcastId: string
): Promise<ITunesLookupResponse> {
  try {
    const data = await fetchJSONThroughCors<ITunesLookupResponse>(
      lookupUrl(podcastId)
    );

    if (!data?.results?.length) {
      console.warn(`⚠️ El podcast ${podcastId} no devolvió resultados.`);
    }

    return data;
  } catch (err) {
    console.error(`❌ Error al cargar detalle del podcast ${podcastId}:`, err);
    throw err;
  }
}
