"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icone } from "./Icone";

type Estado = "parado" | "copiado" | "erro";

/**
 * Copia um texto (o e-mail) e confirma na tela e para o leitor de tela.
 * Se o navegador não deixar copiar, mostra o texto para copiar à mão.
 */
export function BotaoCopiar({
  texto,
  children,
  className,
  rotulo,
  iconeAntes = false,
}: {
  texto: string;
  /** Ícone antes do texto (no topo) em vez de depois (no rodapé). */
  iconeAntes?: boolean;
  children: ReactNode;
  className?: string;
  /** Nome acessível quando o conteúdo visível não basta. */
  rotulo?: string;
}) {
  const [estado, setEstado] = useState<Estado>("parado");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado("copiado");
    } catch {
      setEstado("erro");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setEstado("parado"), 2500);
  }

  const icone = <Icone nome={estado === "copiado" ? "check" : "copiar"} />;

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={copiar}
        aria-label={rotulo}
        className={cn("cursor-pointer", className)}
      >
        {iconeAntes && icone}
        {children}
        {!iconeAntes && icone}
      </button>
      <span
        role="status"
        className={cn(
          "pointer-events-none absolute top-full left-0 z-10 mt-2 rounded-lg bg-texto px-2.5 py-1.5 font-mono text-xs font-bold whitespace-nowrap text-fundo shadow-lg motion-safe:animate-[aparecer_200ms_ease-out]",
          estado === "parado" && "sr-only",
        )}
      >
        {estado === "copiado" && "E-mail copiado"}
        {estado === "erro" && `Copie à mão: ${texto}`}
      </span>
    </span>
  );
}
