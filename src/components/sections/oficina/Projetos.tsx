import type { TemaId } from "@/themes/ids";
import { ProjetosComum, type EstiloProjetos } from "../comum/Projetos";

const estilo: EstiloProjetos = {
  secao: "mx-auto flex max-w-[1280px] flex-col gap-14 px-8 py-[104px]",
  h2: "font-display text-[clamp(44px,6vw,88px)] leading-none font-normal text-(--of-latao)",
  principal: {
    artigo:
      "moldura flex flex-wrap items-center gap-x-14 gap-y-10 bg-(--of-cartao) p-[clamp(20px,4vw,40px)]",
    h3: "font-display text-[clamp(34px,4vw,54px)] leading-none font-normal",
    selo: "bg-(--c-selo) px-3 py-1 text-[15px] font-extrabold text-(--c-selo-texto)",
    descricao: "max-w-[58ch] text-lg leading-[1.6]",
    lista: "max-w-[58ch] text-[17px] leading-normal",
    stack: "text-base text-(--of-latao)",
    link: "font-bold",
    celulares: "gap-4",
    celular: (i) =>
      `rounded-3xl border-2 border-(--of-latao) bg-(--c-ph) text-(--c-ph-texto) ${i % 2 ? "mt-12" : ""}`,
  },
  secundario: {
    grade:
      "grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-10",
    artigo: "moldura bg-(--of-cartao) p-6",
    imagem: "bg-(--c-ph) text-(--c-ph-texto)",
    h3: "mt-2 font-display text-[30px] font-normal",
    descricao: "text-[17px] leading-[1.6]",
    link: "font-bold",
  },
};

export function Projetos({ tema }: { tema: TemaId }) {
  return <ProjetosComum tema={tema} estilo={estilo} />;
}
