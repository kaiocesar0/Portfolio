import { navegacao, perfil, SECOES } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export function Cabecalho({ tema }: { tema: TemaId }) {
  const itens = porTema(navegacao, tema);
  return (
    <header className="cabecalho">
      <div className="cabecalho-barra flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-between">
        <a
          href={`#${SECOES.topo}`}
          className="cabecalho-marca hidden min-h-11 items-center sm:inline-flex"
        >
          {perfil.nome}
        </a>
        <nav
          aria-label="Seções"
          className="cabecalho-nav flex flex-nowrap items-center whitespace-nowrap"
        >
          {itens.map((item, i) => {
            const ultimo = i === itens.length - 1;
            return (
              <a
                key={item.id}
                href={`#${SECOES[item.id]}`}
                className={
                  ultimo
                    ? "cabecalho-cta ml-1.5 inline-flex min-h-11 items-center px-3.5 max-[360px]:ml-1 max-[360px]:px-2.5"
                    : "inline-flex min-h-11 items-center px-2 max-[360px]:px-1.5"
                }
              >
                {item.rotulo}
              </a>
            );
          })}
        </nav>
      </div>
      <div aria-hidden="true" className="cabecalho-faixa" />
    </header>
  );
}
