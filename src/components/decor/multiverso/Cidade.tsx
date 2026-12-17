import { SvgBruto } from "./SvgBruto";
import { cidade, sprayTopo } from "./svgs";

/**
 * Prédios em perspectiva na coluna da direita do topo, com o céu pontilhado
 * e o spray. Fica numa coluna própria: o texto do topo não tem arte atrás.
 */
export default function Cidade() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle,#ff7a59_2.4px,transparent_2.6px)] [mask-image:linear-gradient(to_top,#000,transparent_55%)] bg-size-[14px_14px] opacity-35"
      />
      <div className="absolute inset-[0_-32px_0_0]">
        <SvgBruto
          dados={cidade}
          preserveAspectRatio="xMidYMax slice"
          className="block h-full w-full"
        />
      </div>
      <SvgBruto
        dados={sprayTopo}
        className="absolute right-[-40px] bottom-[-70px] h-auto w-[300px] opacity-90"
      />
    </>
  );
}
