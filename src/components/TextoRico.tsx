import type { TextoComPendencia } from "@/content";

/** Renderiza texto com trechos pendentes destacados, como "[Nº de pessoas]". */
export function TextoRico({ texto }: { texto: TextoComPendencia }) {
  return (
    <>
      {texto.map((parte, i) =>
        typeof parte === "string" ? (
          parte
        ) : (
          <mark key={i} className="pendente" data-pendente="texto">
            [{parte.pendente}]
          </mark>
        ),
      )}
    </>
  );
}
