"use client";

import { useEffect, useState, type RefObject } from "react";
import { cn } from "@/lib/cn";
import { Icone } from "./Icone";
import { Seta } from "./Seta";

/**
 * Controles de um carrossel que troca sozinho: setas, contador, a barrinha de
 * tempo e o botão de pausar. Quando a barrinha enche, chama `aoAcabar`.
 *
 * O tempo é a própria animação da barrinha (`.barra`, em `globals.css`), que
 * recomeça a cada troca. Ela para com o botão de pausar, com a `regiao` fora
 * do meio da tela, com o dedo sobre ela e, dentro de um `.troca-auto`, com o
 * foco do teclado ou o mouse sobre um `.troca-leitura`. Com menos movimento
 * não há animação, então nada troca sozinho.
 */
export function Controles({
  rotulos,
  atual,
  total,
  duracao,
  regiao,
  ir,
  aoAcabar,
  className,
}: {
  rotulos: { anterior: string; proximo: string };
  atual: number;
  total: number;
  /** Tempo até a troca, em ms. */
  duracao: number;
  regiao: RefObject<HTMLElement | null>;
  ir: (passo: number) => void;
  aoAcabar: () => void;
  className?: string;
}) {
  const [pausado, setPausado] = useState(false);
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
    <div className={cn("flex items-center gap-2", className)}>
      <Seta rotulo={rotulos.anterior} onClick={() => ir(-1)} voltar />
      <Seta rotulo={rotulos.proximo} onClick={() => ir(1)} />
      <span
        data-testid="contador"
        className="mx-2 shrink-0 font-mono text-[12.5px] text-texto-2"
      >
        {atual + 1} / {total}
      </span>
      <span
        aria-hidden="true"
        className="h-[3px] max-w-60 flex-1 overflow-hidden rounded-full bg-linha motion-reduce:hidden"
      >
        <span
          key={atual}
          data-testid="barra"
          data-parada={pausado || !visivel || tocando}
          onAnimationEnd={aoAcabar}
          style={{ animationDuration: `${duracao}ms` }}
          className="barra block h-full rounded-full bg-destaque"
        />
      </span>
      <button
        type="button"
        data-pausar
        aria-label={pausado ? "Retomar a troca" : "Pausar a troca"}
        onClick={() => setPausado((p) => !p)}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-texto-2 transition-colors hover:text-texto motion-reduce:hidden"
      >
        <Icone nome={pausado ? "play" : "pausa"} tamanho={18} />
      </button>
    </div>
  );
}
