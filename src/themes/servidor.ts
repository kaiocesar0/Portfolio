import { cookies } from "next/headers";
import { COOKIE_TEMA } from "./cookie";
import { temaOuPadrao, type TemaId } from "./ids";

/** Lê o tema do cookie da requisição. Valor ausente ou inválido vira o padrão. */
export async function lerTema(): Promise<TemaId> {
  const valor = (await cookies()).get(COOKIE_TEMA)?.value;
  return temaOuPadrao(valor);
}
