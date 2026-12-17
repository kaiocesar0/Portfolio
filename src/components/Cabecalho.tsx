import { navegacao, perfil, SECOES } from "@/content";
import { porTema, type TemaId } from "@/themes/ids";

export function Cabecalho({ tema }: { tema: TemaId }) {
  const itens = porTema(navegacao, tema);
  return (
    <header className="sticky top-0 z-10 border-b-2 border-(--c-linha) bg-(--c-fundo)">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-[clamp(12px,4vw,32px)] py-2 sm:justify-between">
        <a
          href={`#${SECOES.topo}`}
          className="hidden min-h-11 items-center font-display text-base font-bold lowercase sem-sublinhado sm:inline-flex"
        >
          {perfil.nome}
        </a>
        <nav
          aria-label="Seções"
          className="flex flex-nowrap items-center text-[14px] font-semibold whitespace-nowrap min-[400px]:text-[15px]"
        >
          {itens.map((item, i) => {
            const ultimo = i === itens.length - 1;
            return (
              <a
                key={item.id}
                href={`#${SECOES[item.id]}`}
                className={
                  ultimo
                    ? "ml-1.5 inline-flex min-h-11 items-center rounded-(--r-botao) bg-(--c-cta) px-3.5 text-(--c-cta-texto) sem-sublinhado"
                    : "inline-flex min-h-11 items-center px-2 sem-sublinhado hover:underline"
                }
              >
                {item.rotulo}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
