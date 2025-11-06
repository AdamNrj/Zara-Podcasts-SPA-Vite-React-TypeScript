import { Search } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { PodcastCard } from "../components/PodcastCard";
import { SelectOverlay } from "../components/SelectOverlay";
import { Toast } from "../components/Toast";
import { usePodcasts } from "../context";
import type { ITunesEntry } from "../types/itunes";

function normalize(str: string) {
  return str
    ?.toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim();
}

export default function Home() {
  const { podcasts, loading } = usePodcasts();

  const [search, setSearch] = useState(
    () => localStorage.getItem("lastSearch") || ""
  );

  const deferred = useDeferredValue(search);

  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState({
    open: false,
    msg: "",
    retry: undefined as (() => void) | undefined,
  });

  const filtered = useMemo(() => {
    const q = normalize(deferred);
    if (!q) return [...podcasts];
    return podcasts.filter((p) => {
      const title = normalize(p["im:name"]?.label ?? "");
      const author = normalize(p["im:artist"]?.label ?? "");
      return title.includes(q) || author.includes(q);
    });
  }, [podcasts, deferred]);

  useEffect(() => {
    localStorage.setItem("lastSearch", search);
  }, [search]);

  return (
    <div className="home">
      <div className="search-bar search-bar--lg">
        <Search size={18} className="search-bar__icon" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar podcasts…"
          aria-label="Buscar podcasts"
        />
      </div>

      {loading && (
        <div className="cards-grid">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="card-skel" />
          ))}
        </div>
      )}

      {!loading && (
        <>
          <div className="cards-grid cards-grid--stable">
            {filtered.map((p: ITunesEntry) => {
              const id = p.id.attributes["im:id"];
              const title = p["im:name"].label;
              const artist = p["im:artist"].label;
              const img =
                p["im:image"]?.[2]?.label ??
                p["im:image"]?.[1]?.label ??
                p["im:image"]?.[0]?.label ??
                "";

              return (
                <PodcastCard
                  key={id}
                  podcast={p}
                  onClick={() => setOpenId(id)}
                  img={img}
                  title={title}
                  artist={artist}
                />
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="empty-message">
              No encontramos resultados para “{search}”.
            </div>
          )}
        </>
      )}

      {/* Overlay de selección */}
      <SelectOverlay
        openId={openId}
        onClose={() => setOpenId(null)}
        onError={(msg, retry) => setToast({ open: true, msg, retry })}
        podcasts={podcasts}
      />

      {/* Toast de error */}
      <Toast
        open={toast.open}
        message={toast.msg}
        onClose={() => setToast({ open: false, msg: "", retry: undefined })}
        onRetry={toast.retry}
      />
    </div>
  );
}
