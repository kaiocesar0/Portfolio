import { Decor } from "@/components/decor/Decor";
import { Barra } from "@/components/decor/multiverso/Barra";
import { Imagem } from "@/components/Imagem";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export function Sobre({ tema }: { tema: TemaId }) {
  return (
    <>
      <Barra n={2} />
      <section
        id={SECOES.sobre}
        aria-labelledby="titulo-sobre"
        className="relative overflow-hidden bg-[radial-gradient(ellipse_at_15%_20%,#ffc9dc_0%,transparent_55%),radial-gradient(ellipse_at_85%_75%,#bfeef0_0%,transparent_55%),linear-gradient(135deg,#f7d6e6,#ddd4ff_55%,#cdeef2)] text-(--sec-sobre-texto) [--c-foco:#1b0f2e]"
      >
        <Decor tema={tema} peca="sobre" />
        {/* lg:pr reserva o canto do spray: nada de arte atrás do texto. */}
        <div className="relative mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-[72px] gap-y-14 px-8 py-[104px] lg:pr-[240px]">
          <Imagem
            imagem={perfil.foto}
            tema={tema}
            href={perfil.links.github.href}
            sizes="340px"
            className="max-w-[340px] min-w-0 flex-[0_1_340px] -rotate-[2.5deg] bg-(--sec-sobre-foto) text-(--sec-sobre-texto) quadro-claro"
          />
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
            <h2
              id="titulo-sobre"
              className="font-display text-[clamp(38px,4.8vw,68px)] leading-[1.02] font-black tracking-[-0.02em] desal-claro"
            >
              {porTema<string>(titulos.sobre, tema)}
            </h2>
            <p className="max-w-[58ch] text-[19px] leading-[1.65]">
              {porTema(perfil.sobre, tema)}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
