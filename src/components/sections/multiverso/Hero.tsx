import { Decor } from "@/components/decor/Decor";
import { Barra } from "@/components/decor/multiverso/Barra";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { Vitrine } from "../comum/Vitrine";
import { LinkExterno } from "@/components/LinkExterno";

export function Hero({ tema }: { tema: TemaId }) {
  return (
    <section id={SECOES.topo} aria-labelledby="titulo-topo">
      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#140a26_0%,#2b1146_55%,#6a1c4a_85%,#b8324a_100%)]">
        <div className="relative mx-auto flex max-w-[1280px] flex-wrap items-stretch gap-x-10 px-8">
          <div className="relative z-[1] flex min-w-0 flex-[1_1_560px] flex-col gap-[26px] pt-24 pb-[88px]">
            <h1
              id="titulo-topo"
              className="trava font-display text-[clamp(46px,9.2vw,116px)] leading-[0.9] font-black tracking-[-0.02em] uppercase"
            >
              Kaio
              <br />
              Cabral
            </h1>
            <p className="max-w-[30ch] font-display text-[clamp(20px,2vw,26px)] leading-[1.35] font-bold text-(--mv-amarelo)">
              {porTema(perfil.frase, tema)}
            </p>
            <p className="max-w-[46ch] text-[19px] leading-[1.6] text-(--mv-claro)">
              {porTema(perfil.apoio, tema)}
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1.5">
              <a
                href={`#${SECOES.projetos}`}
                className="inline-flex min-h-[54px] items-center bg-(--c-cta) px-7 font-display text-[17px] font-bold text-(--c-cta-texto) no-underline shadow-[-6px_5px_0_#33d6e8,6px_-5px_0_#e8384f] hover:text-(--c-cta-texto)"
              >
                {porTema<string>(titulos.verProjetos, tema)}
              </a>
              <LinkExterno
                href={perfil.links.github.href}
                className="inline-flex min-h-11 items-center font-extrabold"
              >
                {perfil.links.github.rotulo}
              </LinkExterno>
              <LinkExterno
                href={perfil.links.linkedin.href}
                className="inline-flex min-h-11 items-center font-extrabold"
              >
                {perfil.links.linkedin.rotulo}
              </LinkExterno>
            </div>
          </div>
          <div className="relative min-h-[520px] min-w-0 flex-[1_1_420px]">
            <Decor tema={tema} peca="topo" />
          </div>
        </div>
      </div>
      <Barra n={1} />
      <Vitrine
        tema={tema}
        estilo={{
          faixa: "bg-(--c-fundo) px-8 pt-[72px] pb-6",
          linha: "items-center gap-10",
          print: "quadro -rotate-[1.2deg] bg-(--c-ph) text-(--c-ph-texto)",
          celular:
            "quadro max-w-[250px] rotate-2 rounded-3xl bg-(--c-ph) text-(--c-ph-texto)",
        }}
      />
    </section>
  );
}
