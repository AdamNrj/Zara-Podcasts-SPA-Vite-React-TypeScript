import { motion } from "framer-motion";
import { ArrowLeft, RefreshCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchPodcastDetail } from "../api/itunes";
import { Toast } from "../components/Toast";
import { isEpisode, isPodcast } from "../types/guards";
import type {
  Episode,
  ITunesLookupResponse,
  PodcastDetail as PodcastDetailModel,
} from "../types/itunes";

export default function PodcastDetail() {
  const { podcastId } = useParams();
  const [data, setData] = useState<ITunesLookupResponse | null>(null);
  const [toast, setToast] = useState({
    open: false,
    msg: "",
    retry: undefined as (() => void) | undefined,
  });

  const loadData = async () => {
    if (!podcastId) return;
    try {
      const res = await fetchPodcastDetail(podcastId);
      setData(res);
    } catch {
      setToast({
        open: true,
        msg: "Error al cargar el podcast.",
        retry: () => loadData(),
      });
    }
  };

  useEffect(() => {
    loadData();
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
  const episodes = results.filter(isEpisode) as Episode[];

  if (!podcast)
    return (
      <div className="detail-error">
        No se encontró información del podcast.
      </div>
    );

  const cover = podcast.artworkUrl600 ?? podcast.artworkUrl100 ?? "";
  const description =
    podcast.description ?? podcast.collectionExplicitness ?? "";

  return (
    <div className="podcast-detail">
      <motion.aside
        className="podcast-detail__sidebar"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <img
          src={cover}
          alt={podcast.collectionName}
          className="podcast-detail__cover"
        />
        <h2 className="podcast-detail__title">{podcast.collectionName}</h2>
        <p className="podcast-detail__artist">by {podcast.artistName}</p>
        <p className="podcast-detail__desc">{description}</p>
        <hr className="divider" />
        <Link
          to={`/`}
          className="btn-flat"
          style={{ width: "90%", justifyContent: "center" }}
        >
          <ArrowLeft size={16} /> Volver
        </Link>
      </motion.aside>
      <section className="podcast-detail__main">
        <div className="podcast-detail__controls">
          <button className="btn-flat" onClick={loadData}>
            <RefreshCcw size={16} />
            Actualizar
          </button>
        </div>

        <h3 className="podcast-detail__episodes-title">
          Episodios <span>({episodes.length})</span>
        </h3>

        <div className="table-wrapper">
          <table className="podcast-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Fecha</th>
                <th>Duración</th>
              </tr>
            </thead>
            <tbody>
              {episodes.map((ep) => (
                <tr key={ep.trackId}>
                  <td>
                    <Link to={`/podcast/${podcastId}/episode/${ep.trackId}`}>
                      {ep.trackName}
                    </Link>
                  </td>
                  <td>{new Date(ep.releaseDate).toLocaleDateString()}</td>
                  <td>{formatMs(ep.trackTimeMillis)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Toast
        open={toast.open}
        message={toast.msg}
        onClose={() => setToast({ open: false, msg: "", retry: undefined })}
        onRetry={toast.retry}
      />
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
