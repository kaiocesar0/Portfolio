import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { perfil } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { ORDEM, registro } from "@/themes/registry";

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
const IDS: TemaId[] = ["sutil", ...ORDEM.filter((t) => t !== "sutil")];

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
    destaque: "#0d0d0d",
    display: "Unbounded",
    peso: 800,
    corpo: "Figtree",
    maiusculas: false,
  },
  lote: {
    fundo: "#c8a46e",
    texto: "#2a1a0f",
    destaque: "#152b6b",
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

function Bolinhas({ atual, anel }: { atual: TemaId; anel: string }) {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      {ORDEM.map((id) => {
        const [a, b] = registro[id].cores;
        return (
          <div
            key={id}
            style={{
              display: "flex",
              width: 40,
              height: 40,
              borderRadius: 999,
              border:
                id === atual ? `3px solid ${anel}` : "3px solid transparent",
              padding: 4,
            }}
          >
            <div
              style={{
                display: "flex",
                width: "100%",
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${a} 50%, ${b} 50%)`,
                border: "1px solid rgba(127,127,127,.5)",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

/** Arte de canto de cada universo, fora da área do texto. */
function Arte({ tema }: { tema: TemaId }) {
  if (tema === "sutil") {
    // Sol e calçadão num SVG só, fora da área do texto.
    const arte =
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><pattern id="o" width="160" height="56" patternUnits="userSpaceOnUse"><path d="M-40 28 Q0 6 40 28 T120 28 T200 28" fill="none" stroke="#0d0d0d" stroke-width="28"/></pattern></defs><circle cx="1045" cy="145" r="85" fill="#ffc72c"/><rect y="510" width="1200" height="120" fill="url(#o)"/></svg>`,
      );
    return (
      <img
        src={arte}
        width={1200}
        height={630}
        alt=""
        style={{ position: "absolute", left: 0, top: 0 }}
      />
    );
  }
  if (tema === "lote") {
    return (
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 80,
          width: 170,
          height: 170,
          borderRadius: 999,
          border: "6px solid #7d1a13",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#7d1a13",
          fontFamily: "Saira Stencil One",
          fontSize: 34,
          transform: "rotate(-12deg)",
        }}
      >
        RJ·MG·SC
      </div>
    );
  }
  if (tema === "oficina") {
    return (
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -60,
          width: 420,
          height: 420,
          borderRadius: 999,
          border: "2px solid #2f5363",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 300,
            height: 300,
            borderRadius: 999,
            border: "2px solid #2f5363",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 999,
              background: "#2f8f9c",
            }}
          />
        </div>
      </div>
    );
  }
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
            {porTema(perfil.frase, tema)}
          </div>
          <Bolinhas atual={tema} anel={v.texto} />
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
