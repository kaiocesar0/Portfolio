import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_TEMA, UM_ANO } from "@/themes/cookie";
import { ehTema } from "@/themes/ids";

/**
 * Link compartilhável de um universo: /?universo=lote.
 * O tema vale já nesta requisição (inclusive para o robô que monta a prévia
 * do link) e fica guardado no cookie para as próximas visitas.
 */
export function proxy(request: NextRequest) {
  const tema = request.nextUrl.searchParams.get("universo");
  if (!ehTema(tema)) return NextResponse.next();

  const outros = request.cookies
    .getAll()
    .filter((c) => c.name !== COOKIE_TEMA)
    .map((c) => `${c.name}=${c.value}`);
  const cabecalhos = new Headers(request.headers);
  cabecalhos.set("cookie", [...outros, `${COOKIE_TEMA}=${tema}`].join("; "));

  const resposta = NextResponse.next({ request: { headers: cabecalhos } });
  resposta.cookies.set(COOKIE_TEMA, tema, {
    path: "/",
    maxAge: UM_ANO,
    sameSite: "lax",
  });
  return resposta;
}

export const config = { matcher: "/" };
