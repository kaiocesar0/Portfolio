import Image from "next/image";
import type { Imagem as ImagemConteudo } from "@/content";
import { cn } from "@/lib/cn";

/**
 * Preenche o contêiner (que precisa ser `relative`). Sem arquivo, mostra
 * um espaço reservado hachurado com o que falta, em amarelo.
 */
export function Imagem({
  imagem,
  sizes,
  className,
  prioridade = false,
}: {
  imagem: ImagemConteudo;
  sizes: string;
  className?: string;
  prioridade?: boolean;
}) {
  if (imagem.src) {
    return (
      <Image
        src={imagem.src}
        alt={imagem.alt}
        fill
        sizes={sizes}
        priority={prioridade}
        className={cn("object-cover", className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`Imagem pendente: ${imagem.alt}`}
      data-pendente="imagem"
      className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(127_127_127/0.18)_14px_16px)] p-3 text-center"
    >
      <span className="pendente text-[13px] leading-tight">
        [{imagem.rotulo}]
      </span>
    </div>
  );
}
