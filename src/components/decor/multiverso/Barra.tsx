import { SvgBruto } from "./SvgBruto";
import { barra1, barra2, barra3 } from "./svgs";

const barras = { 1: barra1, 2: barra2, 3: barra3 } as const;

/** Faixa de "quadro travado" entre seções. */
export function Barra({ n }: { n: 1 | 2 | 3 }) {
  const dados = barras[n];
  const altura = n === 1 ? 28 : 22;
  return (
    <SvgBruto
      dados={dados}
      preserveAspectRatio="none"
      className="block w-full"
      style={{ height: altura }}
    />
  );
}
