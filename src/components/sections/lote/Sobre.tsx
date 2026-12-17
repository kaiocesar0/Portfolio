import { Imagem } from "@/components/Imagem";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export function Sobre({ tema }: { tema: TemaId }) {
  return (
    <section
      id={SECOES.sobre}
      aria-labelledby="titulo-sobre"
      className="bg-(--sec-sobre) text-(--sec-sobre-texto) [--c-foco:var(--lote-papel)] [--c-link-hover:var(--lote-papel)] [--c-sublinhado:#c8a46e]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-14 px-[clamp(16px,4vw,32px)] py-[104px]">
        <Imagem
          imagem={perfil.foto}
          tema={tema}
          href={perfil.links.github.href}
          sizes="360px"
          className="max-w-[360px] min-w-[240px] flex-[0_1_360px] border-3 border-[#c8a46e] bg-(--sec-sobre-foto) text-(--lote-papel)"
        />
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
          <h2
            id="titulo-sobre"
            className="font-display text-[clamp(36px,6vw,84px)] leading-[0.95] font-normal uppercase"
          >
            {porTema<string>(titulos.sobre, tema)}
          </h2>
          <p className="max-w-[60ch] text-lg leading-[1.6]">
            {porTema(perfil.sobre, tema)}
          </p>
          <ol aria-label="Por onde morei" className="flex flex-wrap gap-4">
            {perfil.lugares.map((l) => (
              <li
                key={l.sigla}
                className="flex flex-col border-2 border-[#c8a46e] px-5 py-3"
              >
                <span className="font-display text-4xl text-[#c8a46e]">
                  {l.sigla}
                </span>
                <span className="text-sm">{l.cidade}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
