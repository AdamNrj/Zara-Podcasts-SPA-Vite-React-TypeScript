export interface PodcastDetail {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl600: string;
  artworkUrl100?: string;
  description?: string;
  collectionExplicitness?: string;
  primaryGenreName?: string;
}

export interface Episode {
  trackId: number;
  trackName: string;
  description?: string;
  shortDescription?: string;
  longDescription?: string;
  episodeUrl?: string;
  previewUrl?: string;
  releaseDate: string;
  trackTimeMillis?: number;
  wrapperType?: "podcastEpisode";
}

export interface ITunesImage {
  label: string;
  attributes: { height: string };
}

export interface ITunesAuthor {
  name: { label: string };
  uri: { label: string };
}

export interface ITunesCategory {
  attributes: {
    "im:id": string;
    term: string;
    scheme: string;
    label: string;
  };
}

export interface ITunesEntry {
  id: {
    label: string;
    attributes: {
      "im:id": string;
    };
  };
  title: { label: string };
  summary: { label: string };
  "im:name": { label: string };
  "im:artist": { label: string };
  "im:image": { label: string }[];
  [key: string]: unknown;
}

export interface ITunesFeed {
  feed: {
    author: ITunesAuthor;
    entry: ITunesEntry[];
  };
}

export interface ITunesLookupResponse {
  resultCount: number;
  results: Array<PodcastDetail | Episode>;
}
