import { useEffect, useState } from "react";
import { fetchTopPodcasts } from "../api/itunes";
import { getCache, setCache } from "../lib/cache";
import type { ITunesEntry } from "../types/itunes";
import { PodcastContext } from "./PodcastContext";

type Props = {
  children: React.ReactNode;
};

export const PodcastProvider = ({ children }: Props) => {
  const [podcasts, setPodcasts] = useState<ITunesEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPodcasts = async () => {
    try {
      setLoading(true);
      const cached = getCache<ITunesEntry[]>("podcasts");
      if (cached && cached.length) {
        console.info(`✅ Podcasts desde cache (${cached.length})`);
        setPodcasts(cached);
        return;
      }

      console.info("⏳ Descargando Top Podcasts...");
      const data = await fetchTopPodcasts();

      const entries = data?.feed?.entry ?? [];
      if (!entries.length) {
        console.warn("⚠️ No se encontraron podcasts en el feed.");
      }

      setPodcasts(entries);
      setCache("podcasts", entries, 24 * 60 * 60 * 1000);
    } catch (err) {
      console.error("❌ Error al cargar podcasts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPodcasts();
  }, []);

  return (
    <PodcastContext.Provider
      value={{
        podcasts,
        loading,
        refresh: loadPodcasts,
      }}
    >
      {children}
    </PodcastContext.Provider>
  );
};
