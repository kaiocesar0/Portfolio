import type { TemaId } from "./ids";

export const COOKIE_TEMA = "universo";
export const UM_ANO = 60 * 60 * 24 * 365;

export function cookieDoTema(tema: TemaId): string {
  return `${COOKIE_TEMA}=${tema}; path=/; max-age=${UM_ANO}; SameSite=Lax`;
}
