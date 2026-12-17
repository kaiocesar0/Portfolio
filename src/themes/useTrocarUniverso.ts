"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { cookieDoTema } from "./cookie";
import type { TemaId } from "./ids";

/**
 * Grava o cookie e pede ao servidor a página no novo tema, sem recarregar.
 * O <html data-theme> e a estrutura de cada seção chegam juntos na mesma
 * atualização, então a página nunca mostra metade de um tema.
 */
export function useTrocarUniverso() {
  const router = useRouter();
  const [trocando, iniciar] = useTransition();

  function trocar(tema: TemaId) {
    document.cookie = cookieDoTema(tema);
    iniciar(() => router.refresh());
  }

  return { trocar, trocando };
}

export function hrefDoUniverso(tema: TemaId) {
  return `/universo/${tema}`;
}
