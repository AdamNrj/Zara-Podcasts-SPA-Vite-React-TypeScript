import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, RefreshCcw, X } from "lucide-react";

type Props = {
  open: boolean;
  message: string;
  onClose: () => void;
  onRetry?: () => void;
};

export const Toast = ({ open, message, onClose, onRetry }: Props) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className="toast"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.25 }}
        role="status"
        aria-live="polite"
      >
        <AlertTriangle size={18} style={{ color: "var(--accent)" }} />
        <span style={{ lineHeight: 1.35 }}>{message}</span>
        <div style={{ display: "flex", gap: 8, marginLeft: 8 }}>
          {onRetry && (
            <button
              className="btn"
              onClick={onRetry}
              aria-label="Reintentar acción"
            >
              <RefreshCcw size={14} /> Retry
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Cerrar notificación"
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: 4,
            }}
          >
            <X size={16} />
          </button>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
