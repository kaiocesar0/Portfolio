import type { ComponentProps } from "react";

export const NOVA_GUIA = "abre em nova guia";

/**
 * Link para fora do portfólio: abre em outra guia, para o visitante não
 * perder o portfólio. Quem usa leitor de tela ouve o aviso "(abre em nova
 * guia)"; visualmente nada muda.
 */
export function LinkExterno({
  children,
  ...props
}: ComponentProps<"a"> & { href: string }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> ({NOVA_GUIA})</span>
    </a>
  );
}
