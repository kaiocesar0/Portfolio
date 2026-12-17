import { Imagem } from "@/components/Imagem";
import { TextoRico } from "@/components/TextoRico";
import { projetos, SECOES, titulos, type Projeto } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { LinkExterno } from "@/components/LinkExterno";

type Props = { tema: TemaId };

const etiqueta =
  "text-[13px] font-bold tracking-[0.16em] text-(--lote-azul) uppercase";

export function Projetos({ tema }: Props) {
  const principal = projetos.find((p) => p.principal);
  const outros = projetos.filter((p) => !p.principal);
  return (
    <section
      id={SECOES.projetos}
      aria-labelledby="titulo-projetos"
      className="mx-auto flex max-w-[1240px] flex-col gap-10 px-[clamp(16px,4vw,32px)] pb-[104px]"
    >
      <h2
        id="titulo-projetos"
        className="font-display text-[clamp(32px,7vw,96px)] leading-none font-normal uppercase"
      >
        {porTema<string>(titulos.projetos, tema)}
      </h2>
      {principal && <LotePrincipal projeto={principal} tema={tema} />}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-8">
        {outros.map((p) => (
          <LoteSecundario key={p.id} projeto={p} tema={tema} />
        ))}
      </div>
    </section>
  );
}

function LotePrincipal({ projeto, tema }: { projeto: Projeto } & Props) {
  const link = porTema(projeto.link, tema);
  return (
    <article className="grid border-3 border-(--lote-tinta) bg-(--lote-papel) lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div className="flex min-w-0 flex-col gap-[18px] border-b-3 border-(--lote-tinta) p-[clamp(20px,4vw,40px)] lg:border-r-3 lg:border-b-0">
        <h3 className="font-display text-[clamp(40px,5vw,68px)] leading-[0.95] font-normal uppercase">
          {projeto.nome}
        </h3>
        <p className={`flex flex-wrap justify-between gap-2 ${etiqueta}`}>
          {projeto.etiquetaLote.map((e) => (
            <span key={e}>{e}</span>
          ))}
        </p>
        <p className="max-w-[60ch] text-lg leading-[1.6]">
          {porTema(projeto.descricao, tema)}
        </p>
        <dl className="grid border-t-2 border-(--lote-tinta) text-[15px] leading-[1.45] sm:grid-cols-2">
          {projeto.destaques.map((d, i) => (
            <div
              key={d.rotulo}
              className={`border-b border-(--lote-tinta) py-3 ${i % 2 === 0 ? "sm:pr-3" : "sm:border-l sm:pl-3"}`}
            >
              <dt className="text-xs font-bold tracking-[0.1em] text-(--lote-azul) uppercase">
                {d.rotulo}
              </dt>
              <dd className="mt-1">
                <TextoRico texto={porTema(d.texto, tema)} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-[15px]">{projeto.stack.join(" · ")}</p>
        <LinkExterno
          href={link.href}
          className="inline-flex min-h-11 items-center self-start font-bold"
        >
          {link.rotulo}
        </LinkExterno>
      </div>
      <div className="flex min-w-0 items-start gap-4 bg-(--lote-tinta) p-[clamp(20px,3vw,32px)]">
        {projeto.imagens.map((img) => (
          <Imagem
            key={img.alt}
            imagem={img}
            tema={tema}
            href={link.href}
            sizes="(min-width: 1024px) 220px, 45vw"
            className="min-w-0 flex-[1_1_0] bg-(--c-ph) text-(--c-ph-texto)"
          />
        ))}
      </div>
    </article>
  );
}

function LoteSecundario({ projeto, tema }: { projeto: Projeto } & Props) {
  const link = porTema(projeto.link, tema);
  const [imagem] = projeto.imagens;
  return (
    <article className="flex flex-col border-3 border-(--lote-tinta) bg-(--lote-papel)">
      {imagem && (
        <Imagem
          imagem={imagem}
          tema={tema}
          href={link.href}
          sizes="(min-width: 1240px) 590px, (min-width: 720px) 50vw, 100vw"
          className="w-full border-b-3 border-(--lote-tinta) bg-(--lote-tinta) text-(--lote-papel)"
        />
      )}
      <div className="flex flex-col gap-3.5 p-[clamp(20px,3vw,28px)]">
        <h3 className="font-display text-[38px] leading-none font-normal uppercase">
          {projeto.nomeCurto ?? projeto.nome}
        </h3>
        <p className={etiqueta}>{projeto.etiquetaLote.join(" · ")}</p>
        <p className="text-[17px] leading-[1.6]">
          {porTema(projeto.descricao, tema)}
        </p>
        <LinkExterno
          href={link.href}
          className="inline-flex min-h-11 items-center self-start font-bold"
        >
          {link.rotulo}
        </LinkExterno>
      </div>
    </article>
  );
}
