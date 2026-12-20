import type { CSSProperties, ReactNode } from "react";
import type { TemaId } from "@/themes/ids";
import { Azulejo } from "../decor/sutil/Azulejo";
import { Ondas } from "../decor/sutil/Ondas";

/*
 * O que acompanha a página nova quando ela entra, um por destino. Só o portão
 * da Oficina fecha a tela; nos outros a página atual fica à vista até a nova
 * chegar. Aqui ficam os desenhos; movimentos e tempos, em `transicao.css`.
 */

/* ---------- Multiverso: os fios puxam a página nova de baixo -------------- */

/** Onde cada fio gruda, em % da largura, e de onde ele vem no alto. */
const FIOS = [
  { gruda: 10, vem: 36 },
  { gruda: 37, vem: 46 },
  { gruda: 63, vem: 54 },
  { gruda: 90, vem: 64 },
] as const;
const LINHAS = FIOS.map((f) => `M${f.vem} 0L${f.gruda} 100`).join("");

/** O nó de teia que segura a página na ponta de cada fio. */
const NO =
  "M0 0L-24 -9M0 0L-19 17M0 0L3 26M0 0L22 13M0 0L24 -10M0 0L0 -20M-15 -6Q-9 -5 0 -13Q8 -7 15 -6Q11 1 14 8Q6 9 2 17Q-5 10 -12 11Q-10 3 -15 -6";

/** Cada traço leva um contorno escuro: aparece também sobre os temas claros. */
const TRACOS = [
  { cor: "#1d0d3d", largura: 7 },
  { cor: "#f6f0ff", largura: 3 },
] as const;

/** Borda da página: presa nos fios e caída entre eles. */
function Borda({ cor, className }: { cor: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      className={`multi-borda ${className ?? ""}`}
    >
      <path
        d="M0 10V7.4Q6 6 10 0Q23 10 37 0Q50 10 63 0Q77 10 90 0Q94 6 100 7.4V10Z"
        fill={cor}
      />
    </svg>
  );
}

