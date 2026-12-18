import { readme } from "@/content";
import { cn } from "@/lib/cn";
import type { TemaId } from "@/themes/ids";
import { TextoRico } from "../TextoRico";
import { Azulejo } from "../decor/sutil/Azulejo";
import { Icone } from "../ui/Icone";
import { Imagem } from "../ui/Imagem";
import { Pendente } from "../ui/Pendente";
import { Pilula } from "../ui/Pilula";

/**
 * Cartão README com foto: o que estou construindo, cuidando, estudando,
 * fora do código e uma curiosidade. No Sutil, a foto fica em arco sobre o
 * azulejo da Pampulha, numa seção clara.
 */
export function Readme({ tema }: { tema: TemaId }) {
  const sutil = tema === "sutil";
  return (
    <div className={cn(sutil && "bg-(--sutil-mg)")}>
      <section
        aria-label="README"
        className={cn(
          "mx-auto max-w-[1000px] px-5 sm:px-8",
          sutil ? "py-20 sm:py-24" : "pb-20 sm:pb-24",
        )}
      >
        <div className="relative grid gap-8 rounded-[22px] border border-linha bg-superficie p-5 shadow-(--sombra-cartao) sm:p-7 md:grid-cols-[240px_minmax(0,1fr)]">
          <Foto sutil={sutil} />
          <div className="flex min-w-0 flex-col gap-3.5">
            <p className="m-0 inline-flex items-center gap-2 font-mono text-[13px] text-texto-2">
              <Icone nome="livro" tamanho={15} />
              README.md
            </p>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-base">
              {readme.itens.map((item) => (
                <li key={item.rotulo} className="flex items-start gap-2.5">
                  <Icone
                    nome={item.icone}
                    tamanho={17}
                    className="mt-[3px] text-destaque"
                  />
                  <span>
                    <strong>{item.rotulo}</strong>{" "}
                    <TextoRico texto={item.texto} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="m-0 mt-1.5 text-base leading-relaxed text-texto-2">
              {readme.paragrafo}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3.5 gap-y-2.5 border-t border-dashed border-linha pt-4">
              <span className="font-mono text-[13px] text-texto-2">
                Notas de degustação:
              </span>
              <ul
                aria-label="Stack"
                className="m-0 flex list-none flex-wrap gap-2 p-0"
              >
                {readme.stack.map((s) => (
                  <li key={s}>
                    <Pilula className="bg-fundo px-[11px] py-[5px] text-[12.5px] text-texto">
                      {s}
                    </Pilula>
                  </li>
                ))}
              </ul>
              <Curriculo />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Foto({ sutil }: { sutil: boolean }) {
  if (sutil) {
    return (
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl md:max-w-none">
        <Azulejo className="absolute inset-0" />
        <div className="absolute bottom-0 left-[12%] h-[84%] w-[76%] overflow-hidden rounded-t-full border-8 border-b-0 border-white bg-(--sutil-mg-foto)">
          <Imagem imagem={readme.foto} sizes="200px" />
        </div>
      </div>
    );
  }
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl bg-[linear-gradient(160deg,var(--c-fundo),color-mix(in_srgb,var(--c-destaque-2)_33%,transparent))] md:max-w-none">
      <Imagem imagem={readme.foto} sizes="240px" />
    </div>
  );
}

function Curriculo() {
  const classe =
    "inline-flex min-h-11 flex-wrap items-center gap-2 rounded-full bg-texto px-4 py-1.5 font-bold text-superficie no-underline sm:ml-auto";
  const { curriculo } = readme;
  // Sem o PDF ainda: o botão aparece, com o que falta em destaque.
  if ("pendente" in curriculo) {
    return (
      <span className={classe}>
        Meu currículo em PDF
        <Pendente texto={curriculo.pendente} />
      </span>
    );
  }
  return (
    <a href={curriculo.href} download className={classe}>
      Meu currículo em PDF
      <Icone nome="seta-baixo" tamanho={15} />
    </a>
  );
}
