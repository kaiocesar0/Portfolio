import type { CSSProperties } from "react";
import { numeros, perfil } from "@/content";
import type { TemaId } from "@/themes/ids";
import { Faixa } from "../decor/Faixa";
import { Ondas } from "../decor/sutil/Ondas";
import { BotaoCopiar } from "../ui/BotaoCopiar";
import { Icone } from "../ui/Icone";
import { Imagem } from "../ui/Imagem";
import { Ornamento } from "../ui/Ornamento";
import { Talvez } from "../ui/Pendente";
import { Pilula } from "../ui/Pilula";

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
          <Retrato tema={tema} />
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

/**
 * Retrato com o selo "Aberto a conversas". No Sutil, a foto fica num arco
 * sobre as ondas do calçadão do Rio, com o sol no canto. Nos outros
 * universos, a foto se funde ao fundo da página.
 */
function Retrato({ tema }: { tema: TemaId }) {
  const sutil = tema === "sutil";
  return (
    <div
      data-testid="retrato"
      className="relative aspect-[16/11] entrada overflow-hidden rounded-[20px] border border-linha bg-superficie"
      style={{
        ...atraso(120),
        background: sutil
          ? undefined
          : "radial-gradient(120% 90% at 75% 40%, color-mix(in srgb, var(--c-destaque-2) 33%, transparent) 0%, var(--c-superficie) 70%)",
      }}
    >
      {sutil ? (
        <>
          <Ondas className="absolute inset-0" />
          <div
            aria-hidden="true"
            data-decor="sol"
            className="absolute -top-10 -right-[30px] size-[150px] rounded-full bg-(--sutil-sol)"
          />
          <div className="absolute top-[12%] right-[30%] bottom-0 left-[10%] overflow-hidden rounded-t-[18px] border-[10px] border-b-0 border-white bg-white">
            <Imagem
              imagem={perfil.foto}
              sizes="(min-width: 1024px) 330px, 60vw"
              className="object-[center_22%]"
              prioridade
            />
          </div>
        </>
      ) : (
        <>
          <div className="absolute inset-y-0 right-[6%] w-[58%] [mask-image:linear-gradient(90deg,transparent,#000_38%,#000_86%,transparent)]">
            <Imagem
              imagem={perfil.foto}
              sizes="(min-width: 1024px) 320px, 58vw"
              className="object-[center_22%]"
              prioridade
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, var(--c-fundo) 0%, color-mix(in srgb, var(--c-fundo) 80%, transparent) 18%, transparent 48%), linear-gradient(0deg, var(--c-fundo) 0%, transparent 30%)",
            }}
          />
        </>
      )}
      <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-2 rounded-full border border-linha bg-superficie px-3 py-[7px] font-mono text-[12.5px] font-bold text-texto shadow-[0_4px_14px_rgba(0,0,0,.12)]">
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-[#22c55e] motion-safe:animate-[pulso_1.8s_ease-out_infinite]"
        />
        {perfil.disponibilidade}
      </span>
    </div>
  );
}
