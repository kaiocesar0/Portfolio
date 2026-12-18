"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Barrinha que vai esvaziando; no fim, chama `aoAcabar`, que passa para o
 * próximo item.
 *
 * O tempo é a própria animação (`.barra`, em `globals.css`), que recomeça
 * quando `volta` muda. Ela para com a `regiao` fora do meio da tela, com o
 * dedo sobre ela e, dentro de um `.troca-auto`, com o foco do teclado ou com
 * o mouse sobre um `.troca-leitura`. Com menos movimento não há animação,
 * então nada troca sozinho.
 */
export function BarraDeTempo({
  volta,
  duracao,
  regiao,
  aoAcabar,
}: {
  volta: number;
  /** Tempo até a troca, em ms. */
  duracao: number;
  regiao: RefObject<HTMLElement | null>;
  aoAcabar: () => void;
}) {
  const [visivel, setVisivel] = useState(false);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const el = regiao.current;
    if (!el) return;
    const observador = new IntersectionObserver(
      ([entrada]) => setVisivel(entrada!.isIntersecting),
      { rootMargin: "-25% 0px" },
    );
    observador.observe(el);
    const aoTocar = (e: TouchEvent) => setTocando(e.touches.length > 0);
    const eventos = ["touchstart", "touchend", "touchcancel"] as const;
    for (const nome of eventos)
      el.addEventListener(nome, aoTocar, { passive: true });
    return () => {
      observador.disconnect();
      for (const nome of eventos) el.removeEventListener(nome, aoTocar);
    };
  }, [regiao]);

  return (
    <span
      aria-hidden="true"
      className="block h-[3px] overflow-hidden rounded-full bg-linha motion-reduce:hidden"
    >
      <span
        key={volta}
        data-testid="barra"
        data-parada={!visivel || tocando}
        onAnimationEnd={aoAcabar}
        style={{ animationDuration: `${duracao}ms` }}
        className="barra block h-full rounded-full bg-destaque"
      />
    </span>
  );
}
