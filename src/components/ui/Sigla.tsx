import type { Organizacao } from "@/content";
import { cn } from "@/lib/cn";

/**
 * Selo da organização: a sigla na cor da marca dela, ou no destaque do
 * universo quando ela não tem cor própria. Decorativo: o nome vem ao lado.
 */
export function Sigla({
  organizacao,
  className,
}: {
  organizacao: Organizacao;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-mono font-bold",
        organizacao.cor ? "text-white" : "bg-destaque text-sobre-destaque",
        className,
      )}
      style={organizacao.cor ? { background: organizacao.cor } : undefined}
    >
      {organizacao.sigla}
    </span>
  );
}
