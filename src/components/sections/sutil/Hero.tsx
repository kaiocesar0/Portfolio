import { Decor } from "@/components/decor/Decor";
import { Imagem } from "@/components/Imagem";
import { perfil, SECOES, titulos, vitrine } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export function Hero({ tema }: { tema: TemaId }) {
  const [print, celular] = vitrine;
  return (
    <section id={SECOES.topo} aria-labelledby="titulo-topo">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-x-14 gap-y-8 px-8 pt-16 pb-12">
        <h1
          id="titulo-topo"
          className="min-w-0 flex-[1_1_640px] font-display text-[clamp(48px,8vw,120px)] leading-[0.92] font-extrabold tracking-[-0.04em]"
        >
          Kaio
          <br />
          Cabral
        </h1>
        <div className="flex max-w-[440px] min-w-0 flex-[1_1_360px] flex-col gap-5">
          <p className="text-[22px] leading-[1.4] font-semibold">
            {porTema(perfil.frase, tema)}
          </p>
          <p className="text-[17px] leading-[1.6]">
            {porTema(perfil.apoio, tema)}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={`#${SECOES.projetos}`}
              className="inline-flex min-h-[52px] items-center rounded-(--r-botao) bg-(--c-cta) px-[26px] font-bold text-(--c-cta-texto) sem-sublinhado"
            >
              {porTema<string>(titulos.verProjetos, tema)}
            </a>
            <a
              href={perfil.links.github.href}
              className="inline-flex min-h-11 items-center font-bold"
            >
              {perfil.links.github.rotulo}
            </a>
            <a
              href={perfil.links.linkedin.href}
              className="inline-flex min-h-11 items-center font-bold"
            >
              {perfil.links.linkedin.rotulo}
            </a>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden px-8 py-16">
        <Decor tema={tema} peca="vitrine" />
        <div className="relative mx-auto flex max-w-[1216px] flex-wrap items-end gap-5">
          {print && (
            <Imagem
              imagem={print}
              tema={tema}
              sizes="(min-width: 1280px) 900px, 100vw"
              className="min-w-0 flex-[3_1_520px] border-10 border-(--sec-vitrine-ph) bg-(--sec-vitrine-ph) text-(--c-texto) shadow-(--s-vitrine)"
            />
          )}
          {celular && (
            <Imagem
              imagem={celular}
              tema={tema}
              sizes="260px"
              className="max-w-[260px] min-w-0 flex-[1_1_180px] rounded-(--r-celular) border-10 border-(--sec-vitrine-ph) bg-(--sec-vitrine-ph) text-(--c-texto) shadow-(--s-vitrine)"
            />
          )}
        </div>
      </div>
    </section>
  );
}
