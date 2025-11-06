import { useEffect, useRef, useState } from "react";
import { PlayerContext } from "./PlayerContext";

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState<{
    src: string;
    title: string;
    artist?: string;
    img?: string;
  } | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [visible, setVisible] = useState(false);

  const play = (src: string, title: string, artist?: string, img?: string) => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }

    const a = audioRef.current;
    if (a.src !== src) {
      a.src = src;
    }

    a.play().catch(() => {});
    setPlaying(true);
    setCurrent({ src, title, artist, img });
    setVisible(true);
  };

  const pause = () => {
    audioRef.current?.pause();
    setPlaying(false);
  };

  const close = () => {
    pause();
    setVisible(false);
    setCurrent(null);
  };

  const seek = (time: number) => {
    if (audioRef.current) audioRef.current.currentTime = time;
  };

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    const updateProgress = () => {
      setProgress(a.currentTime);
      setDuration(a.duration || 0);
    };

    const handleEnd = () => setPlaying(false);

    a.addEventListener("timeupdate", updateProgress);
    a.addEventListener("ended", handleEnd);

    return () => {
      a.removeEventListener("timeupdate", updateProgress);
      a.removeEventListener("ended", handleEnd);
    };
  }, [audioRef.current]);

  return (
    <PlayerContext.Provider
      value={{
        play,
        pause,
        close,
        seek,
        playing,
        current,
        progress,
        duration,
        visible,
      }}
    >
      {children}
      <audio ref={audioRef} hidden />
    </PlayerContext.Provider>
  );
};
