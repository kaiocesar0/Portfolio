"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Seta } from "./Seta";

/**
 * No celular, uma fileira que desliza com o dedo, com setas e contador. A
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
    <>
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
      <div className="mt-4 flex items-center gap-2 md:hidden">
        <Seta rotulo={`Anterior: ${item}`} onClick={() => ir(-1)} voltar />
        <Seta rotulo={`Próximo: ${item}`} onClick={() => ir(1)} />
        <span
          data-testid="contador"
          className="ml-2 font-mono text-[12.5px] text-texto-2"
        >
          {atual + 1} / {total}
        </span>
      </div>
    </>
  );
}
