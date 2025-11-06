import { useContext } from "react";
import type { PodcastContextType } from "./PodcastContext";
import { PodcastContext } from "./PodcastContext";

export const usePodcasts = (): PodcastContextType => {
  const ctx = useContext(PodcastContext);
  if (!ctx) {
    throw new Error("usePodcasts debe usarse dentro de un <PodcastProvider>");
  }
  return ctx;
};
