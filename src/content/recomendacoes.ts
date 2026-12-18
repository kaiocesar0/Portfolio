import { defensoria, fivelabs } from "./organizacoes";
import type { Recomendacao } from "./types";

const pendente = (empresa: Recomendacao["empresa"]): Recomendacao => ({
  empresa,
  texto: [
    {
      pendente:
        "Cole aqui o texto de uma recomendação real do LinkedIn. Ao clicar em outro avatar, o texto troca.",
    },
  ],
  nome: { pendente: "Nome" },
  detalhe: { pendente: "Cargo · Empresa · data · relação" },
  foto: null,
});

/**
 * Recomendações reais do LinkedIn, agrupadas por empresa na ordem desta
 * lista. Enquanto não chegam, cada empresa tem um espaço reservado.
 */
export const recomendacoes: readonly Recomendacao[] = [
  pendente(defensoria),
  pendente(fivelabs),
];

/** Total exibido no topo e no contador. Pendente até haver recomendações reais. */
export const TOTAL_RECOMENDACOES: number | null = null;
