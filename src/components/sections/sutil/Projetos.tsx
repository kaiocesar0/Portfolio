import type { TemaId } from "@/themes/ids";
import { ProjetosComum, type EstiloProjetos } from "../comum/Projetos";

const estilo: EstiloProjetos = {
  secao: "mx-auto flex max-w-[1280px] flex-col gap-16 px-8 py-28",
  h2: "font-display text-[clamp(40px,5.6vw,80px)] leading-none font-extrabold tracking-[-0.04em]",
  principal: {
    artigo: "flex flex-wrap items-center gap-x-16 gap-y-10",
    h3: "font-display text-[clamp(30px,3.6vw,48px)] leading-none font-bold tracking-[-0.04em]",
    selo: "rounded-full bg-(--c-selo) px-3.5 py-1.5 text-sm font-bold text-(--c-selo-texto)",
    descricao: "max-w-[58ch] text-lg leading-[1.6]",
    lista: "max-w-[58ch] text-[17px] leading-normal",
    stack: "text-[15px] text-(--c-suave)",
    link: "font-bold",
    celulares: "gap-4",
    celular: (i) =>
      `rounded-[28px] bg-(--c-ph) text-(--c-ph-texto) ${i % 2 ? "mt-12" : ""}`,
  },
  secundario: {
    grade:
      "grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-10",
    artigo: "",
    imagem: "rounded-2xl bg-(--c-ph) text-(--c-ph-texto)",
    h3: "mt-2 font-display text-[26px] font-bold tracking-[-0.03em]",
    descricao: "max-w-[56ch] text-[17px] leading-[1.6]",
    link: "font-bold",
  },
};

export function Projetos({ tema }: { tema: TemaId }) {
  return <ProjetosComum tema={tema} estilo={estilo} />;
}
