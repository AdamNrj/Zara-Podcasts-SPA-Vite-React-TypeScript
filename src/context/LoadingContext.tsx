import React, { createContext, useContext, useMemo, useState } from "react";

interface Ctx {
  pending: number;
  start: () => void;
  done: () => void;
}
const LoadingCtx = createContext<Ctx | null>(null);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [pending, set] = useState(0);
  const value = useMemo(
    () => ({
      pending,
      start: () => set((p) => p + 1),
      done: () => set((p) => Math.max(0, p - 1)),
    }),
    [pending]
  );
  return <LoadingCtx.Provider value={value}>{children}</LoadingCtx.Provider>;
}

export function useLoading() {
  const ctx = useContext(LoadingCtx);
  if (!ctx) throw new Error("useLoading outside provider");
  return ctx;
}
