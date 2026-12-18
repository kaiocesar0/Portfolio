import { canais, type Canal } from "@/content";
import { LinkExterno } from "../LinkExterno";
import { Icone } from "../ui/Icone";
import { Pendente, Talvez } from "../ui/Pendente";

/** Canais que me formaram: um canal, um vídeo para começar. */
export function Canais() {
  return (
    <section
      id="canais"
      aria-labelledby="titulo-canais"
      className="mx-auto max-w-[1000px] px-5 pb-20 sm:px-8 sm:pb-24"
    >
      <div className="mb-8 text-center">
        <h2
          id="titulo-canais"
          className="m-0 mb-2 titulo text-[clamp(30px,3.2vw,40px)]"
        >
          Canais que me formaram
        </h2>
        <p className="m-0 text-base text-texto-2">
          Um canal, um vídeo para começar.
        </p>
      </div>
      <div className="flex flex-col gap-3.5">
        {canais.map((c, i) => (
          <Cartao key={i} canal={c} />
        ))}
      </div>
    </section>
  );
}

function Cartao({ canal: c }: { canal: Canal }) {
  return (
    <article className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-4 rounded-[18px] border border-linha bg-superficie p-3.5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-5">
      <div
        aria-hidden="true"
        className="flex aspect-video items-center justify-center rounded-xl bg-[linear-gradient(135deg,color-mix(in_srgb,var(--c-destaque)_27%,transparent),var(--c-fundo))] text-texto"
      >
        <Icone nome="play" tamanho={28} />
      </div>
      <div className="flex min-w-0 flex-col items-start gap-2">
        <h3 className="m-0 titulo text-xl tracking-normal">
          <Talvez valor={c.nome}>{(n) => n}</Talvez>
        </h3>
        <p className="m-0 text-[15px] leading-normal text-texto-2">
          <Talvez valor={c.motivo}>{(m) => m}</Talvez>
        </p>
        <span className="font-mono text-xs text-texto-2">
          <Talvez valor={c.tema}>{(t) => t}</Talvez>
        </span>
        {"pendente" in c.link ? (
          <span className="inline-flex min-h-11 flex-wrap items-center gap-2 font-bold">
            Visitar canal
            <Pendente texto={c.link.pendente} />
          </span>
        ) : (
          <LinkExterno
            href={c.link.href}
            className="inline-flex min-h-11 items-center gap-2 font-bold"
          >
            {c.link.rotulo}
            <Icone nome="externo" tamanho={14} />
          </LinkExterno>
        )}
      </div>
    </article>
  );
}
