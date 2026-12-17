import type { TemaId } from "@/themes/ids";
import { ExperienciaComum, type EstiloExperiencia } from "../comum/Experiencia";

const estilo: EstiloExperiencia = {
  h2: "font-display text-[clamp(42px,5vw,76px)] leading-none font-normal text-(--of-latao)",
  h3: "text-lg font-extrabold",
  lista: "border-t-2",
  periodo: "font-extrabold",
};

export function Experiencia({ tema }: { tema: TemaId }) {
  return <ExperienciaComum tema={tema} estilo={estilo} />;
}
