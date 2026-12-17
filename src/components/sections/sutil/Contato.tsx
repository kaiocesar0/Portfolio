import type { TemaId } from "@/themes/ids";
import { ContatoComum, type EstiloContato } from "../comum/Contato";

const estilo: EstiloContato = {
  bloco:
    "bg-(--sec-contato) text-(--sec-contato-texto) [--c-foco:var(--sec-contato-texto)]",
  h2: "max-w-[14ch] font-display text-[clamp(44px,7vw,104px)] leading-[0.95] font-extrabold tracking-[-0.04em]",
  email: "rounded-full font-bold",
  rodape: "border-t-2 border-current font-semibold",
};

export function Contato({ tema }: { tema: TemaId }) {
  return <ContatoComum tema={tema} estilo={estilo} />;
}
