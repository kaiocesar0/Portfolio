"use client";

import { useSyncExternalStore } from "react";
import type { TemaId } from "@/themes/ids";

/** Os sons de cada cena. Origem e licença em `public/sons/LEIA-ME.md`. */
const SONS: Record<TemaId, { preparar: string; entrar?: string }> = {
  multiverso: {
    preparar: "/sons/multiverso-fios.mp3",
    entrar: "/sons/multiverso-puxada.mp3",
  },
  oficina: {
    preparar: "/sons/oficina-fecha.mp3",
    entrar: "/sons/oficina-abre.mp3",
  },
  // Contínuos: começam no clique e somem quando a cena acaba.
  lote: { preparar: "/sons/lote.mp3" },
  sutil: { preparar: "/sons/sutil.mp3" },
};

const VOLUME = 0.5;
const CHAVE = "som-das-trocas";

/* ---------- Ligado ou desligado (fica guardado) ---------- */

const ouvintes = new Set<() => void>();

function ligado() {
  try {
    return localStorage.getItem(CHAVE) !== "desligado";
  } catch {
    // Sem acesso ao localStorage (modo privado restrito).
    return true;
  }
}

export function alternarSom() {
  const ligar = !ligado();
  try {
    localStorage.setItem(CHAVE, ligar ? "ligado" : "desligado");
  } catch {}
  if (ligar) aquecerSons();
  else calar(0.05);
  ouvintes.forEach((avisar) => avisar());
}

export function useSomLigado() {
  return useSyncExternalStore(
    (avisar) => {
      ouvintes.add(avisar);
      return () => ouvintes.delete(avisar);
    },
    ligado,
    () => true,
  );
}

/* ---------- Carregar e tocar ---------- */

const carregados = new Map<string, Promise<AudioBuffer | null>>();

function carregar(url: string) {
  let som = carregados.get(url);
  if (!som) {
    som = fetch(url)
      .then((r) => r.arrayBuffer())
      // Decodifica sem AudioContext: antes de um clique ele nasce bloqueado.
      .then((b) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(b))
      .catch(() => {
        carregados.delete(url);
        return null;
      });
    carregados.set(url, som);
  }
  return som;
}

/** Deixa os sons prontos quando a pessoa mostra que vai trocar de universo. */
export function aquecerSons() {
  if (!ligado() || !("AudioContext" in window)) return;
  for (const { preparar, entrar } of Object.values(SONS)) {
    void carregar(preparar);
    if (entrar) void carregar(entrar);
  }
}

let contexto: AudioContext | null = null;
const tocando = new Set<GainNode>();
/** Muda a cada `calar`: o que ainda carregava perde a vez. */
let cena = 0;

/** Toca o som da fase. O primeiro precisa sair de dentro de um clique. */
export function tocar(tema: TemaId, fase: "preparar" | "entrar") {
  const url = SONS[tema][fase];
  if (!url || !ligado() || !("AudioContext" in window)) return;
  contexto ??= new AudioContext();
  const ctx = contexto;
  void ctx.resume();
  const pedido = performance.now();
  const minhaCena = cena;
  void carregar(url).then((som) => {
    // Se demorou a carregar, entra já no ponto em que a cena está.
    const atraso = (performance.now() - pedido) / 1000;
    if (!som || minhaCena !== cena || atraso > som.duration / 2) return;
    const volume = ctx.createGain();
    volume.gain.value = VOLUME;
    const fonte = ctx.createBufferSource();
    fonte.buffer = som;
    fonte.connect(volume).connect(ctx.destination);
    fonte.onended = () => tocando.delete(volume);
    tocando.add(volume);
    fonte.start(0, atraso);
  });
}

/** Some com o que estiver tocando, sem corte seco. */
export function calar(segundos = 0.6) {
  cena++;
  if (!contexto) return;
  const agora = contexto.currentTime;
  for (const { gain } of tocando) {
    gain.setValueAtTime(gain.value, agora);
    gain.linearRampToValueAtTime(0, agora + segundos);
  }
}
