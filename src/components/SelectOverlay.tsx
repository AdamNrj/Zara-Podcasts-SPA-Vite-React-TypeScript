import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { fetchPodcastDetail } from "../api/itunes";
import type { ITunesEntry } from "../types/itunes";

type Props = {
  openId: string | null;
  onClose: () => void;
  onError: (msg: string, retry: () => void) => void;
  podcasts?: ITunesEntry[];
};

export const SelectOverlay = ({
  openId,
  onClose,
  onError,
  podcasts = [],
}: Props) => {
  const navigate = useNavigate();

  const selected = useMemo(
    () => podcasts.find((p) => p.id?.attributes?.["im:id"] === openId),
    [podcasts, openId]
  );

  const img =
    selected?.["im:image"]?.[2]?.label ??
    selected?.["im:image"]?.[1]?.label ??
    selected?.["im:image"]?.[0]?.label ??
    "";

  // Prefetch silencioso
  useEffect(() => {
    let alive = true;
    const run = async () => {
      if (!openId) return;
      try {
        await fetchPodcastDetail(openId);
      } catch {
        if (!alive) return;
        onError("No pudimos preparar el detalle.", () => run());
      }
    };
    void run();
    return () => {
      alive = false;
    };
  }, [openId, onError]);

  return (
    <AnimatePresence>
      {openId && (
        <>
          <motion.div
            className="glass-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          {img ? (
            <motion.img
              key={openId}
              layoutId={`img-${openId}`}
              src={img}
              alt={selected?.["im:name"]?.label || ""}
              className="overlay-image"
              initial={{ opacity: 0.95, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 250, damping: 28 }}
              onAnimationComplete={() => navigate(`/podcast/${openId}`)}
            />
          ) : (
            <motion.div
              key={openId}
              className="overlay-placeholder"
              layoutId={`img-${openId}`}
              initial={{ opacity: 0.9, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 250, damping: 28 }}
              onAnimationComplete={() => navigate(`/podcast/${openId}`)}
            />
          )}
        </>
      )}
    </AnimatePresence>
  );
};
