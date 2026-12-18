"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { SecaoId } from "@/content/secoes";
import type { NomeIcone } from "@/content/types";
import { perfil } from "@/content/perfil";
import { readme } from "@/content/readme";
import type { TemaId } from "@/themes/ids";
import { ORDEM_AVATARES, registro } from "@/themes/registry";
import { useTrocarUniverso } from "@/themes/useTrocarUniverso";
import { cn } from "@/lib/cn";
import { Avatar } from "../marca/Avatar";
import { Icone } from "../ui/Icone";
import { Pendente } from "../ui/Pendente";

type Grupo = "Seções" | "Ações" | "Universos";

/** O que a ação faz ao ser executada. */
type Efeito =
  | { tipo: "secao"; id: SecaoId }
  | { tipo: "copiar" }
  | { tipo: "baixar"; href: string }
  | { tipo: "universo"; tema: TemaId };

type Acao = {
  id: string;
  grupo: Grupo;
  rotulo: string;
  /** Palavras extras que também encontram a ação na busca. */
  termos?: string;
  icone?: NomeIcone;
  /** O que ainda falta para a ação funcionar; sem isso ela fica desabilitada. */
  pendente?: string;
  efeito?: Efeito;
};

/** Todas as ações; os universos listados são os outros, não o atual. */
function listarAcoes(tema: TemaId): Acao[] {
  const cv = readme.curriculo;
  return [
    ...SECOES.map(([id, rotulo, icone]): Acao => ({
      id: `secao-${id}`,
      grupo: "Seções",
      rotulo,
      icone,
      termos: "ir seção",
      efeito: { tipo: "secao", id },
    })),
    {
      id: "copiar-email",
      grupo: "Ações",
      rotulo: "Copiar e-mail",
      termos: `email ${perfil.links.email.endereco}`,
      icone: "copiar",
      efeito: { tipo: "copiar" },
    },
    {
      id: "curriculo",
      grupo: "Ações",
      rotulo: "Baixar currículo",
      termos: "cv pdf",
      icone: "documento",
      ...("pendente" in cv
        ? { pendente: cv.pendente }
        : { efeito: { tipo: "baixar", href: cv.href } as const }),
    },
    ...ORDEM_AVATARES.filter((t) => t !== tema).map((t): Acao => ({
      id: `universo-${t}`,
      grupo: "Universos",
      rotulo: `Universo ${registro[t].nome}`,
      termos: "trocar tema",
      efeito: { tipo: "universo", tema: t },
    })),
  ];
}

const SECOES: ReadonlyArray<[id: SecaoId, rotulo: string, icone: NomeIcone]> = [
  ["topo", "Início", "casa"],
  ["experiencia", "Experiências", "experiencia"],
  ["universos", "Universos", "olho"],
  ["projetos", "Projetos", "grade"],
  ["recomendacoes", "Recomendações", "balao"],
  ["certificados", "Certificados", "medalha"],
  ["contato", "Contato", "balao"],
];

/** Sem acento e em minúsculas, para "seções" achar "secoes". */
function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** Rola até a seção e põe o foco nela, como um link de âncora faria. */
function irPara(id: SecaoId) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  history.pushState(null, "", `#${id}`);
  alvo.scrollIntoView();
  if (!alvo.hasAttribute("tabindex")) alvo.setAttribute("tabindex", "-1");
  alvo.focus({ preventScroll: true });
}

/**
 * Paleta de atalhos (Ctrl ou ⌘ + K, ou o botão do dock): ir para as seções,
 * copiar o e-mail, trocar de universo e baixar o currículo. É um diálogo
 * modal: o foco fica preso nele, as setas navegam, Enter executa e Esc fecha.
 */
