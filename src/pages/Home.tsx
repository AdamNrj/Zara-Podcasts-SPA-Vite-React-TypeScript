import React from "react";
import { Link } from "react-router-dom";
import { fetchTop100 } from "../api/itunes";
import PodcastCard from "../components/PodcastCard";
import { useLoading } from "../context/LoadingContext";

export default function Home() {
  const { start, done } = useLoading();
  const [all, setAll] = React.useState<any[]>([]);
  const [visible, setVisible] = React.useState<any[]>([]);
  const [q, setQ] = React.useState("");
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      try {
        start();
        const data = await fetchTop100(start, done);
        setAll(data);
        setVisible([]);
        setLoading(true);

        let i = 0;
        const interval = setInterval(() => {
          i += 8;
          setVisible((prev) => data.slice(0, i));
          if (i >= data.length) {
            clearInterval(interval);
            setLoading(false);
          }
        }, 200);
      } catch (err) {
        console.error(err);
      } finally {
        done();
      }
    })();
  }, []);

  const recent = React.useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("recent@podcasts") || "[]");
    } catch {
      return [];
    }
  }, []);

  const filtered = React.useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return visible;
    return visible.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.author.toLowerCase().includes(query)
    );
  }, [visible, q]);

  // 👉 este return puede ir después de todos los hooks
  if (loading && visible.length === 0) {
    return (
      <div className="fullscreen-loader">
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
        <p className="small">Cargando podcasts...</p>
      </div>
    );
  }

  return (
    <div className="vstack" style={{ gap: "1.5rem" }}>
      <div
        className="hstack"
        style={{ justifyContent: "flex-end", gap: "1rem" }}
      >
        <span className="badge">{filtered.length}</span>
        <input
          className="input"
          placeholder="Filtrar podcasts..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {recent.length > 0 && (
        <div className="vstack" style={{ gap: ".5rem" }}>
          <strong>Últimos vistos</strong>
          <div className="hstack" style={{ overflowX: "auto", gap: "1rem" }}>
            {recent.map((r: any) => (
              <Link
                key={r.id}
                to={`/podcast/${r.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <img
                  src={r.image}
                  alt={r.title}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid #e6e6e6",
                  }}
                />
                <p className="small" style={{ textAlign: "center", width: 80 }}>
                  {r.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="grid cards" style={{ marginTop: "1rem" }}>
        {filtered.map((p) => (
          <div key={p.id}>
            <PodcastCard
              id={p.id}
              image={p.image}
              title={p.title}
              author={p.author}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
