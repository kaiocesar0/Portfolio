import { Decor } from "@/components/decor/Decor";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

/**
 * Contato e rodapé. A arte do tema fica numa coluna própria, ao lado do
 * texto, para nunca passar por trás dele.
 */
export function Contato({ tema }: { tema: TemaId }) {
  return (
    <div className="bg-(--sec-contato) text-(--sec-contato-texto) [--c-foco:var(--sec-contato-texto)]">
      <section
        id={SECOES.contato}
        aria-labelledby="titulo-contato"
        className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-x-10 gap-y-12 px-8 pt-[104px]"
      >
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-8">
          <h2
            id="titulo-contato"
            className="max-w-[14ch] font-display text-[clamp(44px,7vw,104px)] leading-[0.95] font-extrabold tracking-[-0.04em]"
          >
            {perfil.contato.titulo}
          </h2>
          <a
            href={perfil.links.email.href}
            className="inline-flex min-h-16 items-center self-start rounded-(--r-botao) bg-(--sec-contato-cta) px-[clamp(20px,3vw,30px)] text-[clamp(18px,2.2vw,28px)] font-bold break-all text-(--sec-contato-cta-texto) sem-sublinhado"
          >
            {perfil.links.email.endereco}
          </a>
        </div>
        <div className="w-[min(60vw,400px)] md:w-[min(34vw,400px)]">
          <Decor tema={tema} peca="contato" />
        </div>
      </section>
      <footer className="mx-auto max-w-[1280px] px-8 pt-16 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-current pt-3 text-[15px] font-semibold">
          <p>{porTema(perfil.contato.assinatura, tema)}</p>
          <ul className="flex flex-wrap gap-x-5">
            <li>
              <a
                href={perfil.links.linkedin.href}
                className="inline-flex min-h-11 items-center"
              >
                {perfil.links.linkedin.rotulo}
              </a>
            </li>
            <li>
              <a
                href={perfil.links.github.href}
                className="inline-flex min-h-11 items-center"
              >
                {perfil.links.github.rotulo}
              </a>
            </li>
            <li>
              <a
                href={`#${SECOES.topo}`}
                className="inline-flex min-h-11 items-center"
              >
                {porTema<string>(titulos.voltarAoTopo, tema)}
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
