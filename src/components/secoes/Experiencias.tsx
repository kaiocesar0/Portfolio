import { experiencias } from "@/content";
import type { Experiencia } from "@/content";
import type { TemaId } from "@/themes/ids";
import { cn } from "@/lib/cn";
import { Ponte } from "../decor/sutil/Ponte";
import { Pilula } from "../ui/Pilula";

/**
 * Linha do tempo vertical numerada. Cada experiência é um <details> com o
 * interruptor "Mais detalhes"; a primeira começa aberta. No Sutil, a seção
 * inteira fica no azul de Floripa, aberta pela ponte Hercílio Luz.
 */
export function Experiencias({ tema }: { tema: TemaId }) {
  const sutil = tema === "sutil";
  return (
    <div className={cn(sutil && "bg-(--sutil-sc)")}>
      {sutil && <Ponte />}
      <section
        id="experiencia"
        aria-labelledby="titulo-experiencia"
        className="mx-auto max-w-[1000px] px-5 pt-2 pb-20 sm:px-8 sm:pb-[104px]"
      >
        <h2
          id="titulo-experiencia"
          className={cn(
            "m-0 mb-8 titulo text-[clamp(34px,3.8vw,48px)]",
            sutil && "text-(--sutil-sc-texto)",
          )}
        >
          Minhas experiências
        </h2>
        <ol className="relative m-0 list-none p-0">
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-5 bottom-10 left-[19px] w-0.5 sm:left-[35px]",
              sutil
                ? "bg-white/40"
                : "bg-[linear-gradient(var(--c-destaque),var(--c-linha))]",
            )}
          />
          {experiencias.map((e, i) => (
            <Item key={e.organizacao.nome} experiencia={e} indice={i} />
          ))}
        </ol>
      </section>
    </div>
  );
}

function Item({
  experiencia: e,
  indice,
}: {
  experiencia: Experiencia;
  indice: number;
}) {
  const primeiro = indice === 0;
  return (
    <li className="relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 pb-7 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-x-5">
      <span
        aria-hidden="true"
        className={cn(
          "relative z-[1] inline-flex size-10 items-center justify-center rounded-full border-2 bg-superficie font-mono text-[13px] font-bold text-texto sm:ml-2",
          primeiro ? "border-destaque" : "border-linha",
        )}
      >
        {String(indice + 1).padStart(2, "0")}
      </span>
      <details
        open={primeiro}
        className="group min-w-0 rounded-[18px] border border-linha bg-superficie px-5 py-5 sm:px-6 sm:py-[22px]"
      >
        <summary className="grid grid-cols-1 items-start gap-x-4 gap-y-1.5 sm:grid-cols-[minmax(0,1fr)_auto]">
          <span className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex size-[34px] shrink-0 items-center justify-center rounded-[9px] font-mono text-[13px] font-bold",
                e.organizacao.cor
                  ? "text-white"
                  : "bg-destaque text-sobre-destaque",
              )}
              style={
                e.organizacao.cor
                  ? { background: e.organizacao.cor }
                  : undefined
              }
            >
              {e.organizacao.sigla}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="titulo text-[19px] leading-[1.2] tracking-normal sm:text-[22px]">
                {e.organizacao.nome}
              </span>
              <span className="text-[15px] font-semibold text-destaque">
                {e.cargo}
              </span>
            </span>
          </span>
          <span className="inline-flex min-h-11 items-center gap-2.5 font-mono text-[12.5px] text-texto-2">
            <span
              aria-hidden="true"
              className="relative inline-block h-5 w-[34px] rounded-full bg-linha transition-colors group-open:bg-destaque motion-reduce:transition-none"
            >
              <span className="absolute top-0.5 left-0.5 size-4 rounded-full bg-superficie shadow-[0_1px_3px_rgba(0,0,0,.25)] transition-transform group-open:translate-x-3.5 motion-reduce:transition-none" />
            </span>
            Mais detalhes
          </span>
          <span className="font-mono text-[12.5px] text-texto-2 sm:col-span-2">
            {e.periodo}
          </span>
        </summary>
        <p className="m-0 mt-3.5 text-[17px] leading-[1.55]">{e.resumo}</p>
        <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0">
          {e.itens.map((item) => (
            <li
              key={item.texto}
              className="flex gap-2.5 text-[15.5px] leading-[1.55] text-texto-2"
            >
              <span
                aria-hidden="true"
                className="mt-[9px] size-1.5 shrink-0 rounded-[2px] bg-destaque"
              />
              <span>
                {item.destaque && (
                  <strong className="font-bold text-texto">
                    {item.destaque}
                  </strong>
                )}
                {item.destaque && ": "}
                {item.texto}
              </span>
            </li>
          ))}
        </ul>
        {e.tags.length > 0 && (
          <ul
            aria-label="Tecnologias"
            className="m-0 mt-3.5 flex list-none flex-wrap gap-1.5 p-0"
          >
            {e.tags.map((t) => (
              <li key={t}>
                <Pilula className="bg-fundo">{t}</Pilula>
              </li>
            ))}
          </ul>
        )}
      </details>
    </li>
  );
}
