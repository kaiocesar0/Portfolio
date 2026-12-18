import type { ReactNode } from "react";
import type { TalvezPendente } from "@/content";

/** Trecho ainda não enviado: amarelo e tracejado, com o que falta entre []. */
export function Pendente({ texto }: { texto: string }) {
  return (
    <mark className="pendente" data-pendente="texto">
      [{texto}]
    </mark>
  );
}

/** Mostra o valor, ou o espaço reservado quando ele ainda está pendente. */
export function Talvez<T>({
  valor,
  children,
}: {
  valor: TalvezPendente<T>;
  children: (v: T) => ReactNode;
}) {
  if (valor !== null && typeof valor === "object" && "pendente" in valor)
    return <Pendente texto={valor.pendente} />;
  return children(valor as T);
}
