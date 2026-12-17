import { SvgBruto } from "./SvgBruto";
import { spraySobre } from "./svgs";

/** Spray rosa e ciano no canto do "Sobre". */
export default function Spray() {
  return (
    <SvgBruto
      dados={spraySobre}
      className="pointer-events-none absolute top-[-50px] right-[-40px] hidden h-auto w-[300px] opacity-85 lg:block"
    />
  );
}
