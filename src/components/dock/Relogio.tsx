"use client";

import { useSyncExternalStore } from "react";

const formato = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
});

function assinar(avisar: () => void) {
  const id = setInterval(avisar, 15_000);
  return () => clearInterval(id);
}

const agora = () => formato.format(new Date());
// No servidor não se sabe a hora de quem abre: o horário chega no navegador.
const noServidor = () => "--:--";

/** Horário de São José (fuso de Brasília), com o ponto verde de "online". */
export function Relogio({ local }: { local: string }) {
  const hora = useSyncExternalStore(assinar, agora, noServidor);
  return (
    <span
      data-testid="relogio"
      className="hidden items-center gap-1.5 px-2.5 font-mono text-xs text-texto-2 sm:inline-flex"
    >
      <span
        aria-hidden="true"
        className="size-[7px] rounded-full bg-[#22c55e]"
      />
      <time suppressHydrationWarning>{hora}</time> · {local}
    </span>
  );
}
