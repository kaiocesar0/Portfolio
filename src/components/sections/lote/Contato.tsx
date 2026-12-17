import { perfil, SECOES } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { LinkExterno } from "@/components/LinkExterno";

export function Contato({ tema }: { tema: TemaId }) {
  return (
    <div className="bg-(--sec-contato) text-(--sec-contato-texto) [--c-foco:var(--lote-papel)] [--c-link-hover:var(--lote-papel)] [--c-sublinhado:var(--lote-papel)]">
      <section
        id={SECOES.contato}
        aria-labelledby="titulo-contato"
        className="mx-auto flex max-w-[1240px] flex-col gap-7 px-[clamp(16px,4vw,32px)] pt-[104px]"
      >
        <h2
          id="titulo-contato"
          className="font-display text-[clamp(56px,9vw,140px)] leading-[0.9] font-normal uppercase"
        >
          Bora tomar
          <br />
          um café?
        </h2>
        <a
          href={perfil.links.email.href}
          className="inline-flex min-h-16 items-center self-start bg-(--sec-contato-cta) px-[clamp(20px,3vw,28px)] text-[clamp(20px,2.4vw,30px)] font-bold break-all text-(--sec-contato-cta-texto) no-underline hover:text-(--sec-contato-cta-texto)"
        >
          {perfil.links.email.endereco}
        </a>
      </section>
      <footer className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,32px)] pt-14 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-current pt-3 text-sm font-semibold tracking-[0.08em] uppercase">
          <p>{porTema(perfil.contato.assinatura, tema)}</p>
          <ul className="flex flex-wrap gap-x-5">
            <li>
              <LinkExterno
                href={perfil.links.linkedin.href}
                className="inline-flex min-h-11 items-center"
              >
                {perfil.links.linkedin.rotulo}
              </LinkExterno>
            </li>
            <li>
              <LinkExterno
                href={perfil.links.github.href}
                className="inline-flex min-h-11 items-center"
              >
                {perfil.links.github.rotulo}
              </LinkExterno>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
