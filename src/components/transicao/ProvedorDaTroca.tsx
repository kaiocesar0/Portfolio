"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { perfil } from "@/content";
import { cookieDoTema } from "@/themes/cookie";
import type { TemaId } from "@/themes/ids";
import { ContextoDaTroca } from "@/themes/useTrocarUniverso";
import { TAMANHOS_DO_RETRATO } from "../secoes/tamanhosDoRetrato";
import { CENAS } from "./Cenas";
import { aquecerSons, calar, tocar } from "./som";

/**
 * `preparar`: o gesto que começa no clique, com a página atual à vista.
 * `entrar`: a página nova entra.
 */
type Troca = { destino: TemaId; fase: "preparar" | "entrar" };

/** Cenas que fecham a tela e abrem já na página nova (o portão). */
const FECHAM: ReadonlySet<TemaId> = new Set(["oficina"]);

/** Sem resposta até aqui, a cena sai e a troca acontece quando chegar. */
const LIMITE_DA_REDE_MS = 5000;
/** Quanto se espera pelo retrato e pelas fontes do tema novo. */
const LIMITE_DO_RETRATO_MS = 1200;

/**
 * Troca de universo. Grava o cookie e pede ao servidor a página no novo tema,
 * sem recarregar: o <html data-theme> e a estrutura das seções chegam juntos.
 *
 * Tudo o que demora (servidor, retrato, fontes) acontece durante `preparar`,
 * com a tela viva. Só depois a página troca, para nada parecer travado: a
 * View Transitions API congela a tela enquanto a página muda. Com menos
 * movimento, ou sem a API, a troca é direta. Sempre volta ao topo.
 */
export function ProvedorDaTroca({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [troca, setTroca] = useState<Troca | null>(null);
  const [buscando, iniciar] = useTransition();
  const cena = useRef<HTMLDivElement>(null);
  const ocupado = useRef(false);
  /** Avisa quem pediu a página que ela entrou. */
  const aoTrocar = useRef<(() => void) | null>(null);

  /**
   * Pede a página já, mas só a deixa entrar depois de `segurar`: o React não
   * aplica nenhuma atualização da ação enquanto ela não termina.
   */
  /** Quem tinha o foco antes de as seções fora da tela serem escondidas. */
  const foco = useRef<Element | null>(null);

  const buscar = useCallback(
    (segurar?: Promise<void>) =>
      new Promise<void>((trocou) => {
        aoTrocar.current = trocou;
        iniciar(async () => {
          router.refresh();
          await segurar;
        });
      }),
    [router],
  );

  // A página nova entrou: vai para o topo antes de ela ser pintada.
  useLayoutEffect(() => {
    if (buscando || !aoTrocar.current) return;
    voltarAoTopo(foco.current ?? document.activeElement);
    foco.current = null;
    aoTrocar.current();
    aoTrocar.current = null;
  }, [buscando]);

  // Chegou perto de algo que troca de universo: adianta os sons.
  useEffect(() => {
    const sinais = ["pointerover", "pointerdown", "focusin"] as const;
    function perceber(e: Event) {
      const alvo = e.target as Element | null;
      if (!alvo?.closest?.("a[href^='/universo/'], [data-trocador]")) return;
      aquecerSons();
      largar();
    }
    const largar = () =>
      sinais.forEach((s) => document.removeEventListener(s, perceber));
    sinais.forEach((s) =>
      document.addEventListener(s, perceber, { passive: true }),
    );
    return largar;
  }, []);

  const animar = useCallback(
    async (destino: TemaId) => {
      // Uma rolagem suave em andamento daria o último passo depois do salto.
      irPara(window.scrollY);
      flushSync(() => setTroca({ destino, fase: "preparar" }));
      tocar(destino, "preparar");

      let soltar = () => {};
      const segurar = new Promise<void>((r) => (soltar = r));
      const resposta = respostaChegou();
      const pagina = buscar(segurar);
      const [chegou] = await Promise.all([
        resposta,
        fimDasAnimacoes(cena.current),
        temaPronto(cena.current),
      ]);
      if (!chegou) {
        soltar();
        calar();
        setTroca(null);
        return;
      }

      const entrar = async () => {
        // A página velha já foi fotografada (ou está atrás do portão).
        // Esconder as seções pode tirar o foco de quem está nelas.
        foco.current = document.activeElement;
        document.documentElement.dataset.trocando = "";
        soltar();
        await pagina;
        flushSync(() => setTroca({ destino, fase: "entrar" }));
        tocar(destino, "entrar");
      };
      if (FECHAM.has(destino)) {
        await entrar();
        await fimDasAnimacoes(cena.current);
      } else {
        const transicao = document.startViewTransition(entrar);
        transicao.ready.then(
          () => largarJuntas(cena.current),
          // Pulada (aba escondida, por exemplo): troca sem animação.
          () => undefined,
        );
        await transicao.finished.catch(() => undefined);
      }
      delete document.documentElement.dataset.trocando;
      calar();
      setTroca(null);
    },
    [buscar],
  );

  const trocar = useCallback(
    (destino: TemaId) => {
      if (ocupado.current) return;
      ocupado.current = true;
      document.cookie = cookieDoTema(destino);
      const parado =
        (!("startViewTransition" in document) && !FECHAM.has(destino)) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      (parado ? buscar() : animar(destino)).finally(() => {
        ocupado.current = false;
      });
    },
    [animar, buscar],
  );

  const destino = troca?.destino ?? null;
  const valor = useMemo(() => ({ trocar, destino }), [trocar, destino]);

  return (
    <ContextoDaTroca value={valor}>
      {children}
      {troca && (
        <div
          ref={cena}
          aria-hidden="true"
          data-transicao={troca.destino}
          data-fase={troca.fase}
          // Os tokens da cena são os do universo de destino.
          data-theme={troca.destino}
          className="cena"
        >
          <Aquecimento tema={troca.destino} />
          {CENAS[troca.destino]}
        </div>
      )}
    </ContextoDaTroca>
  );
}

/**
 * Faz o navegador carregar o retrato e as fontes do tema novo antes da hora.
 * Invisível; `sizes` igual ao do topo, para ser o mesmo arquivo.
 */
function Aquecimento({ tema }: { tema: TemaId }) {
  const { src } = perfil.retratos[tema];
  return (
    <div className="invisible absolute size-px overflow-hidden font-texto">
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes={TAMANHOS_DO_RETRATO[tema]}
          loading="eager"
        />
      )}
      <span className="titulo">K</span>
      <span>K</span>
      <b>K</b>
    </div>
  );
}

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

