import Image from "next/image";
import type { CSSProperties } from "react";
import type { Imagem as ImagemConteudo, Proporcao } from "@/content";
import { cn } from "@/lib/cn";
import { destinoDoLink } from "@/lib/texto";
import { porTema, type TemaId } from "@/themes/ids";

const proporcoes: Record<Proporcao, string> = {
  "16/10": "16 / 10",
  "9/19": "9 / 19",
  "4/5": "4 / 5",
};

type Props = {
  imagem: ImagemConteudo;
  tema: TemaId;
  className?: string;
  style?: CSSProperties;
  /** Valor de `sizes` do next/image quando houver arquivo. */
  sizes: string;
  /** Torna a imagem um link (ex.: o projeto ou o GitHub). */
  href?: string;
};

/**
 * Mostra a imagem quando `src` existe. Sem arquivo, mostra um placeholder
 * hachurado com a etiqueta amarela "Imagem pendente", na proporção final.
 */
export function Imagem({ imagem, tema, className, style, sizes, href }: Props) {
  const rotulo = porTema(imagem.rotulo, tema);
  const estilo = { aspectRatio: proporcoes[imagem.proporcao], ...style };
  const conteudo = (
    <>
      {imagem.src ? (
        <Image
          src={imagem.src}
          alt={imagem.alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div
          role="img"
          aria-label={`Imagem pendente: ${imagem.alt}`}
          data-pendente="imagem"
          className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(127_127_127/0.22)_14px_16px)] p-3"
        >
          <span className="flex max-w-full flex-col items-center gap-0.5 rounded-sm pendente px-2 py-1 text-center text-[13px] leading-tight">
            <span className="text-[11px] tracking-wide uppercase">
              Imagem pendente
            </span>
            <span className="font-semibold">{rotulo}</span>
          </span>
        </div>
      )}
    </>
  );

  if (href) {
    // O nome do link junta a descrição da imagem e para onde ela leva.
    return (
      <a
        href={href}
        aria-label={`${imagem.alt} (abre ${destinoDoLink(href)} em nova guia)`}
        target="_blank"
        rel="noopener noreferrer"
        data-imagem-link=""
        className={cn(
          "relative block overflow-hidden no-underline transition-[filter] hover:brightness-[1.04]",
          className,
        )}
        style={estilo}
      >
        {conteudo}
      </a>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)} style={estilo}>
      {conteudo}
    </div>
  );
}
