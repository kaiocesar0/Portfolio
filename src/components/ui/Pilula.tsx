import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Etiqueta em mono, usada nas pílulas do topo e nas tags de stack. */
export function Pilula({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-linha bg-superficie px-2.5 py-1 font-mono text-xs text-texto-2",
        className,
      )}
    >
      {children}
    </span>
  );
}
