import type { TemaId } from "@/themes/ids";
import { ProjetosComum, type EstiloProjetos } from "../comum/Projetos";

const estilo: EstiloProjetos = {
  secao: "mx-auto flex max-w-[1280px] flex-col gap-16 px-8 pt-24 pb-28",
  h2: "desal font-display text-[clamp(44px,7vw,104px)] leading-none font-black tracking-[-0.02em]",
  principal: {
    artigo: "flex flex-wrap items-center gap-x-16 gap-y-10",
    h3: "font-display text-[clamp(32px,3.6vw,48px)] leading-[1.05] font-bold",
    h3Span: "marca-texto",
    selo: "bg-(--c-selo) px-3 py-1 text-[15px] font-extrabold text-(--c-selo-texto)",
    descricao: "max-w-[58ch] text-lg leading-[1.65] text-(--mv-claro)",
    lista: "max-w-[58ch] text-[17px] leading-normal text-(--mv-claro)",
    stack: "text-[15px] font-bold text-(--mv-amarelo)",
    link: "font-extrabold",
    celulares: "gap-6",
    celular: (i) =>
      `quadro rounded-[22px] bg-(--c-ph) text-(--c-ph-texto) ${i % 2 ? "mt-14 rotate-[2.5deg]" : "-rotate-2"}`,
  },
  secundario: {
    grade:
      "grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-12 gap-y-14",
    artigo: "",
    imagem: "quadro bg-(--c-ph) text-(--c-ph-texto)",
    h3: "mt-3.5 font-display text-[26px] leading-[1.2] font-bold",
    descricao: "text-[17px] leading-[1.6] text-(--mv-claro)",
    link: "font-extrabold",
  },
};

export function Projetos({ tema }: { tema: TemaId }) {
  return <ProjetosComum tema={tema} estilo={estilo} />;
}
