import { createContext } from "react";
import type { ITunesEntry } from "../types/itunes";

export interface PodcastContextType {
  podcasts: ITunesEntry[];
  loading: boolean;
  refresh: () => Promise<void>;
}

export const PodcastContext = createContext<PodcastContextType>({
  podcasts: [],
  loading: true,
  refresh: async () => {},
});
