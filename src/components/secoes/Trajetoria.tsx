import { trajetoria } from "@/content";
import { cn } from "@/lib/cn";

/** Linha do tempo horizontal 2018 → 2026. No celular, grade de 2 colunas. */
export function Trajetoria() {
  const ultimo = trajetoria.length - 1;
  return (
    <section
      aria-label="Trajetória"
      className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 sm:pb-[88px]"
    >
      <div className="relative rounded-[20px] border border-linha bg-superficie px-6 pt-7 pb-[26px] sm:px-7">
        <div
          aria-hidden="true"
          className="absolute top-[34px] right-[34px] left-[34px] hidden h-0.5 bg-[linear-gradient(90deg,var(--c-linha),var(--c-destaque))] sm:block"
        />
        <ol className="relative m-0 grid list-none grid-cols-2 gap-x-3 gap-y-5 p-0 sm:flex sm:flex-wrap">
          {trajetoria.map((m, i) => (
            <li
              key={m.ano}
              aria-current={i === ultimo ? "step" : undefined}
              className="relative min-w-[120px] flex-1 pt-[26px]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-0 left-0 size-3.5 rounded-full border-2 border-destaque",
                  i === ultimo
                    ? "bg-destaque shadow-[0_0_0_4px_color-mix(in_srgb,var(--c-destaque)_22%,transparent)]"
                    : "bg-superficie",
                )}
              />
              <span className="block font-mono text-[12.5px] text-texto-2">
                {m.ano}
              </span>
              <span className="mt-1 block text-[15px] font-bold">
                {m.texto}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
