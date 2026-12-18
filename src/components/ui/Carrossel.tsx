"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { BarraDeTempo } from "./BarraDeTempo";

/** Tempo de cada item antes de passar ao próximo. */
const DURACAO_MS = 7000;

/**
 * No celular, uma fileira que desliza com o dedo, ou sozinha quando a
 * barrinha de tempo acaba. A partir de `md`, vira a grade definida em
 * `className`. Sem JavaScript, a fileira continua deslizando.
 *
 * O trilho é `relative` para conter os textos só de leitor de tela: sem
 * isso, eles alargam a página.
 */
export function Carrossel({
  total,
  className,
  children,
}: {
  total: number;
  className?: string;
  children: ReactNode;
}) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);

  /** Distância entre o começo de um item e o do seguinte. */
  const passo = (el: HTMLElement) => {
    const [a, b] = el.children as unknown as HTMLElement[];
    return a && b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
  };
  const aoRolar = () => {
    const el = trilho.current;
    if (el)
      setAtual(Math.min(total - 1, Math.round(el.scrollLeft / passo(el))));
  };
  const avancar = () => {
    const el = trilho.current;
    if (el) el.scrollTo({ left: ((atual + 1) % total) * passo(el) });
  };

  return (
    <div className="troca-auto">
      <div
        ref={trilho}
        onScroll={aoRolar}
        data-testid="trilho"
        data-atual={atual}
        className={cn(
          "relative -mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-3 overflow-x-auto px-5 motion-safe:scroll-smooth sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        {children}
      </div>
      <div className="mx-auto mt-5 w-1/2 md:hidden">
        <BarraDeTempo
          volta={atual}
          duracao={DURACAO_MS}
          regiao={trilho}
          aoAcabar={avancar}
        />
      </div>
    </div>
  );
}
