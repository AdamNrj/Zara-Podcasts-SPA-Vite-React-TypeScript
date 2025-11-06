import { Pause, Play, RotateCcw, SkipForward, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePlayer } from "../context/usePlayer";

export const MiniPlayer = () => {
  const {
    playing,
    pause,
    play,
    current,
    close,
    visible,
    progress,
    duration,
    seek,
  } = usePlayer();

  const [speed, setSpeed] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  const togglePlay = () => {
    if (!current?.src) return;
    if (playing) pause();
    else play(current.src, current.title, current.artist, current.img);
  };

  const toggleSpeed = () => {
    const newSpeed = speed === 1 ? 2 : 1;
    setSpeed(newSpeed);
    const audio = document.querySelector("audio");
    if (audio) audio.playbackRate = newSpeed;
  };

  const handleSeek = (clientX: number) => {
    if (!barRef.current || !duration) return;
    const rect = barRef.current.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    seek(ratio * duration);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleSeek(e.clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) handleSeek(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const move = (e: MouseEvent) => handleMouseMove(e);
    const up = () => handleMouseUp();
    if (isDragging) {
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
    }
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [isDragging]);

  if (!current || !visible) return null;

  const progressPercent =
    duration > 0 ? Math.min(100, (progress / duration) * 100) : 0;

  return (
    <div className="mini-player enhanced">
      <div className="mini-player__info">
        <img
          src={current.img || ""}
          alt={current.title}
          className="mini-player__cover"
        />
        <div className="mini-player__meta">
          <strong>{current.title}</strong>
          <span>{current.artist}</span>
        </div>
      </div>

      <div className="mini-player__controls">
        <button
          className="mini-player__btn"
          onClick={() => seek(0)}
          aria-label="Reiniciar"
        >
          <RotateCcw size={18} />
        </button>

        <button
          className="mini-player__btn"
          onClick={togglePlay}
          aria-label={playing ? "Pausar" : "Reproducir"}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>

        <button
          className={`mini-player__btn ${speed === 2 ? "active" : ""}`}
          onClick={toggleSpeed}
          aria-label="Cambiar velocidad"
        >
          <SkipForward size={18} />
          <span className="speed-label">{speed}x</span>
        </button>

        <button
          className="mini-player__btn close"
          onClick={close}
          aria-label="Cerrar"
        >
          <X size={18} />
        </button>
      </div>

      <div
        ref={barRef}
        className="progress-container"
        onMouseDown={handleMouseDown}
      >
        <div
          className="progress-bar"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};

export default MiniPlayer;
