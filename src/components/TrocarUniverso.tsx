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
import { ORDEM, ORDEM_AVATARES, registro } from "@/themes/registry";
import { hrefDoUniverso, useTrocarUniverso } from "@/themes/useTrocarUniverso";
import { Avatar } from "./marca/Avatar";

const CHAVE_AVISO = "universos-aviso-visto";
const AVISO_APARECE_MS = 900;
const AVISO_SOME_MS = 7000;

/**
 * Botão fixo que troca de universo. No computador, mostra os quatro e abre um
 * painel com as descrições. No celular, mostra só o atual; ao tocar, os
 * outros três sobem logo acima dele.
 */
export function TrocarUniverso({ tema }: { tema: TemaId }) {
  const [aberto, setAberto] = useState(false);
  const [aviso, setAviso] = useState(false);
  const { trocar, trocando } = useTrocarUniverso();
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

  // Ao abrir, o foco vai para o universo atual dentro do painel. No celular
  // ele não está na lista: vai para o primeiro dos outros.
  useEffect(() => {
    if (!aberto) return;
    const links = painel.current?.querySelectorAll("a") ?? [];
    const visiveis = [...links].filter((a) => a.checkVisibility());
    const alvo = visiveis.find((a) => a.hasAttribute("aria-current"));
    (alvo ?? visiveis[0])?.focus();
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

  function aoSairDoFoco(e: FocusEvent) {
    if (aberto && !raiz.current?.contains(e.relatedTarget as Node | null)) {
      setAberto(false);
    }
  }

  function escolher(e: MouseEvent<HTMLAnchorElement>, destino: TemaId) {
    // Sem JS, o link leva a /universo/<tema>, que grava o cookie no servidor.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    fechar(true);
    if (destino !== tema) trocar(destino);
  }

  const nomeAtual = registro[tema].nome;

  return (
    <div
      ref={raiz}
      onKeyDown={aoTeclar}
      onBlur={aoSairDoFoco}
      className="fixed right-3 bottom-3 z-30 flex flex-col items-end gap-3 font-texto sm:right-5 sm:bottom-5"
    >
      <nav
        ref={painel}
        id={idPainel}
        aria-label="Universos"
        hidden={!aberto}
        className="text-texto sm:w-[340px] sm:rounded-2xl sm:border sm:border-linha sm:bg-superficie sm:p-2 sm:shadow-[0_18px_40px_rgba(0,0,0,.22)] sm:motion-safe:animate-[aparecer_180ms_ease-out]"
      >
        <ul className="flex flex-col max-sm:items-end max-sm:gap-2">
          {ORDEM.map((id, i) => {
            const t = registro[id];
            const atual = id === tema;
            return (
              <li
                key={id}
                // Sobem do botão para cima, um logo depois do outro.
                style={{ animationDelay: `${(ORDEM.length - 1 - i) * 40}ms` }}
                className={cn(
                  "max-sm:motion-safe:animate-[aparecer_200ms_ease-out_both]",
                  atual && "max-sm:hidden",
                )}
              >
                <a
                  href={hrefDoUniverso(id)}
                  onClick={(e) => escolher(e, id)}
                  aria-current={atual ? "true" : undefined}
                  className="group flex min-h-11 gap-3 no-underline hover:bg-fundo aria-[current]:bg-fundo max-sm:flex-row-reverse max-sm:items-center max-sm:rounded-full max-sm:border max-sm:border-linha max-sm:bg-superficie max-sm:py-1 max-sm:pr-1.5 max-sm:pl-4 max-sm:shadow-[0_8px_22px_rgba(0,0,0,.22)] sm:items-start sm:rounded-xl sm:p-2.5"
                >
                  <span className="shrink-0 text-texto sm:mt-[-2px]">
                    <Avatar tema={id} atual={atual} tamanho={34} />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-2 text-[15px] font-bold group-hover:underline">
                      {t.nome}
                      {atual && (
                        <span className="text-xs font-semibold opacity-90">
                          (atual)
                        </span>
                      )}
                    </span>
                    <span className="text-[13px] leading-snug text-texto-2 max-sm:hidden">
                      {t.descricao}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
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
        <button
          ref={botao}
          type="button"
          aria-label={`Trocar universo. Atual: ${nomeAtual}`}
          aria-expanded={aberto}
          aria-controls={idPainel}
          aria-busy={trocando || undefined}
          onClick={() => {
            setAviso(false);
            setAberto((v) => !v);
          }}
          className="flex min-h-12 min-w-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-destaque bg-texto p-0 text-[15px] font-bold text-fundo shadow-[0_10px_28px_rgba(0,0,0,.28)] transition-transform hover:-translate-y-0.5 aria-busy:cursor-progress aria-busy:opacity-80 motion-reduce:transition-none max-sm:size-12 max-sm:overflow-hidden max-sm:border-[1.5px] max-sm:bg-superficie sm:pr-2.5 sm:pl-[18px]"
        >
          <span className="hidden sm:inline">Trocar universo</span>
          <span className="flex gap-0.5">
            {ORDEM_AVATARES.map((id) => (
              // No celular o ícone preenche o botão: 54 px porque o desenho
              // tem uma folga em volta, que a borda redonda corta.
              <span
                key={id}
                className={cn(
                  "flex max-sm:[&>svg]:size-[54px]",
                  id !== tema && "max-sm:hidden",
                )}
              >
                <Avatar tema={id} atual={id === tema} />
              </span>
            ))}
          </span>
        </button>
      </div>
    </div>
  );
}
