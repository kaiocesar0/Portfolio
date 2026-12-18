import type { Numero } from "@/content";

/** Desenhos de fundo dos cards de número: os lugares, em traço. */
const desenhos: Record<Numero["ornamento"], React.ReactNode> = {
  ondas: (
    <path
      d="M0 30 Q12 18 24 30 T48 30 T72 30 T96 30 M0 54 Q12 42 24 54 T48 54 T72 54 T96 54 M0 78 Q12 66 24 78 T48 78 T72 78 T96 78"
      strokeWidth="6"
    />
  ),
  ponte: (
    <path d="M28 90V20M68 90V20M6 62Q48 20 90 62M2 72h92" strokeWidth="5" />
  ),
  azulejo: (
    <>
      <path
        d="M0 24 A24 24 0 0 0 24 0 M72 0 A24 24 0 0 0 96 24 M96 72 A24 24 0 0 0 72 96 M24 96 A24 24 0 0 0 0 72"
        strokeWidth="6"
      />
      <path d="M48 22 L74 48 L48 74 L22 48 Z" strokeWidth="5" />
    </>
  ),
  arcos: (
    <>
      <path d="M8 86C8 40 26 22 46 22S84 40 84 86" strokeWidth="5" />
      <path d="M46 86C46 62 54 54 62 54S78 62 78 86" strokeWidth="4" />
    </>
  ),
};

export function Ornamento({
  nome,
  className,
}: {
  nome: Numero["ornamento"];
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      width="120"
      height="120"
      fill="none"
      stroke="var(--c-destaque)"
      className={className}
    >
      {desenhos[nome]}
    </svg>
  );
}
