import { certificados, estudo } from "@/content";
import { Icone } from "../ui/Icone";

/** "Como estou estudando" no destaque do universo, e os certificados. */
export function Estudos() {
  return (
    <section
      id="certificados"
      aria-label="Estudos e certificados"
      className="mx-auto grid max-w-[1240px] gap-6 px-5 pb-20 sm:px-8 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
    >
      <div className="relative flex flex-col gap-3.5 overflow-hidden rounded-[22px] bg-destaque p-7 text-sobre-destaque sm:p-8">
        <span className="font-mono text-[12.5px] font-bold opacity-85">
          Agora
        </span>
        <h2 className="m-0 titulo text-[32px] leading-[1.1]">
          Como estou estudando
        </h2>
        <p className="m-0 text-[17px] leading-[1.55]">{estudo.texto}</p>
        <div
          aria-hidden="true"
          className="mt-auto flex aspect-[3/4] w-[120px] rotate-[4deg] flex-col justify-between self-end rounded-md border border-linha bg-superficie p-3 text-texto shadow-[8px_10px_24px_rgba(0,0,0,.25)]"
        >
          <span className="h-1.5 w-8 rounded-full bg-destaque" />
          <span className="titulo text-[52px] leading-none">
            {estudo.capa.titulo}
          </span>
          <span className="font-mono text-[11.5px] text-texto-2">
            {estudo.capa.origem}
          </span>
        </div>
      </div>
      <div>
        <h2
          id="titulo-certificados"
          className="m-0 mb-[18px] titulo text-[32px]"
        >
          Certificados
        </h2>
        <ul
          aria-labelledby="titulo-certificados"
          className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-[repeat(auto-fill,minmax(210px,1fr))]"
        >
          {certificados.map((c) => (
            <li
              key={c.nome}
              className="flex min-w-0 flex-col gap-2.5 rounded-2xl border border-linha bg-superficie px-4 pt-4 pb-5 sm:px-[18px] sm:pt-[18px]"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-9 items-center justify-center rounded-[10px] border border-linha bg-fundo text-destaque"
              >
                <Icone nome="medalha" tamanho={18} />
              </span>
              <span className="text-base leading-[1.35] font-bold [overflow-wrap:break-word] hyphens-auto">
                {c.nome}
              </span>
              <span className="font-mono text-[12.5px] text-texto-2">
                {c.origem}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
