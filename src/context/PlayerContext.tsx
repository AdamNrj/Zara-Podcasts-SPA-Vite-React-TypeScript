import { createContext } from "react";

export type PlayerContextType = {
  play: (src: string, title: string, artist?: string, img?: string) => void;
  pause: () => void;
  close: () => void;
  seek: (time: number) => void;
  playing: boolean;
  current: {
    src: string;
    title: string;
    artist?: string;
    img?: string;
  } | null;
  progress: number;
  duration: number;
  visible: boolean;
};

export const PlayerContext = createContext<PlayerContextType>({
  play: () => {},
  pause: () => {},
  close: () => {},
  seek: () => {},
  playing: false,
  current: null,
  progress: 0,
  duration: 0,
  visible: false,
});
