import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_TEMA, UM_ANO } from "@/themes/cookie";
import { ehTema } from "@/themes/ids";

/**
 * Troca de universo sem JavaScript: grava o cookie e volta para a página.
 * Com JavaScript, o clique é interceptado e a troca acontece no cliente.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ tema: string }> },
) {
  const { tema } = await params;
  if (ehTema(tema)) {
    (await cookies()).set(COOKIE_TEMA, tema, {
      path: "/",
      maxAge: UM_ANO,
      sameSite: "lax",
    });
  }
  return NextResponse.redirect(new URL("/", request.url), 303);
}
