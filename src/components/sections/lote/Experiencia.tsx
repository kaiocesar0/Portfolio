import { experiencia, formacao, SECOES, stack, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

const subtitulo =
  "mb-3 text-sm font-bold tracking-[0.2em] text-(--lote-azul-kraft) uppercase";

export function Experiencia({ tema }: { tema: TemaId }) {
  const itens = porTema(experiencia, tema);
  return (
    <section
      id={SECOES.experiencia}
      aria-labelledby="titulo-experiencia"
      className="mx-auto max-w-[1240px] px-[clamp(16px,4vw,32px)] py-[104px]"
    >
      <h2
        id="titulo-experiencia"
        className="mb-8 font-display text-[clamp(48px,7vw,96px)] leading-none font-normal uppercase"
      >
        {porTema<string>(titulos.experiencia, tema)}
      </h2>
      <ol className="border-t-4 border-(--lote-tinta)">
        {itens.map((item) => {
          const cargo = porTema(item.cargo, tema);
          return (
            <li
              key={item.periodo}
              className="flex flex-wrap gap-x-8 gap-y-1.5 border-b-2 border-(--lote-tinta) py-[22px]"
            >
              <p className="flex-[0_0_190px] font-bold tracking-[0.08em]">
                {item.periodo}
              </p>
              <div className="min-w-0 flex-[1_1_520px]">
                <h3 className="mb-1.5 text-[22px] font-bold">
                  {item.organizacao ? `${cargo} · ${item.organizacao}` : cargo}
                </h3>
                <p className="max-w-[72ch] text-base leading-[1.6]">
                  {porTema(item.resumo, tema)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-x-16 gap-y-10 pt-14">
        <div className="min-w-0 flex-[1_1_420px]">
          <h3 className={subtitulo}>
            {porTema<string>(titulos.formacao, tema)}
          </h3>
          <ul className="text-[17px] leading-[1.8]">
            {formacao.map((f) => (
              <li key={f.curso}>
                {f.curso} · {f.instituicao}
                {"periodo" in f && f.periodo ? `, ${f.periodo}` : ""}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <h3 className={subtitulo}>{porTema<string>(titulos.stack, tema)}</h3>
          <ul className="text-[17px] leading-[1.8]">
            {stack.map((linha) => (
              <li key={linha[0]}>{linha.join(", ")}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
