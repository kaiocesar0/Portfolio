import { Decor } from "@/components/decor/Decor";
import { experiencia, formacao, SECOES, stack, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export type EstiloExperiencia = {
  h2: string;
  h3: string;
  /** Borda de cima da lista. */
  lista: string;
  periodo: string;
};

export function ExperienciaComum({
  tema,
  estilo,
}: {
  tema: TemaId;
  estilo: EstiloExperiencia;
}) {
  const itens = porTema(experiencia, tema);
  return (
    <section
      id={SECOES.experiencia}
      aria-labelledby="titulo-experiencia"
      className="bg-(--sec-exp) text-(--sec-exp-texto) [--c-foco:var(--sec-exp-foco)]"
    >
      <Decor tema={tema} peca="experiencia" />
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-x-[72px] gap-y-12 px-8 pt-10 pb-[104px]">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-7">
          <h2 id="titulo-experiencia" className={estilo.h2}>
            {porTema<string>(titulos.experiencia, tema)}
          </h2>
          <div className="flex flex-col gap-1.5">
            <h3 className={estilo.h3}>
              {porTema<string>(titulos.formacao, tema)}
            </h3>
            <ul className="text-base leading-[1.8]">
              {formacao.map((f) => (
                <li key={f.curso}>
                  {f.curso} · {f.instituicao}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className={estilo.h3}>
              {porTema<string>(titulos.stack, tema)}
            </h3>
            <ul className="text-base leading-[1.8]">
              {stack.map((linha) => (
                <li key={linha[0]}>{linha.join(", ")}</li>
              ))}
            </ul>
          </div>
        </div>
        <ol
          className={`flex min-w-0 flex-[1_1_560px] flex-col border-(--sec-exp-topo) ${estilo.lista}`}
        >
          {itens.map((item) => {
            const cargo = porTema(item.cargo, tema);
            return (
              <li
                key={item.periodo}
                className="flex flex-wrap gap-x-6 gap-y-1 border-b border-(--sec-exp-linha) py-5"
              >
                <span
                  className={`flex-[0_0_120px] text-(--sec-exp-data) ${estilo.periodo}`}
                >
                  {item.periodo}
                </span>
                <span className="flex-[1_1_300px] text-[17px] leading-[1.55]">
                  <strong>
                    {item.organizacao
                      ? `${cargo} · ${item.organizacao}`
                      : cargo}
                  </strong>
                  <br />
                  {porTema(item.resumo, tema)}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
