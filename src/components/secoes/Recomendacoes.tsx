"use client";

import { useId, useState } from "react";
import { perfil } from "@/content/perfil";
import { PESSOAS_QUE_RECOMENDAM, recomendacoes } from "@/content/recomendacoes";
import type { Organizacao, Recomendacao } from "@/content/types";
import { cn } from "@/lib/cn";
import { LinkExterno } from "../LinkExterno";
import { Icone } from "../ui/Icone";
import { Sigla } from "../ui/Sigla";

type Grupo = {
  empresa: Organizacao;
  itens: { recomendacao: Recomendacao; indice: number }[];
};

/** Agrupa por empresa, na ordem em que cada uma aparece na lista. */
function agrupar(lista: readonly Recomendacao[]): Grupo[] {
  const grupos: Grupo[] = [];
  lista.forEach((recomendacao, indice) => {
    let grupo = grupos.find(
      (g) => g.empresa.nome === recomendacao.empresa.nome,
    );
    if (!grupo) {
      grupo = { empresa: recomendacao.empresa, itens: [] };
      grupos.push(grupo);
    }
    grupo.itens.push({ recomendacao, indice });
  });
  return grupos;
}

const GRUPOS = agrupar(recomendacoes);

/**
 * Recomendações do LinkedIn: avatares agrupados por empresa à esquerda e a
 * recomendação escolhida à direita, com setas e contador.
 */
export function Recomendacoes() {
  const [atual, setAtual] = useState(0);
  const total = recomendacoes.length;
  const rec = recomendacoes[atual]!;
  const ir = (passo: number) => setAtual((i) => (i + passo + total) % total);

  return (
    <section
      id="recomendacoes"
      aria-labelledby="titulo-recomendacoes"
      className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 sm:pb-24"
    >
      <div className="mb-10 text-center">
        <h2
          id="titulo-recomendacoes"
          className="m-0 mb-2.5 titulo text-[clamp(34px,3.8vw,48px)]"
        >
          O que dizem sobre o meu trabalho
        </h2>
        <LinkExterno
          href={perfil.links.linkedin.href}
          className="inline-flex min-h-11 items-center gap-1.5 font-mono text-[13px] text-texto-2"
        >
          Ver todas no LinkedIn
          <Icone nome="externo" tamanho={14} />
        </LinkExterno>
      </div>
      <div className="grid items-start gap-8 md:grid-cols-[300px_minmax(0,1fr)] md:gap-12">
        <div className="flex flex-col gap-[22px] rounded-[18px] border border-linha bg-superficie p-[22px]">
          <span className="font-mono text-[13px] text-texto-2">
            {PESSOAS_QUE_RECOMENDAM} pessoas recomendam
          </span>
          {GRUPOS.map((g) => (
            <Empresa
              key={g.empresa.nome}
              grupo={g}
              atual={atual}
              ir={setAtual}
            />
          ))}
        </div>
        <figure className="relative m-0 pt-2 pl-10 sm:pl-14">
          <span
            aria-hidden="true"
            className="absolute -top-[18px] left-0 titulo text-[72px] leading-none text-destaque-2 sm:text-[96px]"
          >
            “
          </span>
          <div
            key={atual}
            aria-live="polite"
            className="motion-safe:animate-[aparecer_320ms_ease-out_both]"
          >
            <blockquote className="m-0 text-[clamp(19px,1.9vw,24px)] leading-relaxed">
              {rec.texto}
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3.5 border-t border-linha pt-5">
              <Foto recomendacao={rec} tamanho="size-[52px]" />
              <span className="flex min-w-0 flex-col gap-0.5">
                <strong>{rec.nome}</strong>
                <span className="font-mono text-[12.5px] text-texto-2">
                  {rec.detalhe}
                </span>
              </span>
            </figcaption>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <Seta
              rotulo="Recomendação anterior"
              onClick={() => ir(-1)}
              voltar
            />
            <Seta rotulo="Próxima recomendação" onClick={() => ir(1)} />
            <span
              data-testid="contador"
              className="ml-2 font-mono text-[12.5px] text-texto-2"
            >
              {atual + 1} / {total}
            </span>
          </div>
        </figure>
      </div>
    </section>
  );
}

function Empresa({
  grupo,
  atual,
  ir,
}: {
  grupo: Grupo;
  atual: number;
  ir: (indice: number) => void;
}) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className="flex flex-col gap-2.5">
      <span
        id={id}
        className="flex items-center gap-2 font-mono text-[12.5px] text-texto-2"
      >
        <Sigla
          organizacao={grupo.empresa}
          className="size-5 rounded-[5px] text-[10px]"
        />
        {grupo.empresa.nome}
      </span>
      <div className="flex flex-wrap gap-2">
        {grupo.itens.map(({ recomendacao, indice }, n) => {
          const ativo = indice === atual;
          return (
            <button
              key={indice}
              type="button"
              aria-pressed={ativo}
              onClick={() => ir(indice)}
              className={cn(
                "relative rounded-full border-2 p-0 transition-[box-shadow,border-color] motion-reduce:transition-none",
                ativo
                  ? "border-destaque shadow-[0_0_0_3px_color-mix(in_srgb,var(--c-destaque)_33%,transparent)]"
                  : "border-linha hover:border-texto-2",
              )}
            >
              <span className="sr-only">
                {`Ver recomendação ${n + 1} de ${grupo.empresa.nome}, por ${recomendacao.nome}`}
              </span>
              <Foto recomendacao={recomendacao} tamanho="size-10" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Foto de quem recomenda; sem ela, as iniciais. */
function Foto({
  recomendacao: r,
  tamanho,
}: {
  recomendacao: Recomendacao;
  tamanho: string;
}) {
  const partes = r.nome.split(" ");
  const iniciais = `${partes[0]![0]}${partes.at(-1)![0]}`;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-linha bg-fundo font-mono text-xs font-bold text-texto-2",
        tamanho,
      )}
    >
      {r.foto ? (
        // eslint-disable-next-line @next/next/no-img-element -- avatar pequeno, sem ganho do otimizador
        <img src={r.foto} alt="" className="size-full object-cover" />
      ) : (
        iniciais
      )}
    </span>
  );
}

function Seta({
  rotulo,
  onClick,
  voltar,
}: {
  rotulo: string;
  onClick: () => void;
  voltar?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center rounded-xl border border-linha bg-superficie text-texto transition-colors hover:border-texto-2 motion-reduce:transition-none"
    >
      <Icone
        nome="seta"
        tamanho={18}
        className={cn(voltar && "-scale-x-100")}
      />
    </button>
  );
}
