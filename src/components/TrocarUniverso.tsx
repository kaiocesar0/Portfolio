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
import type { TemaId } from "@/themes/ids";
import { ORDEM, registro } from "@/themes/registry";
import { hrefDoUniverso, useTrocarUniverso } from "@/themes/useTrocarUniverso";
import { Bolinha } from "./Bolinha";

const CHAVE_AVISO = "universos-aviso-visto";
const AVISO_APARECE_MS = 900;
const AVISO_SOME_MS = 7000;

export function TrocarUniverso({ tema }: { tema: TemaId }) {
  const [aberto, setAberto] = useState(false);
  const [aviso, setAviso] = useState(false);
  const { trocar, trocando } = useTrocarUniverso();
  const raiz = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const atualRef = useRef<HTMLAnchorElement>(null);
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

  // Ao abrir, o foco vai para o universo atual dentro do painel.
  useEffect(() => {
    if (aberto) atualRef.current?.focus();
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
        id={idPainel}
        aria-label="Universos"
        hidden={!aberto}
        className="w-[min(320px,calc(100vw-24px))] [border-radius:var(--u-raio-painel)] border-2 border-(--u-borda) bg-(--u-fundo) p-2 text-(--u-texto) shadow-(--u-sombra) [--c-foco:var(--u-texto)]"
      >
        <ul className="flex flex-col">
          {ORDEM.map((id) => {
            const t = registro[id];
            const atual = id === tema;
            return (
              <li key={id}>
                <a
                  ref={atual ? atualRef : undefined}
                  href={hrefDoUniverso(id)}
                  onClick={(e) => escolher(e, id)}
                  aria-current={atual ? "true" : undefined}
                  className="group flex min-h-11 items-start gap-3 rounded-[calc(var(--u-raio-painel)/2)] px-2.5 py-2.5 no-underline hover:bg-(--u-hover) aria-[current]:bg-(--u-hover)"
                >
                  <span className="mt-[-2px] shrink-0">
                    <Bolinha tema={id} atual={atual} />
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
                    <span className="text-[13px] leading-snug">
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
              ? "max-w-[220px] [border-radius:var(--u-raio-painel)] border-2 border-(--u-borda) bg-(--u-fundo) px-3 py-2 text-sm leading-snug font-semibold text-(--u-texto) shadow-(--u-sombra) motion-safe:animate-[aparecer_300ms_ease-out]"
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
          className="flex min-h-12 min-w-12 cursor-pointer items-center gap-2.5 [border-radius:var(--u-raio)] border-2 border-(--u-borda) bg-(--u-fundo) py-0 pr-3 pl-3 text-[15px] font-bold text-(--u-texto) shadow-(--u-sombra) foco-duplo aria-busy:cursor-progress aria-busy:opacity-80 sm:pl-[18px]"
        >
          <span className="hidden sm:inline">Trocar universo</span>
          <span className="flex gap-0.5">
            {ORDEM.map((id) => (
              <Bolinha key={id} tema={id} atual={id === tema} />
            ))}
          </span>
        </button>
      </div>
    </div>
  );
}
