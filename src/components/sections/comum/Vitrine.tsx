import { Decor } from "@/components/decor/Decor";
import { Imagem } from "@/components/Imagem";
import { vitrine } from "@/content";
import { cn } from "@/lib/cn";
import type { TemaId } from "@/themes/ids";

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
            sizes="(min-width: 1280px) 900px, 100vw"
            className={cn("min-w-0 flex-[3_1_520px]", estilo.print)}
          />
        )}
        {celular && (
          <Imagem
            imagem={celular}
            tema={tema}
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
