import type { TemaId } from "@/themes/ids";
import { ExperienciaComum, type EstiloExperiencia } from "../comum/Experiencia";

const estilo: EstiloExperiencia = {
  h2: "font-display text-[clamp(40px,5vw,72px)] leading-none font-extrabold tracking-[-0.04em]",
  h3: "font-display text-base font-bold",
  lista: "border-t-4",
  periodo: "font-bold",
};

export function Experiencia({ tema }: { tema: TemaId }) {
  return <ExperienciaComum tema={tema} estilo={estilo} />;
}
