import { cn } from "@/lib/cn";

/**
 * Faixa com as cores dos lugares e do café: texto, azulejo, destaque,
 * pôr do sol, café torrado e destaque 2.
 */
export function Faixa({ className }: { className?: string }) {
  const cores = [
    "var(--c-texto)",
    "#1d4fa3",
    "var(--c-destaque)",
    "#ff7a3d",
    "#6b3f24",
    "var(--c-destaque-2)",
  ];
  return (
    <div aria-hidden="true" className={cn("flex", className)}>
      {cores.map((cor) => (
        <span key={cor} className="flex-1" style={{ background: cor }} />
      ))}
    </div>
  );
}
