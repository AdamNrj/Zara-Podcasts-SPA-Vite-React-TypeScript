import {
  AlertTriangle,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

type Props = {
  image?: string;
  src?: string;
  title: string;
  artist?: string;
  podcastId?: string;
  episodeId?: string;
  onClose?: () => void;
};

export const VinylPlayer = ({
  image,
  src,
  title,
  artist,
  podcastId,
  episodeId,
  onClose,
}: Props) => {
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(0);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const navigate = useNavigate();

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const audio = useMemo(() => {
    if (!src) return null;
    const a = new Audio(src);
    a.preload = "metadata";
    return a;
  }, [src]);

  useEffect(() => {
    if (!audio) return;
    audioRef.current = audio;

    const update = () => setPos(audio.currentTime);
    const loaded = () => setDur(audio.duration || 0);
    const onPlay = () => setLoading(false);
    const onEnd = () => setPlaying(false);
    const onErr = () => setErr("No se pudo reproducir el audio.");

    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", loaded);
    audio.addEventListener("canplay", onPlay);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("error", onErr);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("loadedmetadata", loaded);
      audio.removeEventListener("canplay", onPlay);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("error", onErr);
    };
  }, [audio]);

  const toggle = async () => {
    if (!audio) return;
    setErr(null);
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        setLoading(true);
        await audio.play();
        setPlaying(true);
      }
    } catch {
      setErr("El navegador bloqueó la reproducción o la fuente falló.");
    }
  };

  const handleExpand = () => {
    if (podcastId) {
      if (episodeId) navigate(`/podcast/${podcastId}/episode/${episodeId}`);
      else navigate(`/podcast/${podcastId}`);
    }
  };

  return (
    <div className="vinyl-player">
      {err && (
        <div
          className="toast"
          role="alert"
          style={{ position: "static", marginBottom: 12 }}
        >
          <AlertTriangle size={16} />
          <span style={{ fontSize: 14 }}>{err}</span>
          {src && (
            <button className="btn" onClick={toggle}>
              <RotateCcw size={14} /> Reintentar
            </button>
          )}
        </div>
      )}

      <div className="vinyl-container">
        <div
          className={`vinyl-disc ${playing ? "spin" : ""}`}
          onClick={handleExpand}
        >
          {image ? (
            <img src={image} alt={title} />
          ) : (
            <div className="skel" aria-hidden="true" />
          )}
          <div className="vinyl__shine" />
        </div>

        <div className="player-meta">
          <h3 className="player-title">{title}</h3>
          {artist && <p className="player-artist">{artist}</p>}

          <div className="controls">
            <button
              className={`btn ${!playing ? "btn-primary" : ""}`}
              onClick={toggle}
              disabled={loading || !src}
            >
              {loading ? (
                <Loader2 className="spin-icon" size={16} />
              ) : playing ? (
                <Pause size={16} />
              ) : (
                <Play size={16} />
              )}
            </button>
            <span className="time">
              {format(pos)} / {format(dur)}
            </span>
          </div>

          <input
            className="progress"
            type="range"
            min={0}
            max={Math.max(1, dur)}
            value={pos}
            onChange={(e) => {
              if (audio) audio.currentTime = Number(e.target.value);
            }}
            disabled={!src}
          />
        </div>

        {onClose && (
          <button
            className="vinyl-close"
            onClick={onClose}
            aria-label="Cerrar reproductor"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

function format(sec: number): string {
  if (!isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}
