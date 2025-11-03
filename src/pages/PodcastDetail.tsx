import React from "react";
import { Link, useParams } from "react-router-dom";
import { fetchPodcastDetail } from "../api/itunes";
import Sidebar from "../components/Sidebar";
import { Table, Td, Th, THead } from "../components/Table";
import { useLoading } from "../context/LoadingContext";
import { msToHMS, toDate } from "../lib/format";

export default function PodcastDetail() {
  const { podcastId = "" } = useParams();
  const { start, done } = useLoading();
  const [pod, setPod] = React.useState<any | null>(null);
  const [visibleEpisodes, setVisibleEpisodes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  // 👉 Primero intenta recuperar la info base desde el cache del Top 100
  React.useEffect(() => {
    try {
      const cachedTop = JSON.parse(
        localStorage.getItem("top100@podcasts") || "[]"
      );
      const found = cachedTop.find((p: any) => p.id === podcastId);
      if (found) {
        setPod({
          id: found.id,
          title: found.title,
          author: found.author,
          image: found.image,
          description: found.summary || "—",
          episodes: [],
        });
      }
    } catch {
      /* nada */
    }
  }, [podcastId]);

  // 👉 Luego trae los detalles y episodios de forma progresiva
  React.useEffect(() => {
    if (!podcastId) return;
    fetchPodcastDetail(podcastId, start, done)
      .then((data) => {
        // Si ya había datos básicos, actualiza con la descripción real
        setPod((prev) => ({
          ...prev,
          ...data,
          episodes: [],
        }));

        // Mostrar episodios de a 5 cada 200 ms
        let i = 0;
        const interval = setInterval(() => {
          i += 5;
          setVisibleEpisodes(data.episodes.slice(0, i));
          if (i >= data.episodes.length) {
            clearInterval(interval);
            setLoading(false);
          }
        }, 200);

        // Guardar “recientes”
        const recent = JSON.parse(
          localStorage.getItem("recent@podcasts") || "[]"
        );
        const exists = recent.find((r: any) => r.id === data.id);
        const updated = exists
          ? [exists, ...recent.filter((r: any) => r.id !== data.id)]
          : [{ id: data.id, title: data.title, image: data.image }, ...recent];
        localStorage.setItem(
          "recent@podcasts",
          JSON.stringify(updated.slice(0, 3))
        );
      })
      .catch((err) => {
        console.error("Error al obtener podcast:", err);
      });
  }, [podcastId]);

  if (!pod) {
    // mientras ni siquiera hay card base
    return (
      <div className="fullscreen-loader">
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
        <p className="small">Cargando detalles...</p>
      </div>
    );
  }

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
        <div className="card">
          <strong>
            Episodios:{" "}
            {loading
              ? "cargando..."
              : visibleEpisodes.length > 0
              ? visibleEpisodes.length
              : pod.episodes.length}
          </strong>
        </div>
        <div className="card">
          {visibleEpisodes.length === 0 && loading ? (
            <p className="small">Cargando episodios...</p>
          ) : (
            <Table>
              <THead>
                <Th>Título</Th>
                <Th>Fecha</Th>
                <Th>Duración</Th>
              </THead>
              <tbody>
                {visibleEpisodes.map((e: any) => (
                  <tr key={e.id}>
                    <Td>
                      <Link
                        className="link"
                        to={`/podcast/${pod.id}/episode/${encodeURIComponent(
                          e.id
                        )}`}
                      >
                        {e.title}
                      </Link>
                    </Td>
                    <Td>{toDate(e.date)}</Td>
                    <Td>{msToHMS(e.durationMs)}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </div>
      </section>
    </div>
  );
}
