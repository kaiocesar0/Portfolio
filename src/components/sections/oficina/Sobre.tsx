import { Imagem } from "@/components/Imagem";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export function Sobre({ tema }: { tema: TemaId }) {
  return (
    <section
      id={SECOES.sobre}
      aria-labelledby="titulo-sobre"
      className="bg-(--sec-sobre) text-(--sec-sobre-texto)"
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-8 py-[104px]">
        <Imagem
          imagem={perfil.foto}
          tema={tema}
          href={perfil.links.github.href}
          sizes="340px"
          className="max-w-[340px] min-w-[240px] flex-[0_1_340px] rounded-t-full bg-(--sec-sobre-foto) text-(--c-ph-texto) moldura"
        />
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-[22px]">
          <h2
            id="titulo-sobre"
            className="font-display text-[clamp(38px,5vw,72px)] leading-none font-normal"
          >
            {porTema<string>(titulos.sobre, tema)}
          </h2>
          <p className="max-w-[58ch] text-[19px] leading-[1.6]">
            {porTema(perfil.sobre, tema)}
          </p>
        </div>
      </div>
    </section>
  );
}
