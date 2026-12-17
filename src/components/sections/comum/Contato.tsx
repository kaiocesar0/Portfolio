import { Decor, temPeca } from "@/components/decor/Decor";
import { LinkUniverso } from "@/components/LinkUniverso";
import { perfil, SECOES, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { proximoTema, registro } from "@/themes/registry";
import { cn } from "@/lib/cn";
import { LinkExterno } from "@/components/LinkExterno";

export type EstiloContato = {
  /** Fundo, cor e bordas do bloco todo (contato + rodapé). */
  bloco: string;
  h2: string;
  email: string;
  rodape: string;
  /** Classe extra no link da igrejinha (ex.: opacidade do traço). */
  igrejinha?: string;
};

/**
 * Contato e rodapé. A arte do tema fica numa coluna própria, ao lado do
 * texto, para nunca passar por trás dele.
 */
export function ContatoComum({
  tema,
  estilo,
}: {
  tema: TemaId;
  estilo: EstiloContato;
}) {
  return (
    <div className={estilo.bloco}>
      <section
        id={SECOES.contato}
        aria-labelledby="titulo-contato"
        className="relative mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-x-10 gap-y-12 px-8 pt-[104px]"
      >
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-8">
          <h2 id="titulo-contato" className={estilo.h2}>
            {perfil.contato.titulo}
          </h2>
          <a
            href={perfil.links.email.href}
            className={cn(
              "inline-flex min-h-16 items-center self-start bg-(--sec-contato-cta) px-[clamp(20px,3vw,30px)] text-[clamp(18px,2.2vw,28px)] break-all text-(--sec-contato-cta-texto) no-underline hover:text-(--sec-contato-cta-texto)",
              estilo.email,
            )}
          >
            {perfil.links.email.endereco}
          </a>
        </div>
        {temPeca(tema, "contato") && (
          // A igrejinha escondida: leva para o próximo universo.
          <LinkUniverso
            tema={proximoTema(tema)}
            rotulo={`Igrejinha da Pampulha: ir para o universo ${registro[proximoTema(tema)].nome}`}
            className={cn(
              "block w-[min(60vw,400px)] transition-transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:w-[min(34vw,400px)]",
              estilo.igrejinha,
            )}
          >
            <Decor tema={tema} peca="contato" />
          </LinkUniverso>
        )}
      </section>
      <footer className="relative mx-auto max-w-[1280px] px-8 pt-16 pb-24">
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 pt-3 text-[15px]",
            estilo.rodape,
          )}
        >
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
