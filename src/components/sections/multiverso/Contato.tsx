import type { TemaId } from "@/themes/ids";
import { ContatoComum, type EstiloContato } from "../comum/Contato";

// O céu pontilhado do design passava atrás do rodapé; aqui fica só o
// degradê do pôr do sol.
const estilo: EstiloContato = {
  bloco:
    "bg-[linear-gradient(0deg,#b8324a_0%,#6a1c4a_30%,#2b1146_70%,#140a26_100%)] text-(--sec-contato-texto)",
  h2: "trava max-w-[11ch] font-display text-[clamp(48px,7.4vw,112px)] leading-[0.95] font-black tracking-[-0.02em]",
  email: "font-extrabold shadow-[-7px_6px_0_#33d6e8,7px_-6px_0_#e8384f]",
  rodape: "mt-6 border-t-2 border-[rgba(246,240,255,.5)] font-bold",
};

export function Contato({ tema }: { tema: TemaId }) {
  return <ContatoComum tema={tema} estilo={estilo} />;
}
