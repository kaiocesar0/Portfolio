"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { cn } from "@/lib/cn";
import type { TemaId } from "@/themes/ids";
import { ORDEM, registro } from "@/themes/registry";
import { hrefDoUniverso, useTrocarUniverso } from "@/themes/useTrocarUniverso";
import { EfeitoDoEmblema } from "./decor/EfeitoDoEmblema";
import { Avatar } from "./marca/Avatar";
import { alternarSom, useSomLigado } from "./transicao/som";

const CHAVE_AVISO = "universos-aviso-visto";
const AVISO_APARECE_MS = 900;
const AVISO_SOME_MS = 7000;

/**
 * Botão fixo que troca de universo: mostra só o atual e, ao ser acionado, os
 * outros três sobem logo acima dele.
 */
export function TrocarUniverso({ tema }: { tema: TemaId }) {
  const [aberto, setAberto] = useState(false);
  const [aviso, setAviso] = useState(false);
  const { trocar, destino } = useTrocarUniverso();
  const somLigado = useSomLigado();
  const raiz = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLElement>(null);
  const idPainel = useId();

  // Quem chegou por /?universo=x já está no tema do link (o proxy gravou o
  // cookie). Tira o parâmetro da URL para a próxima troca não ser desfeita.
  // Fica para depois da hidratação, quando o roteador do Next já acompanha
  // o histórico (os efeitos dos filhos rodam antes dos do roteador).
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("universo")) return;
    url.searchParams.delete("universo");
    const t = setTimeout(() => {
      window.history.replaceState(
        null,
        "",
        url.pathname + url.search + url.hash,
      );
    }, 0);
    return () => clearTimeout(t);
  }, []);

  // Aviso da primeira visita: aparece uma vez e fica guardado no localStorage.
  useEffect(() => {
    let visto = true;
    try {
      visto = localStorage.getItem(CHAVE_AVISO) !== null;
    } catch {
      // Sem acesso ao localStorage (modo privado restrito): não mostra.
    }
    if (visto) return;
    const mostrar = setTimeout(() => {
      try {
        localStorage.setItem(CHAVE_AVISO, "1");
      } catch {}
      setAviso(true);
    }, AVISO_APARECE_MS);
    const esconder = setTimeout(() => setAviso(false), AVISO_SOME_MS);
    return () => {
      clearTimeout(mostrar);
      clearTimeout(esconder);
    };
  }, []);

  // Ao abrir, o foco vai para o primeiro universo da lista.
  useEffect(() => {
    if (aberto) painel.current?.querySelector("a")?.focus();
  }, [aberto]);

  // Clique fora fecha o painel.
  useEffect(() => {
    if (!aberto) return;
    function fora(e: PointerEvent) {
      if (!raiz.current?.contains(e.target as Node)) setAberto(false);
    }
    document.addEventListener("pointerdown", fora);
    return () => document.removeEventListener("pointerdown", fora);
  }, [aberto]);

  function fechar(devolverFoco: boolean) {
    setAberto(false);
    if (devolverFoco) botao.current?.focus();
  }

  function aoTeclar(e: KeyboardEvent) {
    if (e.key === "Escape" && aberto) {
      e.preventDefault();
      fechar(true);
    }
  }

  // Fecha quando o foco vai para outro ponto da página (Tab). Sem destino, o
  // foco só se perdeu: é o que o Safari do iOS faz ao tocar num link, e fechar
  // ali sumiria com a lista antes do clique. O toque fora é tratado acima.
  function aoSairDoFoco(e: FocusEvent) {
    const destino = e.relatedTarget as Node | null;
    if (aberto && destino && !raiz.current?.contains(destino)) {
      setAberto(false);
    }
  }

  function escolher(e: MouseEvent<HTMLAnchorElement>, escolhido: TemaId) {
    // Sem JS, o link leva a /universo/<tema>, que grava o cookie no servidor.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    fechar(true);
    trocar(escolhido);
  }

  const nomeAtual = registro[tema].nome;
  const outros = ORDEM.filter((id) => id !== tema);

  return (
    <div
      ref={raiz}
      data-trocador
      onKeyDown={aoTeclar}
      onBlur={aoSairDoFoco}
      className="fixed right-3 bottom-3 z-30 flex flex-col items-end gap-3 font-texto sm:right-5 sm:bottom-5"
    >
      <nav
        ref={painel}
        id={idPainel}
        aria-label="Universos"
        hidden={!aberto}
        className="text-texto"
      >
        <ul className="flex flex-col items-end gap-2">
          {outros.map((id, i) => (
            <li
              key={id}
              // Sobem do botão para cima, um logo depois do outro.
              style={{ animationDelay: `${(outros.length - 1 - i) * 40}ms` }}
              className="motion-safe:animate-[aparecer_200ms_ease-out_both]"
            >
              <a
                href={hrefDoUniverso(id)}
                onClick={(e) => escolher(e, id)}
                className="group flex min-h-11 items-center gap-3 rounded-full border border-linha bg-superficie py-1 pr-1.5 pl-4 no-underline shadow-[0_8px_22px_rgba(0,0,0,.22)] hover:bg-fundo"
              >
                <span className="text-[15px] font-bold group-hover:underline">
                  {registro[id].nome}
                </span>
                <Avatar tema={id} tamanho={34} />
              </a>
            </li>
          ))}
          <li className="motion-safe:animate-[aparecer_200ms_ease-out_both]">
            <button
              type="button"
              onClick={alternarSom}
              className="flex min-h-11 items-center gap-2.5 rounded-full border border-linha bg-superficie px-4 text-[14px] font-semibold shadow-[0_8px_22px_rgba(0,0,0,.22)] hover:bg-fundo"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 8v4h3l4 3.5v-11L6 8z" />
                {somLigado ? (
                  <path d="M13 7.5a3.5 3.5 0 0 1 0 5M15.3 5.2a6.8 6.8 0 0 1 0 9.6" />
                ) : (
                  <path d="M13.5 8l4 4M17.5 8l-4 4" />
                )}
              </svg>
              {somLigado ? "Som ligado" : "Som desligado"}
            </button>
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-2.5">
        <p
          role="status"
          className={
            aviso
              ? "max-w-[220px] rounded-xl border border-linha bg-superficie px-3 py-2 text-sm leading-snug font-semibold text-texto shadow-[0_10px_28px_rgba(0,0,0,.2)] motion-safe:animate-[aparecer_300ms_ease-out]"
              : "sr-only"
          }
        >
          {aviso ? "Este portfólio tem 4 universos" : ""}
        </p>
        <div className="relative isolate">
          {!aberto && <EfeitoDoEmblema tema={tema} />}
          <button
            ref={botao}
            type="button"
            aria-label={`Trocar universo. Atual: ${nomeAtual}`}
            aria-expanded={aberto}
            aria-controls={idPainel}
            aria-busy={destino !== null || undefined}
            onClick={() => {
              setAviso(false);
              setAberto((v) => !v);
            }}
            title="Trocar universo"
            className="relative flex size-12 cursor-pointer items-center justify-center overflow-hidden rounded-full border-[1.5px] border-destaque bg-superficie p-0 shadow-[0_10px_28px_rgba(0,0,0,.28)] transition-transform hover:-translate-y-0.5 aria-busy:cursor-progress aria-busy:opacity-80 motion-reduce:transition-none"
          >
            {/* 54 px num botão de 48: o desenho tem uma folga em volta, que a
              borda redonda corta. Assim o ícone preenche o círculo. */}
            <span className={cn("flex", !aberto && `emblema-icone-${tema}`)}>
              <Avatar tema={tema} tamanho={54} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
