"use client";

import type { ReactNode } from "react";
import type { TemaId } from "@/themes/ids";
import { hrefDoUniverso, useTrocarUniverso } from "@/themes/useTrocarUniverso";

type Props = {
  tema: TemaId;
  /** Nome acessível. Sem ele, o nome vem do conteúdo do link. */
  rotulo?: string;
  /** id do elemento que descreve o link. */
  descritoPor?: string;
  /** Quando é o universo atual, o link fica marcado e não troca nada. */
  atual?: boolean;
  className?: string;
  children: ReactNode;
};

/** Link que troca de universo (com JS no cliente; sem JS, pela rota /universo). */
export function LinkUniverso({
  tema,
  rotulo,
  atual = false,
  descritoPor,
  className,
  children,
}: Props) {
  const { trocar, destino } = useTrocarUniverso();
  return (
    <a
      href={hrefDoUniverso(tema)}
      aria-label={rotulo}
      aria-describedby={descritoPor}
      aria-current={atual ? "true" : undefined}
      aria-busy={destino === tema || undefined}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        if (!atual) trocar(tema);
      }}
    >
      {children}
    </a>
  );
}
