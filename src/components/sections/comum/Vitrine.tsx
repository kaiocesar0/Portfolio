import { Decor } from "@/components/decor/Decor";
import { Imagem } from "@/components/Imagem";
import { projetos, vitrine, type Imagem as ImagemConteudo } from "@/content";
import { cn } from "@/lib/cn";
import { porTema, type TemaId } from "@/themes/ids";

export type EstiloVitrine = {
  faixa: string;
  linha: string;
  print: string;
  celular: string;
};

/** Faixa com o print do site da Defensoria e a Confraria no celular. */
export function Vitrine({
  tema,
  estilo,
}: {
  tema: TemaId;
  estilo: EstiloVitrine;
}) {
  const [print, celular] = vitrine;
  // Cada print leva ao link do projeto dele.
  const linkDe = (img: ImagemConteudo) => {
    const projeto = projetos.find((p) => p.id === img.projeto);
    return projeto ? porTema(projeto.link, tema).href : undefined;
  };
  return (
    <div className={cn("relative overflow-hidden", estilo.faixa)}>
      <Decor tema={tema} peca="vitrine" />
      <div
        className={cn(
          "relative mx-auto flex max-w-[1216px] flex-wrap",
          estilo.linha,
        )}
      >
        {print && (
          <Imagem
            imagem={print}
            tema={tema}
            href={linkDe(print)}
            sizes="(min-width: 1280px) 900px, 100vw"
            className={cn("min-w-0 flex-[3_1_520px]", estilo.print)}
          />
        )}
        {celular && (
          <Imagem
            imagem={celular}
            tema={tema}
            href={linkDe(celular)}
            sizes="260px"
            className={cn(
              "max-w-[260px] min-w-0 flex-[1_1_180px]",
              estilo.celular,
            )}
          />
        )}
      </div>
    </div>
  );
}
