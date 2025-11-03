import { getWithTTL, setWithTTL } from "../lib/cache";

const ONE_DAY = 24 * 60 * 60 * 1000;
const TOP_KEY = "top100@podcasts";

// allorigins raw endpoint to bypass CORS
function proxy(url: string) {
  const encoded = encodeURIComponent(url);
  return `https://api.allorigins.win/raw?url=${encoded}`;
}

export interface TopPodcastItem {
  id: string;
  title: string;
  author: string;
  image: string;
  summary: string;
}

export interface EpisodeItem {
  id: string;
  title: string;
  date: string;
  durationMs?: number;
  description?: string;
  audio?: string;
}

export interface PodcastDetail {
  id: string;
  title: string;
  author: string;
  description?: string;
  image: string;
  episodes: EpisodeItem[];
}

export async function fetchTop100(
  start: () => void,
  done: () => void
): Promise<TopPodcastItem[]> {
  const cached = getWithTTL<TopPodcastItem[]>(TOP_KEY, ONE_DAY);
  if (cached) return cached;
  try {
    start();
    const url = proxy(
      "https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json"
    );
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const items: TopPodcastItem[] = data.feed.entry.map((e: any) => ({
      id: e.id.attributes["im:id"],
      title: e["im:name"].label,
      author: e["im:artist"].label,
      image: e["im:image"]?.[2]?.label || e["im:image"]?.[0]?.label,
      summary: e.summary?.label ?? "",
    }));
    setWithTTL(TOP_KEY, items);
    return items;
  } finally {
    done();
  }
}

export async function fetchPodcastDetail(
  podcastId: string,
  start: () => void,
  done: () => void
): Promise<PodcastDetail> {
  const KEY = `podcast:${podcastId}`;
  const cached = getWithTTL<PodcastDetail>(KEY, ONE_DAY);
  if (cached) return cached;

  try {
    start();
    const url = proxy(
      `https://itunes.apple.com/lookup?id=${podcastId}&media=podcast&entity=podcastEpisode&limit=200`
    );
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();

    const [pod] = json.results;
    const episodes: EpisodeItem[] = json.results
      .filter((r: any) => r.wrapperType === "podcastEpisode")
      .map((r: any) => ({
        id: String(
          r.trackId ?? r.collectionId ?? r.trackGuid ?? r.trackViewUrl
        ),
        title: r.trackName,
        date: r.releaseDate,
        durationMs: r.trackTimeMillis,
        description: r.description || r.shortDescription || r.longDescription,
        audio: r.episodeUrl || r.previewUrl,
      }));

    const detail: PodcastDetail = {
      id: String(pod.collectionId),
      title: pod.collectionName,
      author: pod.artistName,
      description: pod.description || pod.collectionExplicitness,
      image: pod.artworkUrl600 || pod.artworkUrl100,
      episodes,
    };

    setWithTTL(KEY, detail);
    return detail;
  } finally {
    done();
  }
}
