import type { CSSProperties } from "react";
import { perfil } from "@/content";
import { cn } from "@/lib/cn";
import type { TemaId } from "@/themes/ids";
import { CafeComLeite } from "../decor/lote/CafeComLeite";
import { GraosSoltos, Teia } from "../decor/multiverso/Teia";
import { FundoDaOficina, JANELA, Moldura } from "../decor/oficina/Moldura";
import { Ondas } from "../decor/sutil/Ondas";
import { Imagem } from "../ui/Imagem";
import { TAMANHOS_DO_RETRATO } from "./tamanhosDoRetrato";

/** Medida do desenho (640 x 440, a mesma proporção do quadro) em %. */
const px = (v: number) => `${((v / 640) * 100).toFixed(3)}%`;
const py = (v: number) => `${((v / 440) * 100).toFixed(3)}%`;

/** Onde o recorte (1000 x 1250) entra no desenho, pela largura. */
function encaixe(x: number, y: number, largura: number): CSSProperties {
  return {
    left: px(x),
    top: py(y),
    width: px(largura),
    height: py(largura * 1.25),
  };
}

/**
 * Retrato com o selo de disponibilidade. O enquadramento é o mesmo nos
 * quatro universos; o personagem e a arte em volta são de cada um:
 * calçadão, café com leite, moldura de latão e, no Multiverso, o ombro
 * virando poeira diante da teia.
 */
export function Retrato({
  tema,
  atraso,
}: {
  tema: TemaId;
  atraso: CSSProperties;
}) {
  return (
    <div
      data-testid="retrato"
      className="[container-type:inline-size] relative aspect-[16/11] entrada overflow-hidden rounded-[20px] border border-linha bg-superficie"
      style={atraso}
    >
      {ARTES[tema]()}
      <span
        className={cn(
          "absolute inline-flex items-center gap-2 rounded-full border border-linha bg-superficie px-3 py-[7px] font-mono text-[12.5px] font-bold whitespace-nowrap text-texto shadow-[0_4px_14px_rgba(0,0,0,.12)]",
          // Na moldura da Oficina o selo é a placa, centrado.
          tema === "oficina"
            ? "bottom-1 left-1/2 -translate-x-1/2 sm:bottom-3.5"
            : "right-3.5 bottom-3.5",
        )}
      >
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-[#22c55e] motion-safe:animate-[pulso_1.8s_ease-out_infinite]"
        />
        {perfil.disponibilidade}
      </span>
    </div>
  );
}

const ARTES: Record<TemaId, () => React.ReactNode> = {
  sutil: () => (
    <>
      <Ondas className="absolute inset-0" />
      <div
        aria-hidden="true"
        data-decor="sol"
        className="absolute -top-10 -right-[30px] size-[150px] rounded-full bg-(--sutil-sol)"
      />
      <div className="absolute top-[12%] right-[32%] bottom-0 left-[10%] overflow-hidden rounded-t-[18px] border-[10px] border-b-0 border-white bg-[linear-gradient(180deg,#bfe0f5,#5fa3cf)]">
        <Imagem
          imagem={perfil.retratos.sutil}
          sizes={TAMANHOS_DO_RETRATO.sutil}
          className="top-[4%]! object-top"
          prioridade
        />
      </div>
    </>
  ),
  lote: () => (
    <>
      <CafeComLeite className="absolute inset-0" />
      {/* Etiqueta da saca, com a costura; o cabelo passa por cima da borda. */}
      <div
        aria-hidden="true"
        className="absolute rounded-t-[3.3cqw] border-[1.84cqw] border-b-0 border-[#fdf6e6] bg-[linear-gradient(180deg,#e9cf9a,#c8934f)] shadow-[0_10px_30px_rgba(28,15,7,.45)]"
        style={{ left: px(62), right: px(640 - 402), top: py(84), bottom: 0 }}
      >
        <div className="absolute inset-[1.3cqw] bottom-0 rounded-t-[1.5cqw] border-2 border-b-0 border-dashed border-[#7d1a13]/60" />
      </div>
      <div
        className="absolute"
        style={{ ...encaixe(66, 62, 332), clipPath: "inset(0 2.4% 0 2.4%)" }}
      >
        <Imagem
          imagem={perfil.retratos.lote}
          sizes={TAMANHOS_DO_RETRATO.lote}
          prioridade
        />
      </div>
    </>
  ),
  oficina: () => {
    const { x, y, largura, altura, chanfro: c } = JANELA;
    const pontos = [
      [x + c, y],
      [x + largura - c, y],
      [x + largura, y + c],
      [x + largura, y + altura - c],
      [x + largura - c, y + altura],
      [x + c, y + altura],
      [x, y + altura - c],
      [x, y + c],
    ].map(([a, b]) => `${px(a!)} ${py(b!)}`);
    return (
      <>
        <FundoDaOficina className="absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{ clipPath: `polygon(${pontos.join(",")})` }}
        >
          <div className="absolute" style={encaixe(166, 62, 308)}>
            <Imagem
              imagem={perfil.retratos.oficina}
              sizes={TAMANHOS_DO_RETRATO.oficina}
              prioridade
            />
          </div>
        </div>
        <Moldura className="absolute inset-0" />
      </>
    );
  },
  multiverso: () => (
    <>
      <Teia className="absolute inset-0" />
      <Imagem
        imagem={perfil.retratos.multiverso}
        sizes={TAMANHOS_DO_RETRATO.multiverso}
        prioridade
      />
      <GraosSoltos className="absolute inset-0" />
    </>
  ),
};
