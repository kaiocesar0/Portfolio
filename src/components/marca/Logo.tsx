import { ASSINATURA, SIMBOLO, SIMBOLO_PEQUENO } from "./caminhos";

type Props = {
  /** Altura em px. Em 24 px ou menos o símbolo usa a versão de traço grosso. */
  tamanho: number;
  variante?: "simbolo" | "assinatura";
  /** Nome acessível. Sem ele, o logo é decorativo. */
  titulo?: string;
  className?: string;
};

/**
 * Logo KC do kit da marca: o K na cor do texto (currentColor) e o C na cor
 * do universo (--kc-c). Sem moldura.
 */
export function Logo({
  tamanho,
  variante = "simbolo",
  titulo,
  className,
}: Props) {
  const acessivel = titulo
    ? ({ role: "img", "aria-label": titulo } as const)
    : ({ "aria-hidden": true } as const);

  if (variante === "assinatura") {
    const [, , largura, altura] = ASSINATURA.viewBox.split(" ").map(Number);
    return (
      <svg
        {...acessivel}
        viewBox={ASSINATURA.viewBox}
        height={tamanho}
        width={(tamanho * largura!) / altura!}
        className={className}
        style={{ flex: "none" }}
      >
        <g transform={ASSINATURA.simboloTransform}>
          <path fill="var(--kc-c)" d={SIMBOLO.c} />
          <path fill="currentColor" d={SIMBOLO.k} />
        </g>
        {ASSINATURA.letras.map((d) => (
          <path key={d} fill="currentColor" d={d} />
        ))}
        <path fill="var(--kc-c)" d={ASSINATURA.ponto} />
      </svg>
    );
  }

  const pequeno = tamanho <= 24;
  const s = pequeno ? SIMBOLO_PEQUENO : SIMBOLO;
  return (
    <svg
      {...acessivel}
      viewBox="0 0 256 256"
      width={tamanho}
      height={tamanho}
      className={className}
      style={{ flex: "none" }}
    >
      <g
        transform={
          pequeno
            ? `translate(128 128) scale(${SIMBOLO_PEQUENO.escala}) translate(-128 -128)`
            : undefined
        }
      >
        <path fill="var(--kc-c)" d={s.c} />
        <path fill="currentColor" d={s.k} />
      </g>
    </svg>
  );
}
