import { Imagem } from "@/components/Imagem";
import { TextoRico } from "@/components/TextoRico";
import { projetos, SECOES, titulos, type Projeto } from "@/content";
import { cn } from "@/lib/cn";
import { listaPorExtenso } from "@/lib/texto";
import { porTema, type TemaId } from "@/themes/ids";
import { LinkExterno } from "@/components/LinkExterno";

/** Classes de cada parte da seção. Cada universo passa as suas. */
export type EstiloProjetos = {
  secao: string;
  h2: string;
  principal: {
    artigo: string;
    h3: string;
    /** Envolve o nome num <span> (ex.: marca-texto do Multiverso). */
    h3Span?: string;
    selo: string;
    descricao: string;
    lista: string;
    stack: string;
    link: string;
    celulares: string;
    /** Classes do celular i (0, 1). */
    celular: (i: number) => string;
  };
  secundario: {
    grade: string;
    artigo: string;
    imagem: string;
    h3: string;
    descricao: string;
    link: string;
  };
};

type Props = { tema: TemaId; estilo: EstiloProjetos };

export function ProjetosComum({ tema, estilo }: Props) {
  const principal = projetos.find((p) => p.principal);
  const outros = projetos.filter((p) => !p.principal);
  return (
    <section
      id={SECOES.projetos}
      aria-labelledby="titulo-projetos"
      className={estilo.secao}
    >
      <h2 id="titulo-projetos" className={estilo.h2}>
        {porTema<string>(titulos.projetos, tema)}
      </h2>
      {principal && (
        <Principal projeto={principal} tema={tema} estilo={estilo} />
      )}
      <div className={estilo.secundario.grade}>
        {outros.map((projeto) => (
          <Secundario
            key={projeto.id}
            projeto={projeto}
            tema={tema}
            estilo={estilo}
          />
        ))}
      </div>
    </section>
  );
}

function Principal({ projeto, tema, estilo }: { projeto: Projeto } & Props) {
  const e = estilo.principal;
  const selo = porTema(projeto.selo, tema);
  const link = porTema(projeto.link, tema);
  return (
    <article className={e.artigo}>
      <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-[18px]">
        <h3 className={e.h3}>
          {e.h3Span ? (
            <span className={e.h3Span}>{projeto.nome}</span>
          ) : (
            projeto.nome
          )}
        </h3>
        {selo && <p className={cn("self-start", e.selo)}>{selo}</p>}
        <p className={e.descricao}>{porTema(projeto.descricao, tema)}</p>
        <ul className={cn("flex list-disc flex-col gap-1.5 pl-5", e.lista)}>
          {projeto.destaques.map((d) => (
            <li key={d.rotulo}>
              <TextoRico texto={porTema(d.texto, tema)} />
            </li>
          ))}
        </ul>
        <p className={e.stack}>{listaPorExtenso(projeto.stack)}</p>
        <LinkExterno
          href={link.href}
          className={cn("inline-flex min-h-11 items-center self-start", e.link)}
        >
          {link.rotulo}
        </LinkExterno>
      </div>
      <div className={cn("flex min-w-0 flex-[1_1_340px]", e.celulares)}>
        {projeto.imagens.map((img, i) => (
          <Imagem
            key={img.alt}
            imagem={img}
            tema={tema}
            href={link.href}
            sizes="(min-width: 1024px) 260px, 45vw"
            className={cn("min-w-0 flex-[1_1_0]", e.celular(i))}
          />
        ))}
      </div>
    </article>
  );
}

function Secundario({ projeto, tema, estilo }: { projeto: Projeto } & Props) {
  const e = estilo.secundario;
  const link = porTema(projeto.link, tema);
  const [imagem] = projeto.imagens;
  return (
    <article className={cn("flex flex-col gap-3.5", e.artigo)}>
      {imagem && (
        <Imagem
          imagem={imagem}
          tema={tema}
          href={link.href}
          sizes="(min-width: 1280px) 600px, (min-width: 720px) 50vw, 100vw"
          className={cn("w-full", e.imagem)}
        />
      )}
      <h3 className={e.h3}>{projeto.nome}</h3>
      <p className={e.descricao}>{porTema(projeto.descricao, tema)}</p>
      <LinkExterno
        href={link.href}
        className={cn("inline-flex min-h-11 items-center self-start", e.link)}
      >
        {link.rotulo}
      </LinkExterno>
    </article>
  );
}
