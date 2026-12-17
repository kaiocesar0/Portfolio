import type { CSSProperties } from "react";

type Dados = { viewBox: string; svg: string };

/** Desenha um SVG do design (conteúdo estático, gerado de multiverso.html). */
export function SvgBruto({
  dados,
  className,
  style,
  preserveAspectRatio,
}: {
  dados: Dados;
  className?: string;
  style?: CSSProperties;
  preserveAspectRatio?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox={dados.viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      style={style}
      dangerouslySetInnerHTML={{ __html: dados.svg }}
    />
  );
}
