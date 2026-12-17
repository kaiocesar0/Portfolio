import { Barra } from "@/components/decor/multiverso/Barra";
import { experiencia, formacao, SECOES, stack, titulos } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

const bordas = [
  "border-(--mv-vermelho)",
  "border-(--mv-amarelo)",
  "border-(--mv-ciano)",
  "border-(--mv-lilas)",
];

export function Experiencia({ tema }: { tema: TemaId }) {
  const itens = porTema(experiencia, tema);
  return (
    <>
      <Barra n={3} />
      <section
        id={SECOES.experiencia}
        aria-labelledby="titulo-experiencia"
        className="mx-auto flex max-w-[1280px] flex-col gap-12 px-8 py-[104px]"
      >
        <h2
          id="titulo-experiencia"
          className="font-display text-[clamp(40px,7vw,104px)] leading-none font-black tracking-[-0.02em] desal"
        >
          {porTema<string>(titulos.experiencia, tema)}
        </h2>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 gap-y-10">
          {itens.map((item, i) => (
            <li
              key={item.periodo}
              className={`flex flex-col gap-2 border-t-4 pt-[18px] ${bordas[i % bordas.length]}`}
            >
              <span className="font-display text-lg font-bold text-(--mv-amarelo)">
                {item.periodo}
              </span>
              <strong className="text-[19px]">
                {porTema(item.cargo, tema)}
              </strong>
              <span className="font-bold text-(--mv-lilas)">
                {item.organizacao}
              </span>
              <span className="text-base leading-[1.55] text-(--mv-claro)">
                {porTema(item.resumo, tema)}
              </span>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-x-16 gap-y-6 pt-2 text-(--mv-claro)">
          <p className="flex-[1_1_360px] text-base leading-[1.8]">
            <strong className="text-(--c-texto)">
              {porTema<string>(titulos.formacao, tema)}:
            </strong>{" "}
            {formacao.map((f) => `${f.curso} · ${f.instituicao}`).join("; ")}
          </p>
          <p className="flex-[1_1_360px] text-base leading-[1.8]">
            <strong className="text-(--c-texto)">
              {porTema<string>(titulos.stack, tema)}:
            </strong>{" "}
            {stack.flat().join(", ")}
          </p>
        </div>
      </section>
    </>
  );
}
