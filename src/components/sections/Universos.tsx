import { LinkUniverso } from "@/components/LinkUniverso";
import { SECOES, titulos, universosTexto } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";
import { ORDEM, registro } from "@/themes/registry";
import { fatias } from "./fatias";

function Seta() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9h12M10 4l5 5-5 5" />
    </svg>
  );
}

/**
 * "4 universos, pensados por mim.": quatro fatias lado a lado, com
 * "Kaio Cabral" atravessando todas, cada pedaço na fonte e nas cores de
 * um universo. Cada fatia troca o tema.
 */
export function Universos({ tema }: { tema: TemaId }) {
  return (
    <section
      id={SECOES.universos}
      aria-labelledby="titulo-universos"
      className="bg-(--c-fundo) text-(--c-texto)"
    >
      <div className="mx-auto max-w-[1280px] px-8 py-[104px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <h2
            id="titulo-universos"
            className="titulo-universos max-w-[16ch] min-w-0"
          >
            {porTema<string>(titulos.universos, tema)}
          </h2>
          <p className="max-w-[52ch] text-[19px] leading-[1.6] text-(--c-suave-2)">
            {universosTexto}
          </p>
        </div>

        <ul className="fatias">
          {ORDEM.map((id, i) => {
            const fatia = fatias[id];
            const t = registro[id];
            const atual = id === tema;
            return (
              <li key={id} className="flex">
                <LinkUniverso
                  tema={id}
                  atual={atual}
                  descritoPor={`fatia-desc-${id}`}
                  className="fatia"
                >
                  <div
                    className="fatia-quadro"
                    style={{
                      background: fatia.fundo,
                      color: fatia.texto,
                      boxShadow: atual
                        ? `inset 0 0 0 2px var(--c-texto)`
                        : undefined,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="fatia-nome"
                      style={{ left: `${-i * 100}%` }}
                    >
                      <span
                        className={`${fatia.fonte} leading-none tracking-[-0.01em] whitespace-nowrap ${fatia.maiusculas ? "uppercase" : ""}`}
                        style={fatia.nome}
                      >
                        Kaio Cabral
                      </span>
                    </div>
                    <div className="fatia-motivo absolute bottom-4 left-5 opacity-90">
                      {fatia.motivo}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="fatia-rotulo inline-flex flex-wrap items-center gap-2 font-(family-name:--uni-rotulo-fonte) font-bold">
                      {!atual && (
                        <span className="sr-only">Entrar no universo </span>
                      )}
                      {t.nome}
                      {atual ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-(--uni-selo) px-2.5 py-0.5 text-[13px] font-bold text-(--uni-selo-texto)">
                          <span
                            aria-hidden="true"
                            className="size-[7px] rounded-full bg-current"
                          />
                          <span className="fatia-aqui-texto">
                            você está aqui
                          </span>
                        </span>
                      ) : (
                        <Seta />
                      )}
                    </span>
                    <span
                      id={`fatia-desc-${id}`}
                      aria-hidden="true"
                      className="fatia-desc text-base leading-normal text-(--c-suave-2)"
                    >
                      {t.descricao}
                    </span>
                  </div>
                </LinkUniverso>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
