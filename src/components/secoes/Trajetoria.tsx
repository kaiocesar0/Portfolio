import { trajetoria } from "@/content";
import { cn } from "@/lib/cn";

/**
 * Linha do tempo horizontal 2022 → 2026. No celular ela não aparece: as
 * experiências, logo abaixo, já contam a mesma história.
 */
export function Trajetoria() {
  const ultimo = trajetoria.length - 1;
  return (
    <section
      aria-label="Trajetória"
      className="mx-auto hidden max-w-[1240px] px-8 pb-[88px] md:block"
    >
      <div className="relative rounded-[20px] border border-linha bg-superficie px-7 pt-7 pb-[26px]">
        <div
          aria-hidden="true"
          className="absolute top-[34px] right-[34px] left-[34px] h-0.5 bg-[linear-gradient(90deg,var(--c-linha),var(--c-destaque))]"
        />
        <ol className="relative m-0 flex list-none gap-x-3 p-0">
          {trajetoria.map((m, i) => (
            <li
              key={m.ano}
              aria-current={i === ultimo ? "step" : undefined}
              className="relative min-w-0 flex-1 pt-[26px]"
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
