import { cn } from "@/lib/cn";
import { Icone } from "./Icone";

/** Botão de seta dos carrosséis. */
export function Seta({
  rotulo,
  onClick,
  voltar,
}: {
  rotulo: string;
  onClick: () => void;
  voltar?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center rounded-xl border border-linha bg-superficie text-texto transition-colors hover:border-texto-2 motion-reduce:transition-none"
    >
      <Icone
        nome="seta"
        tamanho={18}
        className={cn(voltar && "-scale-x-100")}
      />
    </button>
  );
}
