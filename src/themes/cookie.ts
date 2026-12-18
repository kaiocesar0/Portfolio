import type { TemaId } from "./ids";

export const COOKIE_TEMA = "universo";
export const UM_ANO = 60 * 60 * 24 * 365;

/** Opções do cookie do tema, iguais no cliente, no proxy e na rota sem JS. */
export const OPCOES_DO_COOKIE = {
  path: "/",
  maxAge: UM_ANO,
  sameSite: "lax",
} as const;

export function cookieDoTema(tema: TemaId): string {
  return `${COOKIE_TEMA}=${tema}; path=/; max-age=${UM_ANO}; SameSite=Lax`;
}
