import type { CSSProperties, ReactNode } from "react";
import { universosTexto } from "@/content";
import type { TemaId } from "@/themes/ids";
import { ORDEM, registro } from "@/themes/registry";
import { LinkUniverso } from "../LinkUniverso";

/** Visual de cada quadro: as cores e a fonte do universo que ele mostra. */
const quadros: Record<
  TemaId,
  { fundo: string; texto: string; nome: CSSProperties; motivo: ReactNode }
> = {
  lote: {
    fundo: "#c8a46e",
    texto: "#2a1a0f",
    nome: {
      fontFamily: "var(--ff-saira), sans-serif",
      fontSize: "clamp(64px, 14vw, 196px)",
      textTransform: "uppercase",
      ["--fzm" as string]: "12vw",
    },
    motivo: (
      <svg viewBox="0 0 120 120" width="64" height="64">
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="#7d1a13"
          strokeWidth="5"
        />
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke="#7d1a13"
          strokeWidth="2"
        />
        <text
          x="60"
          y="56"
          textAnchor="middle"
          fontFamily="var(--ff-saira)"
          fontSize="18"
          fill="#7d1a13"
        >
          LOTE
        </text>
        <text
          x="60"
          y="78"
          textAnchor="middle"
          fontFamily="var(--ff-saira)"
          fontSize="14"
          fill="#7d1a13"
        >
          SC · 2026
        </text>
      </svg>
    ),
  },
  sutil: {
    fundo: "#ffffff",
    texto: "#0d0d0d",
    nome: {
      fontFamily: "var(--ff-unbounded), sans-serif",
      fontWeight: 800,
      fontSize: "clamp(48px, 10.2vw, 140px)",
      ["--fzm" as string]: "8.4vw",
    },
    motivo: (
      <svg viewBox="0 0 180 120" width="96" height="64">
        <defs>
          <pattern
            id="fatia-onda"
            width="60"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M-15 11 Q0 3 15 11 T45 11 T75 11"
              fill="none"
              stroke="#0d0d0d"
              strokeWidth="9"
            />
          </pattern>
        </defs>
        <rect x="0" y="10" width="180" height="44" fill="url(#fatia-onda)" />
        <g fill="#1d4fa3">
          <rect
            x="0"
            y="66"
            width="44"
            height="44"
            fill="#f5f7fb"
            stroke="#c9d6ee"
          />
          <path d="M22 75 L35 88 L22 101 L9 88 Z" />
          <rect
            x="46"
            y="66"
            width="44"
            height="44"
            fill="#f5f7fb"
            stroke="#c9d6ee"
          />
          <path d="M68 75 L81 88 L68 101 L55 88 Z" />
        </g>
        <g fill="none" stroke="#0f5f73" strokeWidth="3">
          <path d="M100 110 L100 64 M150 110 L150 64 M92 92 Q125 70 160 92" />
          <line x1="92" y1="100" x2="176" y2="100" />
        </g>
      </svg>
    ),
  },
  oficina: {
    fundo: "#10202a",
    texto: "#efe3cf",
    nome: {
      fontFamily: "var(--ff-marcellus), serif",
      fontSize: "clamp(64px, 14.4vw, 204px)",
      ["--fzm" as string]: "12.2vw",
    },
    motivo: (
      <svg viewBox="0 0 120 120" width="64" height="64">
        <g fill="none" stroke="#d4a24c" strokeWidth="3">
          <circle cx="60" cy="60" r="30" />
          <circle cx="60" cy="60" r="10" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((g) => (
            <rect
              key={g}
              x="56"
              y="14"
              width="8"
              height="14"
              transform={`rotate(${g} 60 60)`}
            />
          ))}
        </g>
      </svg>
    ),
  },
  multiverso: {
    fundo: "#140a26",
    texto: "#f6f0ff",
    nome: {
      fontFamily: "var(--ff-unbounded), sans-serif",
      fontWeight: 900,
      fontSize: "clamp(46px, 9.4vw, 130px)",
      textShadow: "-2px 0 0 rgba(51,214,232,.6), 2px 0 0 rgba(232,56,79,.65)",
      ["--fzm" as string]: "7.8vw",
    },
    motivo: (
      <svg viewBox="0 0 180 120" width="96" height="64">
        <rect x="20" y="30" width="34" height="90" fill="#2b1146" />
        <rect x="62" y="10" width="40" height="110" fill="#3a1857" />
        <rect x="110" y="44" width="30" height="76" fill="#2b1146" />
        <rect x="146" y="24" width="30" height="96" fill="#3a1857" />
        <g fill="#ffd23f">
          <rect x="28" y="44" width="8" height="6" />
          <rect x="70" y="24" width="8" height="6" />
          <rect x="84" y="50" width="8" height="6" />
          <rect x="118" y="60" width="8" height="6" />
          <rect x="152" y="40" width="8" height="6" />
        </g>
        <g fill="#33d6e8">
          <rect x="38" y="70" width="8" height="6" />
          <rect x="160" y="76" width="8" height="6" />
        </g>
        <rect x="0" y="96" width="70" height="4" fill="#e8384f" />
        <rect x="110" y="104" width="60" height="3" fill="#33d6e8" />
      </svg>
    ),
  },
};

