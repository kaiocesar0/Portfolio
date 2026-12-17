import { Decor } from "@/components/decor/Decor";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { LinkExterno } from "@/components/LinkExterno";

const botao =
  "inline-flex min-h-[52px] items-center px-5 text-sm font-bold tracking-[0.08em] uppercase no-underline";

export function Hero({ tema }: { tema: TemaId }) {
  const selo = porTema(perfil.selo, tema);
  return (
    <section
      id={SECOES.topo}
      aria-labelledby="titulo-topo"
      className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,32px)] pt-16 pb-24"
    >
      <div className="border-4 border-(--lote-tinta) p-2">
        <div className="flex flex-col gap-6 border-2 border-(--lote-tinta) px-[clamp(20px,4vw,40px)] py-12">
          <div className="flex items-start justify-between gap-6">
            <h1
              id="titulo-topo"
              className="font-display text-[clamp(64px,12vw,176px)] leading-[0.86] font-normal tracking-[-0.01em] uppercase"
            >
              Kaio
              <br />
              Cabral
            </h1>
            {/* O carimbo fica ao lado do nome, nunca atrás dele. */}
            <div className="hidden shrink-0 sm:block">
              <Decor tema={tema} peca="topo" />
            </div>
          </div>
          {selo && (
            <p className="text-[15px] font-bold tracking-[0.24em] text-(--lote-azul-kraft) uppercase">
              {selo}
            </p>
          )}
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-t-2 border-(--lote-tinta) pt-6">
            <p className="max-w-[56ch] flex-[1_1_420px] text-[19px] leading-[1.55]">
              {porTema(perfil.apoio, tema)}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`#${SECOES.projetos}`}
                className={`${botao} bg-(--lote-tinta) px-6 text-(--lote-papel) hover:text-(--lote-papel)`}
              >
                {porTema<string>(titulos.verProjetos, tema)}
              </a>
              <LinkExterno
                href={perfil.links.github.href}
                className={`${botao} border-2 border-(--lote-tinta)`}
              >
                {perfil.links.github.rotulo}
              </LinkExterno>
              <LinkExterno
                href={perfil.links.linkedin.href}
                className={`${botao} border-2 border-(--lote-tinta)`}
              >
                {perfil.links.linkedin.rotulo}
              </LinkExterno>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
