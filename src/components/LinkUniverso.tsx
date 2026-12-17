"use client";

import type { ReactNode } from "react";
import type { TemaId } from "@/themes/ids";
import { hrefDoUniverso, useTrocarUniverso } from "@/themes/useTrocarUniverso";

type Props = {
  tema: TemaId;
  rotulo: string;
  className?: string;
  children: ReactNode;
};

/** Link que troca de universo (com JS no cliente; sem JS, pela rota /universo). */
export function LinkUniverso({ tema, rotulo, className, children }: Props) {
  const { trocar, trocando } = useTrocarUniverso();
  return (
    <a
      href={hrefDoUniverso(tema)}
      aria-label={rotulo}
      aria-busy={trocando || undefined}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        trocar(tema);
      }}
    >
      {children}
    </a>
  );
}
