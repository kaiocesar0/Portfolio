import type { TemaId } from "@/themes/ids";
import { ContatoComum, type EstiloContato } from "../comum/Contato";

const estilo: EstiloContato = {
  bloco:
    "border-t border-(--of-latao) bg-(--sec-contato) text-(--sec-contato-texto)",
  h2: "max-w-[14ch] font-display text-[clamp(48px,7vw,112px)] leading-[0.95] font-normal",
  email: "font-extrabold",
  rodape: "border-t border-(--of-latao) font-bold",
};

export function Contato({ tema }: { tema: TemaId }) {
  return <ContatoComum tema={tema} estilo={estilo} />;
}
