import type { TextoComPendencia } from "@/content";
import { Pendente } from "./ui/Pendente";

/** Texto com trechos pendentes destacados, como "[Nº de pessoas]". */
export function TextoRico({ texto }: { texto: TextoComPendencia }) {
  return (
    <>
      {texto.map((parte, i) =>
        typeof parte === "string" ? (
          parte
        ) : (
          <Pendente key={i} texto={parte.pendente} />
        ),
      )}
    </>
  );
}
