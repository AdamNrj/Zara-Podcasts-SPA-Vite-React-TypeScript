import { motion } from "framer-motion";
import { ArrowLeft, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchPodcastDetail } from "../api/itunes";
import { usePlayer } from "../context/usePlayer";
import { isEpisode, isPodcast } from "../types/guards";
import type {
  Episode,
  ITunesLookupResponse,
  PodcastDetail as PodcastDetailModel,
} from "../types/itunes";

export default function EpisodeDetail() {
  const { podcastId, episodeId } = useParams();
  const [data, setData] = useState<ITunesLookupResponse | null>(null);
  const { play, pause, playing, current } = usePlayer();

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!podcastId) return;
      try {
        const res = await fetchPodcastDetail(podcastId);
        if (mounted) setData(res);
      } catch {
        console.warn("Error al cargar episodio");
      }
    };
    void load();
    return () => {
      mounted = false;
    };
  }, [podcastId]);

  if (!data)
    return (
      <div className="detail-loading">
        <div
          className="skel"
          style={{ width: 200, height: 200, borderRadius: 16 }}
        />
      </div>
    );

  const results = data.results;
  const podcast = results.find(isPodcast) as PodcastDetailModel | undefined;
  const episode = results.find(
    (r) => isEpisode(r) && String(r.trackId) === episodeId
  ) as Episode | undefined;

  if (!podcast || !episode) {
    return <div className="detail-error">No encontramos el episodio.</div>;
  }

  const image = podcast.artworkUrl600 || podcast.artworkUrl100 || "";
  const audio = episode.episodeUrl || episode.previewUrl || "";
  const isPlaying = playing && current?.src === audio;

  return (
    <div className="episode-detail">
      <motion.aside
        className="episode-sidebar"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <img
          src={image}
          alt={podcast.collectionName}
          className="episode-cover"
        />
        <h2 className="episode-title">{podcast.collectionName}</h2>
        <p className="episode-artist">by {podcast.artistName}</p>
        <hr className="divider" />
        <Link
          to={`/podcast/${podcastId}`}
          className="btn-flat"
          style={{ width: "90%", justifyContent: "center" }}
        >
          <ArrowLeft size={16} /> Volver al podcast
        </Link>
      </motion.aside>
      <section className="episode-main">
        <motion.div
          className="episode-player"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="vinyl-wrapper">
            <motion.div
              className={`vinyl-disc ${isPlaying ? "spin" : ""}`}
              whileTap={{ scale: 0.96 }}
            >
              <img src={image} alt={episode.trackName} />
              <div className="vinyl__shine" />
            </motion.div>
          </div>

          <div className="player-info">
            <h3>{episode.trackName}</h3>
            <p className="muted">
              {new Date(episode.releaseDate).toLocaleString()} ·{" "}
              {formatMs(episode.trackTimeMillis)}
            </p>
            <div className="player-controls">
              {isPlaying ? (
                <button className="btn-flat" onClick={pause}>
                  <Pause size={16} /> Pausar
                </button>
              ) : (
                <button
                  className="btn-flat"
                  onClick={() =>
                    play(audio, episode.trackName, podcast.artistName, image)
                  }
                >
                  <Play size={16} /> Reproducir
                </button>
              )}
            </div>
          </div>
        </motion.div>

        <article
          className="episode-description"
          dangerouslySetInnerHTML={{
            __html:
              episode.description ||
              episode.shortDescription ||
              episode.longDescription ||
              "",
          }}
        />
      </section>
    </div>
  );
}

function formatMs(n?: number) {
  if (!n) return "—";
  const m = Math.floor(n / 60000);
  const s = Math.floor((n % 60000) / 1000)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}