/** "4 universos, pensados por mim.": clicar num quadro troca o universo. */
export function Universos({ tema }: { tema: TemaId }) {
  return (
    <section id="universos" aria-labelledby="titulo-universos">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-[104px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-6 sm:mb-14">
          <h2
            id="titulo-universos"
            className="m-0 max-w-[16ch] titulo text-[clamp(40px,5vw,72px)] leading-none tracking-[-0.04em]"
          >
            4 universos, pensados por mim.
          </h2>
          <p className="m-0 max-w-[52ch] text-[19px] leading-relaxed text-texto-2">
            {universosTexto}
          </p>
        </div>
        <ul className="fatias m-0 list-none p-0">
          {ORDEM.map((id, i) => {
            const q = quadros[id];
            const atual = id === tema;
            const { nome } = registro[id];
            return (
              <li key={id} className="flex min-w-0">
                <LinkUniverso
                  tema={id}
                  atual={atual}
                  descritoPor={`fatia-desc-${id}`}
                  className="fatia"
                >
                  <div
                    aria-hidden="true"
                    className="fatia-quadro"
                    style={{
                      background: q.fundo,
                      color: q.texto,
                      boxShadow: atual
                        ? "inset 0 0 0 2px var(--c-texto)"
                        : undefined,
                    }}
                  >
                    <div
                      className="fatia-nome"
                      style={{ left: `-${i * 100}%` }}
                    >
                      <span
                        style={{
                          ...q.nome,
                          lineHeight: 1,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        Kaio Cabral
                      </span>
                    </div>
                    <div className="fatia-motivo absolute bottom-4 left-5 opacity-90">
                      {q.motivo}
                    </div>
                  </div>
                  <span className="flex flex-col gap-1.5">
                    <span className="fatia-rotulo inline-flex flex-wrap items-center gap-2 text-xl font-bold">
                      <span className="sr-only">
                        {atual ? "Universo atual: " : "Entrar no universo "}
                      </span>
                      {nome}
                      {atual ? (
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center gap-1.5 rounded-full bg-texto px-2.5 py-0.5 text-[13px] font-bold text-fundo max-[760px]:bg-transparent max-[760px]:p-0 max-[760px]:text-destaque"
                        >
                          <span
                            aria-hidden="true"
                            className="size-[7px] rounded-full bg-current"
                          />
                          <span className="fatia-aqui-texto">
                            você está aqui
                          </span>
                        </span>
                      ) : (
                        <svg
                          aria-hidden="true"
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M3 9h12M10 4l5 5-5 5" />
                        </svg>
                      )}
                    </span>
                    <span
                      id={`fatia-desc-${id}`}
                      aria-hidden="true"
                      className="fatia-desc text-base leading-normal text-texto-2"
                    >
                      {registro[id].descricao}
                    </span>
                  </span>
                </LinkUniverso>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
