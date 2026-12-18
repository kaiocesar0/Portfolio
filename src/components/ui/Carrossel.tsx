"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Controles } from "./Controles";

/** Tempo de cada item antes de passar ao próximo. */
const DURACAO_MS = 7000;

/**
 * No celular, uma fileira que desliza com o dedo ou sozinha, com setas,
 * contador e barrinha de tempo. A
 * partir de `md`, vira a grade definida em `className`. Sem JavaScript, a
 * fileira continua deslizando.
 *
 * O trilho é `relative` para conter os textos só de leitor de tela: sem
 * isso, eles alargam a página.
 */
export function Carrossel({
  item,
  total,
  className,
  children,
}: {
  /** Nome de um item, no singular e minúsculo: "projeto". */
  item: string;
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
  const ir = (delta: number) => {
    const el = trilho.current;
    if (el)
      el.scrollTo({ left: ((atual + delta + total) % total) * passo(el) });
  };

  return (
    <div className="troca-auto">
      <div
        ref={trilho}
        onScroll={aoRolar}
        data-testid="trilho"
        className={cn(
          "relative -mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-3 overflow-x-auto px-5 motion-safe:scroll-smooth sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        {children}
      </div>
      <Controles
        rotulos={{ anterior: `Anterior: ${item}`, proximo: `Próximo: ${item}` }}
        atual={atual}
        total={total}
        duracao={DURACAO_MS}
        regiao={trilho}
        ir={ir}
        aoAcabar={() => ir(1)}
        className="mt-4 md:hidden"
      />
    </div>
  );
}
