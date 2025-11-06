import { motion } from "framer-motion";
import type { ITunesEntry } from "../types/itunes";

type Props = {
  podcast: ITunesEntry;
  onClick?: () => void;
  img?: string;
  title?: string;
  artist?: string;
};

export const PodcastCard = ({
  podcast,
  onClick,
  img,
  title,
  artist,
}: Props) => {
  const id =
    podcast?.id?.attributes?.["im:id"] ??
    podcast?.id?.label ??
    podcast?.["im:id"] ??
    "";

  const cover =
    img ??
    podcast?.["im:image"]?.[2]?.label ??
    podcast?.["im:image"]?.[1]?.label ??
    podcast?.["im:image"]?.[0]?.label ??
    "";

  const name = title ?? podcast?.["im:name"]?.label ?? "Sin título";
  const author = artist ?? podcast?.["im:artist"]?.label ?? "Autor desconocido";

  return (
    <motion.article
      layoutId={`img-${id}`}
      className="podcast-card"
      whileHover={{ scale: 1.04, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      role="button"
      aria-label={`Ver detalles de ${name}`}
    >
      <div className="podcast-card__art">
        {cover ? (
          <img src={cover} alt={name} loading="lazy" />
        ) : (
          <div className="skel" aria-hidden="true" />
        )}
      </div>
      <div className="podcast-card__meta">
        <h3 className="podcast-card__title" title={name}>
          {name}
        </h3>
        <p className="podcast-card__artist" title={author}>
          {author}
        </p>
      </div>
    </motion.article>
  );
};
