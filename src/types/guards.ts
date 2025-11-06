import type { Episode, PodcastDetail } from "./itunes";

export function isEpisode(r: PodcastDetail | Episode): r is Episode {
  return (r as Episode).trackId !== undefined;
}

export function isPodcast(r: PodcastDetail | Episode): r is PodcastDetail {
  return (r as PodcastDetail).collectionId !== undefined;
}
