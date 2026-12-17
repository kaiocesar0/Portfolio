import { Decor } from "@/components/decor/Decor";
import { Imagem } from "@/components/Imagem";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export function Sobre({ tema }: { tema: TemaId }) {
  return (
    <section
      id={SECOES.sobre}
      aria-labelledby="titulo-sobre"
      className="flex flex-wrap bg-(--sec-sobre) text-(--sec-sobre-texto)"
    >
      <div className="relative min-h-[480px] flex-[1_1_400px] overflow-hidden">
        <Decor tema={tema} peca="sobre" />
        <Imagem
          imagem={perfil.foto}
          tema={tema}
          href={perfil.links.github.href}
          sizes="(min-width: 920px) 400px, 56vw"
          style={{ position: "absolute" }}
          className="bottom-0 left-[14%] w-[56%] rounded-t-full border-10 border-b-0 border-white bg-(--sec-sobre-foto)"
        />
      </div>
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6 px-[clamp(32px,4vw,48px)] py-24">
        <h2
          id="titulo-sobre"
          className="font-display text-[clamp(36px,4.6vw,64px)] leading-none font-extrabold tracking-[-0.04em]"
        >
          {porTema<string>(titulos.sobre, tema)}
        </h2>
        <p className="max-w-[58ch] text-lg leading-[1.65]">
          {porTema(perfil.sobre, tema)}
        </p>
      </div>
    </section>
  );
}
