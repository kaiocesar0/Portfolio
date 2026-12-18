import { perfil, projetos, type Projeto } from "@/content";
import { cn } from "@/lib/cn";
import { TextoRico } from "../TextoRico";
import { LinkExterno } from "../LinkExterno";
import { Carrossel } from "../ui/Carrossel";
import { Icone } from "../ui/Icone";
import { Imagem } from "../ui/Imagem";
import { Pilula } from "../ui/Pilula";

/**
 * Projetos em bento: a Confraria em destaque, os outros dois ao lado. No
 * celular, um carrossel.
 */
export function Projetos() {
  return (
    <section
      id="projetos"
      aria-labelledby="titulo-projetos"
      className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 sm:pb-24"
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <h2
          id="titulo-projetos"
          className="m-0 titulo text-[clamp(34px,3.8vw,48px)]"
        >
          Projetos
        </h2>
        <LinkExterno
          href={perfil.links.github.href}
          className="inline-flex min-h-11 items-center gap-2 font-bold"
        >
          Todos no GitHub
          <Icone nome="externo" tamanho={15} />
        </LinkExterno>
      </div>
      <Carrossel
        item="projeto"
        total={projetos.length}
        className="md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-4"
      >
        {projetos.map((p) => (
          <Cartao key={p.id} projeto={p} />
        ))}
      </Carrossel>
    </section>
  );
}

function Cartao({ projeto: p }: { projeto: Projeto }) {
  return (
    <article
      aria-labelledby={`projeto-${p.id}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-[20px] border border-linha bg-superficie transition-[translate,box-shadow] motion-reduce:transition-none max-md:w-[88%] max-md:shrink-0 max-md:snap-start md:hover:-translate-y-1 md:hover:shadow-(--sombra-cartao)",
        p.principal && "md:row-span-2",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden border-b border-linha bg-[linear-gradient(135deg,var(--c-fundo),color-mix(in_srgb,var(--c-destaque-2)_20%,var(--c-fundo)))]",
          p.principal
            ? "aspect-[4/3] md:aspect-auto md:min-h-[380px] md:flex-1"
            : "aspect-[4/3] md:aspect-[16/7]",
        )}
      >
        {p.formato === "celular" ? (
          <Celulares projeto={p} />
        ) : (
          <Imagem
            imagem={p.imagens[0]!}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
          />
        )}
      </div>
      <div
        className={cn(
          "flex flex-col gap-2.5 px-5 pt-5 pb-4 max-md:flex-1 md:px-6 md:pt-[22px] md:pb-6",
          !p.principal && "md:flex-1",
        )}
      >
        <span className="font-mono text-[12.5px] text-destaque">
          {p.contexto}
        </span>
        <h3
          id={`projeto-${p.id}`}
          className={cn(
            "m-0 titulo leading-[1.15] tracking-normal",
            p.principal ? "text-[22px] md:text-[26px]" : "text-[22px]",
          )}
        >
          {p.nome}
        </h3>
        <p className="m-0 text-base leading-[1.55] text-texto-2">
          <TextoRico texto={p.texto} />
        </p>
        <ul
          aria-label="Tecnologias"
          className="m-0 flex list-none flex-wrap gap-1.5 p-0"
        >
          {p.stack.map((s) => (
            <li key={s}>
              <Pilula className="bg-fundo">{s}</Pilula>
            </li>
          ))}
        </ul>
        <LinkExterno
          href={p.link.href}
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start font-bold"
        >
          {p.link.rotulo}
          <Icone nome="externo" tamanho={15} />
        </LinkExterno>
      </div>
    </article>
  );
}

/** Posição de cada tela no leque: as laterais atrás, inclinadas. */
const LEQUE = [
  "-mr-[7%] rotate-[-5deg] scale-[.9] group-hover:-translate-x-[4%] group-hover:rotate-[-7deg]",
  "z-[1] group-hover:-translate-y-[3%]",
  "-ml-[7%] rotate-[5deg] scale-[.9] group-hover:translate-x-[4%] group-hover:rotate-[7deg]",
];

/** Telas de celular em leque; o tamanho acompanha a altura da capa. */
function Celulares({ projeto: p }: { projeto: Projeto }) {
  return (
    <div className="[container-type:size] absolute inset-0 flex items-center justify-center">
      {p.imagens.map((img, i) => (
        <div
          key={img.rotulo}
          className={cn(
            "relative aspect-[720/1520] w-[min(34%,calc(82cqh*720/1520))] shrink-0 overflow-hidden rounded-[clamp(12px,3.4cqh,26px)] border-[clamp(3px,.9cqh,6px)] border-texto bg-texto shadow-[0_18px_40px_rgba(0,0,0,.28)] transition-transform duration-500 motion-reduce:transition-none",
            LEQUE[i % LEQUE.length],
          )}
        >
          <Imagem
            imagem={img}
            sizes="(min-width: 1024px) 220px, 30vw"
            className="object-top"
          />
        </div>
      ))}
    </div>
  );
}
