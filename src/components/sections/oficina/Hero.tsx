import { Decor } from "@/components/decor/Decor";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { Vitrine } from "../comum/Vitrine";
import { LinkExterno } from "@/components/LinkExterno";

export function Hero({ tema }: { tema: TemaId }) {
  return (
    <section
      id={SECOES.topo}
      aria-labelledby="titulo-topo"
      className="relative overflow-x-clip"
    >
      <Decor tema={tema} peca="topo" />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-7 py-[88px] pr-[clamp(32px,22vw,360px)] pb-14 pl-8">
        <h1
          id="titulo-topo"
          className="max-w-[10ch] font-display text-[clamp(56px,10vw,152px)] leading-[0.9] font-normal tracking-[0.01em]"
        >
          {perfil.nome}
        </h1>
        <p className="max-w-[34ch] text-2xl leading-[1.4] font-bold text-(--of-latao)">
          {porTema(perfil.frase, tema)}
        </p>
        <p className="max-w-[54ch] text-lg leading-[1.6]">
          {porTema(perfil.apoio, tema)}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`#${SECOES.projetos}`}
            className="inline-flex min-h-[52px] items-center bg-(--c-cta) px-7 text-[17px] font-extrabold text-(--c-cta-texto) no-underline hover:text-(--c-cta-texto)"
          >
            {porTema<string>(titulos.verProjetos, tema)}
          </a>
          <LinkExterno
            href={perfil.links.github.href}
            className="inline-flex min-h-11 items-center font-bold"
          >
            {perfil.links.github.rotulo}
          </LinkExterno>
          <LinkExterno
            href={perfil.links.linkedin.href}
            className="inline-flex min-h-11 items-center font-bold"
          >
            {perfil.links.linkedin.rotulo}
          </LinkExterno>
        </div>
      </div>
      <Vitrine
        tema={tema}
        estilo={{
          faixa:
            "border-y border-(--of-latao) bg-(--of-faixa) px-8 pt-14 pb-20",
          linha: "items-end gap-7",
          print: "moldura bg-(--c-ph) text-(--c-ph-texto)",
          celular: "moldura rounded-3xl bg-(--c-ph) text-(--c-ph-texto)",
        }}
      />
    </section>
  );
}
