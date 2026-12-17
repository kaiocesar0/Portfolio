import { Imagem } from "@/components/Imagem";
import { TextoRico } from "@/components/TextoRico";
import { projetos, SECOES, titulos, type Projeto } from "@/content";
import { listaPorExtenso } from "@/lib/texto";
import { porTema, type TemaId } from "@/themes/ids";

type Props = { tema: TemaId };

export function Projetos({ tema }: Props) {
  const principal = projetos.find((p) => p.principal);
  const outros = projetos.filter((p) => !p.principal);
  return (
    <section
      id={SECOES.projetos}
      aria-labelledby="titulo-projetos"
      className="mx-auto flex max-w-[1280px] flex-col gap-16 px-8 py-28"
    >
      <h2
        id="titulo-projetos"
        className="font-display text-[clamp(40px,5.6vw,80px)] leading-none font-extrabold tracking-[-0.04em]"
      >
        {porTema<string>(titulos.projetos, tema)}
      </h2>
      {principal && <ProjetoPrincipal projeto={principal} tema={tema} />}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-10">
        {outros.map((projeto) => (
          <ProjetoSecundario key={projeto.id} projeto={projeto} tema={tema} />
        ))}
      </div>
    </section>
  );
}

function ProjetoPrincipal({ projeto, tema }: { projeto: Projeto } & Props) {
  const selo = porTema(projeto.selo, tema);
  const link = porTema(projeto.link, tema);
  return (
    <article className="flex flex-wrap items-center gap-x-16 gap-y-10">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-[18px]">
        <h3 className="font-display text-[clamp(30px,3.6vw,48px)] leading-none font-bold tracking-[-0.04em]">
          {projeto.nome}
        </h3>
        {selo && (
          <p className="self-start rounded-(--r-botao) bg-(--c-selo) px-3.5 py-1.5 text-sm font-bold text-(--c-selo-texto)">
            {selo}
          </p>
        )}
        <p className="max-w-[58ch] text-lg leading-[1.6]">
          {porTema(projeto.descricao, tema)}
        </p>
        <ul className="flex max-w-[58ch] list-disc flex-col gap-1.5 pl-5 text-[17px] leading-normal">
          {projeto.destaques.map((d) => (
            <li key={d.rotulo}>
              <TextoRico texto={porTema(d.texto, tema)} />
            </li>
          ))}
        </ul>
        <p className="text-[15px] text-(--c-suave)">
          {listaPorExtenso(projeto.stack)}
        </p>
        <a
          href={link.href}
          className="inline-flex min-h-11 items-center self-start font-bold"
        >
          {link.rotulo}
        </a>
      </div>
      <div className="flex min-w-0 flex-[1_1_360px] gap-4">
        {projeto.imagens.map((img, i) => (
          <Imagem
            key={img.alt}
            imagem={img}
            tema={tema}
            sizes="(min-width: 1024px) 260px, 45vw"
            className={`min-w-0 flex-[1_1_0] rounded-(--r-celular) bg-(--c-ph) text-(--c-ph-texto) ${i % 2 === 1 ? "mt-12" : ""}`}
          />
        ))}
      </div>
    </article>
  );
}

function ProjetoSecundario({ projeto, tema }: { projeto: Projeto } & Props) {
  const link = porTema(projeto.link, tema);
  const [imagem] = projeto.imagens;
  return (
    <article className="flex flex-col gap-3.5">
      {imagem && (
        <Imagem
          imagem={imagem}
          tema={tema}
          sizes="(min-width: 1280px) 600px, (min-width: 720px) 50vw, 100vw"
          className="w-full rounded-(--r-cartao) bg-(--c-ph) text-(--c-ph-texto)"
        />
      )}
      <h3 className="mt-2 font-display text-[26px] font-bold tracking-[-0.03em]">
        {projeto.nome}
      </h3>
      <p className="max-w-[56ch] text-[17px] leading-[1.6]">
        {porTema(projeto.descricao, tema)}
      </p>
      <a
        href={link.href}
        className="inline-flex min-h-11 items-center self-start font-bold"
      >
        {link.rotulo}
      </a>
    </article>
  );
}
