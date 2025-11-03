import React from "react";
import { useParams } from "react-router-dom";
import { fetchPodcastDetail } from "../api/itunes";
import Sidebar from "../components/Sidebar";
import { useLoading } from "../context/LoadingContext";

export default function EpisodeDetail() {
  const { podcastId = "", episodeId = "" } = useParams();
  const { start, done } = useLoading();
  const [pod, setPod] = React.useState<any | null>(null);

  React.useEffect(() => {
    fetchPodcastDetail(podcastId, start, done)
      .then(setPod)
      .catch((err) => console.error(err));
  }, [podcastId]);

  if (!pod) return null;
  const ep = pod.episodes.find(
    (e: any) => String(e.id) === decodeURIComponent(episodeId)
  );
  if (!ep) return <p>Capítulo no encontrado.</p>;

  return (
    <div className="grid" style={{ gridTemplateColumns: "320px 1fr" }}>
      <Sidebar
        id={pod.id}
        image={pod.image}
        title={pod.title}
        author={pod.author}
        description={pod.description}
        linkable
      />
      <section className="vstack" style={{ gap: "1rem" }}>
        <div className="card vstack" style={{ gap: ".5rem" }}>
          <h2 style={{ margin: "0 0 .25rem 0" }}>{ep.title}</h2>
          {/* Descripciones pueden traer HTML y debe renderizarse */}
          {ep.description ? (
            <div
              className="small"
              dangerouslySetInnerHTML={{ __html: ep.description }}
            />
          ) : (
            <p className="small">Sin descripción.</p>
          )}
          {ep.audio && (
            <audio className="audio" controls src={ep.audio} preload="none" />
          )}
        </div>
      </section>
    </div>
  );
}