export function Paleta({ tema }: { tema: TemaId }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const busca = useRef<HTMLInputElement>(null);
  const [consulta, setConsulta] = useState("");
  const [ativo, setAtivo] = useState(0);
  const [aviso, setAviso] = useState("");
  const { trocar } = useTrocarUniverso();
  const base = useId();

  const fechar = useCallback(() => dialogo.current?.close(), []);

  const abrir = useCallback(() => {
    const d = dialogo.current;
    if (!d || d.open) return;
    setConsulta("");
    setAtivo(0);
    setAviso("");
    d.showModal();
    busca.current?.focus();
  }, []);

  const acoes = useMemo(() => listarAcoes(tema), [tema]);

  const visiveis = useMemo(() => {
    const palavras = normalizar(consulta).split(/\s+/).filter(Boolean);
    return acoes.filter((a) => {
      const alvo = normalizar(`${a.rotulo} ${a.termos ?? ""} ${a.grupo}`);
      return palavras.every((p) => alvo.includes(p));
    });
  }, [acoes, consulta]);

  const atual = visiveis[Math.min(ativo, visiveis.length - 1)];
  const idDaOpcao = (a: Acao) => `${base}-${a.id}`;

  // Atalho global: Ctrl+K ou ⌘K abre e fecha.
  useEffect(() => {
    function aoTeclar(e: globalThis.KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogo.current?.open) fechar();
        else abrir();
      }
    }
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [abrir, fechar]);

  // A opção ativa sempre à vista na lista.
  const idAtivo = atual ? idDaOpcao(atual) : undefined;
  useEffect(() => {
    if (idAtivo)
      document.getElementById(idAtivo)?.scrollIntoView({ block: "nearest" });
  }, [idAtivo]);

  function executar(a: Acao | undefined) {
    const efeito = a && !a.pendente ? a.efeito : undefined;
    if (!efeito) return;
    switch (efeito.tipo) {
      case "secao":
        fechar();
        requestAnimationFrame(() => irPara(efeito.id));
        break;
      case "copiar": {
        const { endereco } = perfil.links.email;
        navigator.clipboard.writeText(endereco).then(
          () => setAviso("E-mail copiado"),
          () => setAviso(`Copie à mão: ${endereco}`),
        );
        break;
      }
      case "baixar": {
        const link = document.createElement("a");
        link.href = efeito.href;
        link.download = "";
        link.click();
        fechar();
        break;
      }
      case "universo":
        trocar(efeito.tema);
        fechar();
        break;
    }
  }

  function aoTeclarNaBusca(e: KeyboardEvent<HTMLInputElement>) {
    const n = visiveis.length;
    if (!n) return;
    const i = Math.min(ativo, n - 1);
    const mover = {
      ArrowDown: (i + 1) % n,
      ArrowUp: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (mover !== undefined) {
      e.preventDefault();
      setAtivo(mover);
    } else if (e.key === "Enter") {
      e.preventDefault();
      executar(atual);
    }
  }

  // Foco preso: o Tab circula entre a busca e o botão de fechar.
  function prenderFoco(e: KeyboardEvent<HTMLDialogElement>) {
    if (e.key !== "Tab" || !dialogo.current) return;
    const focaveis = dialogo.current.querySelectorAll<HTMLElement>(
      "input, button:not([disabled])",
    );
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (!primeiro || !ultimo) return;
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  }

  const grupos = (["Seções", "Ações", "Universos"] as const)
    .map((g) => ({ nome: g, itens: visiveis.filter((a) => a.grupo === g) }))
    .filter((g) => g.itens.length > 0);

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        title="Atalhos (Ctrl+K ou ⌘K)"
        className="hidden min-h-11 items-center gap-1.5 rounded-[11px] px-2.5 font-mono text-[12.5px] font-bold text-texto-2 transition-colors hover:bg-fundo hover:text-texto sm:inline-flex"
      >
        <span className="sr-only">Abrir atalhos</span>
        <kbd className="rounded-md border border-linha bg-fundo px-1.5 py-0.5 font-mono">
          ⌘K
        </kbd>
      </button>
      <dialog
        ref={dialogo}
        aria-labelledby={`${base}-titulo`}
        onKeyDown={prenderFoco}
        onClick={(e) => {
          // Clique no fundo escurecido fecha.
          if (e.target === e.currentTarget) fechar();
        }}
        className="m-auto mt-[12vh] w-[min(560px,calc(100vw-24px))] max-w-none overflow-hidden rounded-2xl border border-linha bg-superficie p-0 text-texto shadow-[0_24px_64px_rgba(0,0,0,.3)] backdrop:bg-black/45 backdrop:backdrop-blur-[2px] open:motion-safe:animate-[aparecer_180ms_ease-out]"
      >
        <div className="flex items-center gap-2.5 border-b border-linha px-4">
          <h2 id={`${base}-titulo`} className="sr-only">
            Atalhos
          </h2>
          <Icone nome="busca" tamanho={18} className="text-texto-2" />
          <input
            ref={busca}
            type="text"
            role="combobox"
            aria-label="Buscar atalho"
            aria-expanded="true"
            aria-controls={`${base}-lista`}
            aria-activedescendant={idAtivo}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
            placeholder="Ir para, copiar e-mail, trocar universo…"
            value={consulta}
            onChange={(e) => {
              setConsulta(e.target.value);
              setAtivo(0);
            }}
            onKeyDown={aoTeclarNaBusca}
            className="min-h-14 min-w-0 flex-1 bg-transparent text-base text-texto outline-none placeholder:text-texto-2"
          />
          <button
            type="button"
            onClick={fechar}
            className="min-h-11 rounded-lg px-2 font-mono text-xs text-texto-2 hover:text-texto"
          >
            Esc<span className="sr-only"> (fechar)</span>
          </button>
        </div>
        <div
          id={`${base}-lista`}
          role="listbox"
          aria-label="Atalhos"
          className="max-h-[min(420px,60vh)] overflow-y-auto p-2"
        >
          {grupos.map((g) => (
            <div
              key={g.nome}
              role="group"
              aria-labelledby={`${base}-${g.nome}`}
            >
              <div
                id={`${base}-${g.nome}`}
                className="px-3 pt-2 pb-1 font-mono text-[11.5px] text-texto-2"
              >
                {g.nome}
              </div>
              {g.itens.map((a) => {
                const destacada = a === atual;
                return (
                  <div
                    key={a.id}
                    id={idDaOpcao(a)}
                    role="option"
                    aria-selected={destacada}
                    aria-disabled={a.pendente ? true : undefined}
                    onClick={() => executar(a)}
                    onMouseMove={() => setAtivo(visiveis.indexOf(a))}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center gap-3 rounded-[10px] px-3 text-[15px]",
                      destacada && "bg-fundo",
                      a.pendente && "cursor-default text-texto-2",
                    )}
                  >
                    <span className="inline-flex w-[22px] shrink-0 justify-center text-texto-2">
                      {a.efeito?.tipo === "universo" ? (
                        <Avatar
                          tema={a.efeito.tema}
                          atual={false}
                          tamanho={22}
                        />
                      ) : (
                        a.icone && <Icone nome={a.icone} tamanho={18} />
                      )}
                    </span>
                    <span>{a.rotulo}</span>
                    {a.pendente && <Pendente texto={a.pendente} />}
                    {destacada && !a.pendente && (
                      <kbd
                        aria-hidden="true"
                        className="ml-auto font-mono text-[11.5px] text-texto-2"
                      >
                        Enter
                      </kbd>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
          {grupos.length === 0 && (
            <p className="m-0 px-3 py-6 text-center text-texto-2">
              Nenhum atalho para “{consulta}”.
            </p>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-linha px-4 py-2.5 font-mono text-[11.5px] text-texto-2">
          <span aria-hidden="true">↑↓ navegar · Enter abrir · Esc fechar</span>
          <span role="status" className="font-bold text-texto">
            {aviso}
          </span>
        </div>
      </dialog>
    </>
  );
}
