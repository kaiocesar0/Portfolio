import type { ReactNode } from "react";
import { navegacao, perfil } from "@/content";
import { Logo } from "../marca/Logo";
import { Icone } from "../ui/Icone";
import { Relogio } from "./Relogio";

/**
 * Cabeçalho flutuante: KC, relógio, ícones das seções e Contato.
 * No celular somem o relógio, o atalho e o rótulo "Início".
 */
export function Dock({ atalho }: { atalho?: ReactNode }) {
  return (
    <header className="pointer-events-none sticky top-3.5 z-20 flex justify-center px-2 sm:px-4">
      <nav
        aria-label="Seções"
        className="pointer-events-auto flex max-w-full items-center gap-1 rounded-2xl border border-linha bg-[color-mix(in_srgb,var(--c-superficie)_90%,transparent)] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,.08)] backdrop-blur-[10px]"
      >
        <a
          href="#topo"
          aria-label="Início"
          className="inline-flex min-h-11 items-center rounded-[11px] pr-1.5 pl-0.5 text-texto"
        >
          <Logo tamanho={36} />
        </a>
        <Relogio local={perfil.local} />
        {/* Selo "você está no início": o link de verdade é o KC. */}
        <span
          aria-hidden="true"
          className="hidden min-h-11 items-center gap-2 rounded-[11px] bg-fundo px-3.5 text-sm font-bold text-texto sm:inline-flex"
        >
          <Icone nome="casa" />
          Início
        </span>
        {navegacao.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.rotulo}
            title={item.rotulo}
            className="inline-flex size-11 items-center justify-center rounded-[11px] text-texto-2 transition-colors hover:bg-fundo hover:text-texto"
          >
            <Icone nome={item.icone} tamanho={18} />
          </a>
        ))}
        <span aria-hidden="true" className="mx-1 h-6 w-px bg-linha" />
        {atalho}
        <a
          href="#contato"
          className="inline-flex min-h-11 items-center rounded-[11px] bg-texto px-3 text-sm font-bold text-superficie no-underline sm:px-4"
        >
          Contato
        </a>
      </nav>
    </header>
  );
}
