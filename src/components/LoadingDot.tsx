import { motion } from "framer-motion";

export const LoadingDot = () => {
  return (
    <div
      role="status"
      aria-label="Cargando contenido"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
        height: 48,
      }}
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "var(--accent)",
            display: "block",
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            y: [0, -6, 0],
          }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatDelay: 0.1,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </div>
  );
};

export default LoadingDot;
