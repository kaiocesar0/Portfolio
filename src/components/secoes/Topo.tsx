import type { CSSProperties } from "react";
import { numeros, perfil } from "@/content";
import type { TemaId } from "@/themes/ids";
import { Faixa } from "../decor/Faixa";
import { BotaoCopiar } from "../ui/BotaoCopiar";
import { Icone } from "../ui/Icone";
import { Ornamento } from "../ui/Ornamento";
import { Talvez } from "../ui/Pendente";
import { Pilula } from "../ui/Pilula";
import { Retrato } from "./Retrato";

const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as CSSProperties;

export function Topo({ tema }: { tema: TemaId }) {
  return (
    <>
      <section
        id="topo"
        aria-labelledby="titulo-topo"
        className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-[88px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
      >
        <div className="flex min-w-0 flex-col gap-[22px]">
          <ul className="m-0 flex entrada list-none flex-wrap gap-2 p-0">
            {perfil.pilulas.map((p) => (
              <li key={p.texto}>
                <Pilula className="px-3 py-1.5 text-[12.5px]">
                  <Icone nome={p.icone} tamanho={14} />
                  {p.texto}
                </Pilula>
              </li>
            ))}
          </ul>
          <h1
            id="titulo-topo"
            className="m-0 entrada titulo text-[clamp(52px,6.2vw,84px)] leading-[.96] tracking-[-0.04em]"
            style={atraso(60)}
          >
            {perfil.nome}
          </h1>
          <p
            className="m-0 -mt-2.5 entrada font-mono text-sm text-texto-2"
            style={atraso(120)}
          >
            {perfil.apelido}
          </p>
          <p
            className="m-0 entrada text-[21px] leading-[1.45] font-semibold"
            style={atraso(180)}
          >
            {perfil.cargo}
          </p>
          <p
            className="m-0 max-w-[54ch] entrada text-[17px] leading-[1.65] text-texto-2"
            style={atraso(220)}
          >
            {perfil.texto}
          </p>
          <ul
            aria-label="Como trabalho"
            className="m-0 mt-1 grid max-w-[540px] entrada list-none grid-cols-2 gap-x-5 gap-y-3 p-0"
            style={atraso(260)}
          >
            {perfil.principios.map((p) => (
              <li
                key={p.texto}
                className="flex items-center gap-2.5 text-[15px]"
              >
                <span className="inline-flex size-[30px] shrink-0 items-center justify-center rounded-lg border border-linha bg-superficie text-destaque">
                  <Icone nome={p.icone} />
                </span>
                {p.texto}
              </li>
            ))}
          </ul>
          <div
            className="flex entrada flex-wrap gap-3 pt-2"
            style={atraso(300)}
          >
            <a
              href="#recomendacoes"
              className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-xl bg-texto px-[22px] font-bold text-superficie no-underline"
            >
              <Icone nome="balao" tamanho={18} />
              Ver recomendações
              <Icone
                nome="seta-baixo"
                className="transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
              />
            </a>
            <BotaoCopiar
              texto={perfil.links.email.endereco}
              iconeAntes
              className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-linha bg-superficie px-5 font-bold text-texto"
            >
              Copiar e-mail
            </BotaoCopiar>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <Retrato tema={tema} atraso={atraso(120)} />
          <ul
            aria-label="Em números"
            className="m-0 grid list-none grid-cols-2 gap-3 p-0"
          >
            {numeros.map((n, i) => (
              <li
                key={n.rotulo}
                className="flex entrada"
                style={atraso(200 + i * 70)}
              >
                <a
                  href={`#${n.ancora}`}
                  className="relative flex min-h-[118px] w-full flex-col justify-between gap-[18px] overflow-hidden rounded-2xl border border-linha bg-[linear-gradient(135deg,var(--c-superficie),var(--c-fundo))] px-5 py-[18px] text-texto no-underline transition-[translate,border-color] hover:-translate-y-0.5 hover:border-destaque motion-reduce:transition-none"
                >
                  <span className="titulo text-[40px] leading-none tracking-normal">
                    <Talvez valor={n.valor}>{(v) => v}</Talvez>
                  </span>
                  <span className="font-mono text-[12.5px] text-texto-2">
                    {n.rotulo}
                  </span>
                  <Ornamento
                    nome={n.ornamento}
                    className="absolute -right-3.5 -bottom-[18px] opacity-[.16]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {tema !== "sutil" && (
        <div className="mx-auto -mt-10 mb-14 max-w-[1240px] px-5 sm:px-8">
          <Faixa className="h-1.5" />
        </div>
      )}
    </>
  );
}
