import { motion, type HTMLMotionProps } from "framer-motion";
import type React from "react";
import { useState } from "react";

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "onDrag"> &
  HTMLMotionProps<"img"> & {
    className?: string;
  };

export const ImgWithSkeleton = ({ className, style, ...rest }: Props) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`card-hero__img-wrap ${className ?? ""}`}>
      {!loaded && <div className="skel" aria-hidden="true" />}
      {rest.src ? (
        <motion.img
          {...rest}
          className="card-hero__img"
          onLoad={() => setLoaded(true)}
          initial={{ scale: 1.02, opacity: 0 }}
          animate={{ scale: 1, opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ ...(style || {}), pointerEvents: "none" }}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="skel" aria-hidden="true" />
      )}
    </div>
  );
};