const multiverso = (
  <>
    <div className="multi-puxada">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className="multi-fios"
      >
        {TRACOS.map((t) => (
          <path
            key={t.cor}
            d={LINHAS}
            stroke={t.cor}
            strokeWidth={t.largura}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <Borda cor="#33d6e8" className="multi-borda-ciano" />
      <Borda cor="#ff5068" className="multi-borda-rosa" />
      <Borda cor="var(--c-fundo)" />
      {FIOS.map((f) => (
        <svg
          key={f.gruda}
          viewBox="-30 -30 60 60"
          fill="none"
          strokeLinecap="round"
          className="multi-no"
          style={{ left: `${f.gruda}%` }}
        >
          {TRACOS.map((t) => (
            <path key={t.cor} d={NO} stroke={t.cor} strokeWidth={t.largura} />
          ))}
        </svg>
      ))}
    </div>
  </>
);

/* ---------- Lote: a tela é a xícara, e o café a enche até a boca --------- */

/**
 * Fita ondulada, com a base reta ou também em onda. O período é 200: andar
 * 1/4 dos 800 não mostra emenda.
 */
function Fita({
  cor,
  fase,
  base = "reta",
  className,
}: {
  cor: string;
  fase: number;
  base?: "reta" | "onda";
  className: string;
}) {
  const onda = (y: number, giro: number) =>
    Array.from({ length: 81 }, (_, i) => {
      const x = i * 10;
      const a = (x / 200) * Math.PI * 2 + giro;
      return `${x} ${(y + Math.sin(a) * 8).toFixed(1)}`;
    });
  const volta =
    base === "reta" ? ["800 40", "0 40"] : onda(30, fase + 0.9).reverse();
  return (
    <svg
      viewBox="0 0 800 40"
      preserveAspectRatio="none"
      className={`lote-fita ${className}`}
    >
      <path d={`M${[...onda(10, fase), ...volta].join("L")}Z`} fill={cor} />
    </svg>
  );
}

/** Grãos na superfície: [esquerda em %, giro, passo em ms]. */
const GRAOS = [
  [14, -24, 0],
  [38, 30, -300],
  [67, -10, -700],
  [86, 48, -1000],
] as const;

/** Pingos onde o jorro bate: [para o lado, para cima (vmin), px, passo em ms]. */
const PINGOS = [
  [-13, 12, 12, 0],
  [10, 15, 9, -130],
  [-6, 18, 8, -260],
  [16, 9, 11, -390],
  [-19, 7, 7, -470],
  [5, 11, 13, -560],
] as const;

const lote = (
  <div className="lote-nivel">
    <div className="lote-corpo" />
    <Fita cor="#f3e2b8" fase={0.6} className="lote-espuma" />
    <Fita cor="#b9793f" fase={0.2} className="lote-creme" />
    <Fita cor="#4a2814" fase={-0.3} base="onda" className="lote-cafe" />
    <div className="lote-encontro" />
    <div className="lote-jorro" />
    <div className="lote-pingos">
      {PINGOS.map(([lado, alto, px, passo]) => (
        <i
          key={passo}
          className="lote-pingo"
          style={
            {
              "--lado": `${lado}vmin`,
              "--alto": `${-alto}vmin`,
              width: px,
              height: px,
              animationDelay: `${passo}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
    {GRAOS.map(([x, giro, passo]) => (
      <svg
        key={x}
        viewBox="-24 -18 48 36"
        className="lote-grao"
        style={{ left: `${x}%`, animationDelay: `${passo}ms` }}
      >
        <g transform={`rotate(${giro})`}>
          <ellipse
            rx="20"
            ry="13"
            fill="#2f1809"
            stroke="#b9793f"
            strokeWidth="1.5"
          />
          <path
            d="M-18 -2Q-6 -8 0 0T18 2"
            fill="none"
            stroke="#b9793f"
            strokeWidth="2.5"
          />
        </g>
      </svg>
    ))}
  </div>
);

/* ---------- Migrações: Rio, Minas e Santa Catarina puxam a fila ----------- */

/** Beira ondulada de uma faixa, do lado para onde ela anda. */
function Beira({ cor }: { cor: string }) {
  const id = `sutil-beira-${cor.slice(1)}`;
  return (
    <svg className="sutil-beira">
      <defs>
        <pattern id={id} width="32" height="112" patternUnits="userSpaceOnUse">
          <path d="M16 0C29 19 29 37 16 56S3 93 16 112H32V0Z" fill={cor} />
        </pattern>
      </defs>
      <rect width="32" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** O bando em V, do líder para trás: [x em %, y em %, escala, passo em ms]. */
const BANDO = [
  [0, 46, 1, 0],
  [9, 35, 0.8, -120],
  [11, 59, 0.86, -330],
  [20, 25, 0.66, -240],
  [22, 70, 0.74, -60],
  [31, 44, 0.6, -410],
  [34, 15, 0.56, -180],
  [38, 82, 0.64, -290],
  [49, 56, 0.5, -90],
  [56, 30, 0.46, -370],
] as const;

const ASA = "M-15 -3C-15 -22 -2 -42 36 -54C30 -38 22 -18 13 -2Z";

/** Gaivota voando para a esquerda. Clara com contorno: lê em qualquer tema. */
function Gaivota() {
  return (
    <svg
      viewBox="0 0 108 110"
      stroke="#0d2a33"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <g transform="translate(54 58)">
        <g className="sutil-asa sutil-asa-longe">
          <path d={ASA} fill="#c9d6dc" />
        </g>
        <path d="M-37 -2L-48 2L-36 3Z" fill="#ff7a3d" />
        <path
          d="M-38 0C-37 -6 -29 -8 -22 -5C-8 -8 14 -5 50 2L38 7C14 8 -10 9 -24 5C-32 6 -38 4 -38 0Z"
          fill="#ffffff"
        />
        <circle cx="-31" cy="-1" r="1.3" fill="#0d2a33" />
        <g className="sutil-asa">
          <path d={ASA} fill="#ffffff" />
          <path d="M36 -54C24 -50 15 -46 8 -41L28 -33Z" fill="#0d2a33" />
        </g>
      </g>
    </svg>
  );
}

const sutil = (
  <>
    <div className="sutil-fila">
      <div className="sutil-faixa bg-white">
        <Beira cor="#0d0d0d" />
        <Ondas />
      </div>
      <div className="sutil-faixa">
        <Beira cor="#1d4fa3" />
        <Azulejo />
      </div>
      <div className="sutil-faixa sutil-mar">
        <Beira cor="#0f5f73" />
      </div>
    </div>
    <div className="sutil-bando">
      {BANDO.map(([x, y, escala, passo]) => (
        <div
          key={`${x}-${y}`}
          className="sutil-ave"
          style={
            {
              left: `${x}%`,
              top: `${y}%`,
              "--escala": escala,
              "--passo": `${passo}ms`,
            } as CSSProperties
          }
        >
          <Gaivota />
        </div>
      ))}
    </div>
  </>
);

/* ---------- Oficina: o portão do cofre fecha, gira e abre ----------------- */

const doze = Array.from({ length: 12 }, (_, i) => i * 30);

/**
 * A porta redonda: o aro fica parado e a roda gira. Vai inteira nas duas
 * folhas, centrada na emenda; cada folha mostra a sua metade, e as duas rodas
 * giram juntas. A roda se repete a cada 60°, então o giro não tem emenda.
 */
function Porta() {
  return (
    <div className="oficina-porta">
      <svg viewBox="-160 -160 320 320" stroke="#3d2a0e" strokeWidth="2">
        <circle r="156" fill="#c08a35" />
        <circle r="143" fill="#e2b65f" />
        <circle r="137" fill="#172c38" />
        <circle
          r="118"
          fill="none"
          stroke="#45d3cb"
          strokeWidth="5"
          strokeDasharray="44 17.8"
        />
        {doze.map((g) => (
          <circle
            key={g}
            r="4.5"
            cy="-149.5"
            fill="#f7dfa1"
            transform={`rotate(${g + 15})`}
          />
        ))}
      </svg>
      <svg viewBox="-160 -160 320 320" className="oficina-roda">
        <g
          fill="#c08a35"
          stroke="#3d2a0e"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          {doze.map((g) => (
            <path
              key={g}
              d="M-14 -76L-9 -104H9L14 -76Z"
              transform={`rotate(${g})`}
            />
          ))}
          <circle r="82" />
          <circle r="66" fill="#e2b65f" />
          <circle r="57" fill="#123441" />
          {[0, 60, 120].map((g) => (
            <path key={g} d="M-7 -60H7V60H-7Z" transform={`rotate(${g})`} />
          ))}
          <circle r="25" fill="#e2b65f" />
          <path d="M0 -15L13 -7.5V7.5L0 15L-13 7.5V-7.5Z" fill="#2fc4be" />
        </g>
      </svg>
    </div>
  );
}

const oficina = (
  <>
    <div className="oficina-luz" />
    {(["esquerda", "direita"] as const).map((lado) => (
      <div key={lado} className={`oficina-folha oficina-${lado}`}>
        <div className="oficina-chapa" />
        <Porta />
      </div>
    ))}
    <div className="oficina-fresta" />
  </>
);

export const CENAS: Record<TemaId, ReactNode> = {
  multiverso,
  lote,
  sutil,
  oficina,
};
