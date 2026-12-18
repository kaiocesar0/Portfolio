import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { perfil } from "@/content";
import type { TemaId } from "@/themes/ids";
import { SIMBOLO, SIMBOLO_PEQUENO } from "@/components/marca/caminhos";
import { ORDEM_AVATARES, registro } from "@/themes/registry";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontes = join(process.cwd(), "src/app/og-fontes");
const ler = (arquivo: string) => readFile(join(fontes, arquivo));

// Lidas uma vez, no carregamento do módulo (imagens geradas no build).
const [
  unbounded800,
  unbounded900,
  figtree,
  saira,
  marcellus,
  publicSans,
  alegreya,
] = await Promise.all([
  ler("Unbounded-ExtraBold.woff"),
  ler("Unbounded-Black.woff"),
  ler("Figtree-SemiBold.woff"),
  ler("SairaStencilOne.woff"),
  ler("Marcellus.woff"),
  ler("PublicSans-SemiBold.woff"),
  ler("AlegreyaSans-Bold.woff"),
]);

/** Sutil primeiro: é a prévia padrão, a que um robô sem cookie vê. */
const IDS: TemaId[] = ["sutil", ...ORDEM_AVATARES.filter((t) => t !== "sutil")];

/** SVG como data URI: o next/og desenha <img> com SVG sem surpresas. */
const svg = (conteudo: string, viewBox: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${conteudo}</svg>`,
  );

/** O símbolo KC do kit, nas cores do universo. */
function simbolo(tema: TemaId) {
  const { k, c } = registro[tema].marca;
  return svg(
    `<path fill="${c}" d="${SIMBOLO.c}"/><path fill="${k}" d="${SIMBOLO.k}"/>`,
    "0 0 256 256",
  );
}

/** Avatar do universo (KC no círculo), com anel quando é o atual. */
function avatar(tema: TemaId, anel: string | null) {
  const { k, c, fundo } = registro[tema].marca;
  const e = SIMBOLO_PEQUENO.escala;
  return svg(
    `<circle cx="128" cy="128" r="128" fill="${fundo}"/>` +
      `<g transform="translate(128 128) scale(${e}) translate(-128 -128)"><path fill="${c}" d="${SIMBOLO_PEQUENO.c}"/><path fill="${k}" d="${SIMBOLO_PEQUENO.k}"/></g>` +
      (anel
        ? `<circle cx="128" cy="128" r="144" fill="none" stroke="${anel}" stroke-width="18"/>`
        : ""),
    "-24 -24 304 304",
  );
}

export function generateImageMetadata() {
  return IDS.map((id) => ({
    id,
    alt: `Kaio Cabral, dev full stack. Portfólio no universo ${registro[id].nome}.`,
    size,
    contentType,
  }));
}

type Visual = {
  fundo: string;
  texto: string;
  destaque: string;
  display: string;
  peso: 400 | 800 | 900;
  corpo: string;
  maiusculas: boolean;
  sombraNome?: string;
  moldura?: string;
};

const visuais: Record<TemaId, Visual> = {
  sutil: {
    fundo: "#ffffff",
    texto: "#0d0d0d",
    destaque: "#0f5f73",
    display: "Unbounded",
    peso: 800,
    corpo: "Figtree",
    maiusculas: false,
  },
  lote: {
    fundo: "#c8a46e",
    texto: "#2a1a0f",
    destaque: "#7d1a13",
    display: "Saira Stencil One",
    peso: 400,
    corpo: "Public Sans",
    maiusculas: true,
    moldura: "6px solid #2a1a0f",
  },
  oficina: {
    fundo: "#10202a",
    texto: "#efe3cf",
    destaque: "#d4a24c",
    display: "Marcellus",
    peso: 400,
    corpo: "Alegreya Sans",
    maiusculas: false,
    moldura: "3px solid #d4a24c",
  },
  multiverso: {
    fundo: "linear-gradient(180deg,#140a26 0%,#2b1146 60%,#6a1c4a 100%)",
    texto: "#f6f0ff",
    destaque: "#ffd23f",
    display: "Unbounded",
    peso: 900,
    corpo: "Figtree",
    maiusculas: true,
    sombraNome: "-5px 0 0 rgba(51,214,232,.7), 5px 0 0 rgba(232,56,79,.75)",
  },
};

/** Os quatro avatares do kit, o atual com anel. */
function Avatares({ atual, anel }: { atual: TemaId; anel: string }) {
  return (
    <div style={{ display: "flex", gap: 10 }}>
      {ORDEM_AVATARES.map((id) => (
        <img
          key={id}
          src={avatar(id, id === atual ? anel : null)}
          width={52}
          height={52}
          alt=""
        />
      ))}
    </div>
  );
}

/** Arte de cada universo, fora da área do texto. */
function Arte({ tema }: { tema: TemaId }) {
  if (tema === "sutil") {
    // Calçadão de Copacabana no pé da imagem, como no topo do site.
    return (
      <img
        src={svg(
          `<defs><pattern id="o" width="160" height="56" patternUnits="userSpaceOnUse"><path d="M-40 28 Q0 6 40 28 T120 28 T200 28" fill="none" stroke="#0d0d0d" stroke-width="28"/></pattern></defs><rect y="510" width="1200" height="120" fill="url(#o)"/>`,
          "0 0 1200 630",
        )}
        width={1200}
        height={630}
        alt=""
        style={{ position: "absolute", left: 0, top: 0 }}
      />
    );
  }
  if (tema === "multiverso") {
    return (
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 16,
          display: "flex",
        }}
      >
        <div style={{ width: "22%", background: "#33d6e8" }} />
        <div style={{ width: "39%", background: "#e8384f" }} />
        <div style={{ width: "39%", background: "#ffd23f" }} />
      </div>
    );
  }
  return null;
}

export default async function Image({ id }: { id: Promise<string> }) {
  const valor = await id;
  const tema: TemaId = (IDS as string[]).includes(valor)
    ? (valor as TemaId)
    : "sutil";
  const v = visuais[tema];
  const nome = v.maiusculas ? perfil.nome.toUpperCase() : perfil.nome;
  const [primeiro, segundo] = nome.split(" ");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: v.fundo,
        color: v.texto,
        fontFamily: v.corpo,
        padding: v.moldura ? 28 : 0,
      }}
    >
      <Arte tema={tema} />
      <img
        src={simbolo(tema)}
        width={150}
        height={150}
        alt=""
        style={{
          position: "absolute",
          right: v.moldura ? 100 : 84,
          top: v.moldura ? 96 : 72,
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          border: v.moldura ?? "none",
          padding: v.moldura ? "48px 56px" : "72px 84px 150px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: v.display,
            fontWeight: v.peso,
            fontSize: 132,
            lineHeight: 0.92,
            letterSpacing: v.peso >= 800 ? "-0.04em" : "0",
            ...(v.sombraNome ? { textShadow: v.sombraNome } : {}),
          }}
        >
          <span>{primeiro}</span>
          <span>{segundo}</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              maxWidth: 700,
              fontSize: 34,
              lineHeight: 1.3,
              color: v.destaque,
            }}
          >
            {perfil.frase}
          </div>
          <Avatares atual={tema} anel={v.texto} />
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Unbounded", data: unbounded800, weight: 800 },
        { name: "Unbounded", data: unbounded900, weight: 900 },
        { name: "Figtree", data: figtree, weight: 600 },
        { name: "Saira Stencil One", data: saira, weight: 400 },
        { name: "Marcellus", data: marcellus, weight: 400 },
        { name: "Public Sans", data: publicSans, weight: 600 },
        { name: "Alegreya Sans", data: alegreya, weight: 700 },
      ],
    },
  );
}