function temaPronto(cena: Element | null) {
  const retrato = cena?.querySelector("img");
  return Promise.race([
    Promise.all([
      document.fonts.ready,
      retrato?.decode().catch(() => undefined),
    ]),
    espera(LIMITE_DO_RETRATO_MS),
  ]);
}

/**
 * Espera a resposta do router.refresh(), que não avisa quando chega. O
 * navegador registra o pedido (`?_rsc=`) ao terminar de baixar.
 */
function respostaChegou() {
  return new Promise<boolean>((resolver) => {
    const fim = (chegou: boolean) => {
      observador.disconnect();
      clearTimeout(limite);
      resolver(chegou);
    };
    const observador = new PerformanceObserver((lista) => {
      const chegou = lista
        .getEntries()
        .some((e) => new URL(e.name).searchParams.has("_rsc"));
      if (chegou) fim(true);
    });
    const limite = setTimeout(() => fim(false), LIMITE_DA_REDE_MS);
    observador.observe({ type: "resource" });
  });
}

const finita = (a: Animation) => a.effect?.getTiming().iterations !== Infinity;

/** As que se repetem (asas, ondas) não contam: elas dão vida à espera. */
function fimDasAnimacoes(el: Element | null) {
  return Promise.all(
    (el?.getAnimations({ subtree: true }) ?? [])
      .filter(finita)
      .map((a) => a.finished.catch(() => undefined)),
  );
}

/**
 * O enfeite da borda (na cena) e a página (nos pseudo-elementos da transição)
 * nascem em quadros diferentes. Com a mesma largada, andam grudados.
 */
function largarJuntas(cena: Element | null) {
  const agora = document.timeline.currentTime;
  for (const animacao of document.getAnimations().filter(finita)) {
    const efeito = animacao.effect as KeyframeEffect | null;
    if (
      efeito?.pseudoElement?.startsWith("::view-transition") ||
      (efeito?.target && cena?.contains(efeito.target))
    ) {
      animacao.startTime = agora;
    }
  }
}

// "instant" vence o scroll-behavior: smooth do <html>.
const irPara = (top: number) => window.scrollTo({ top, behavior: "instant" });

function voltarAoTopo(focado: Element | null) {
  irPara(0);
  // Sem a âncora na URL, recarregar também abre no topo.
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
  }
  // Se o foco ficou lá embaixo (quadro da seção Universos), ele sobe junto;
  // senão o próximo Tab puxaria a página de volta.
  const topo = document.getElementById("topo");
  if (topo && focado?.closest("main, footer") && !topo.contains(focado)) {
    topo.tabIndex = -1;
    topo.focus({ preventScroll: true });
  }
}
