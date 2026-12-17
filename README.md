# Portfólio · Kaio Cabral

Portfólio pessoal com **4 universos**: o mesmo conteúdo em quatro estéticas.

| Universo           | Estética                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| **Sutil** (padrão) | Ondas do calçadão (RJ), azulejo da Pampulha (MG), ponte de Floripa (SC) e uma igrejinha escondida no contato |
| **Lote de café**   | Saca de café, kraft, carimbos, estêncil                                                                      |
| **Oficina**        | Latão, engrenagens, serifa, azul-petróleo escuro                                                             |
| **Multiverso**     | Noite urbana, prédios em perspectiva, cores desalinhadas, glitch                                             |

O visitante troca de universo pelo botão fixo "Trocar universo", pelas fatias da seção "4 universos, pensados por mim." ou pela igrejinha do contato, que leva ao próximo universo. A escolha fica num cookie e é lida no servidor, então a página já chega no tema certo, sem piscar.

A especificação e os designs de referência estão em [`briefing/`](briefing/).

## Stack

Next.js 16 (App Router) · TypeScript estrito · Tailwind CSS v4 · pnpm · Vitest · Playwright + axe · ESLint + Prettier · deploy na Vercel.

## Como rodar

Requisitos: Node 24 e pnpm (já vem com o Node: `corepack enable pnpm`).

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Para ver um universo direto: http://localhost:3000/?universo=lote (ou `sutil`, `oficina`, `multiverso`).

### Scripts

| Comando                     | O que faz                                                                           |
| --------------------------- | ----------------------------------------------------------------------------------- |
| `pnpm dev`                  | Servidor de desenvolvimento                                                         |
| `pnpm build` / `pnpm start` | Build de produção e servidor de produção                                            |
| `pnpm lint`                 | ESLint e Prettier (`lint:eslint` e `format:check` separados)                        |
| `pnpm format`               | Formata tudo com Prettier                                                           |
| `pnpm typecheck`            | TypeScript sem emitir arquivos                                                      |
| `pnpm test`                 | Testes de unidade (Vitest)                                                          |
| `pnpm test:e2e`             | Testes de ponta a ponta (Playwright + axe); faz o build e sobe o site na porta 3100 |
| `pnpm check`                | Lint, tipos, Vitest e build, nessa ordem                                            |

### Testes

- **Vitest** (`tests/unit`): conteúdo (sem telefone, links válidos, proporções das imagens), registro de temas, cookie, contraste de todos os pares de cor de cada tema (lidos do `tokens.css`), proxy, robots e sitemap.
- **Playwright** (`tests/e2e`), no desktop e no celular:
  - Para cada universo: ordem das seções, axe sem violações sérias, nenhuma arte atrás de texto, alvos de toque de pelo menos 44 px, sem rolagem horizontal, sem telefone e placeholders visíveis.
  - Troca de universo: sem recarregar e lembrada depois do reload; também funciona sem JavaScript.
  - Movimento: glitch parado com `prefers-reduced-motion`.
  - SEO: prévia certa para cada universo.

Na primeira vez, instale o navegador: `pnpm exec playwright install chromium`.

> **WSL sem sudo:** se o Chromium não abrir por falta de `libnss3`/`libnspr4`/`libasound2`, aponte para bibliotecas extraídas numa pasta sua:
>
> ```bash
> export LD_LIBRARY_PATH=$HOME/.local/opt/chrome-libs/usr/lib/x86_64-linux-gnu:$HOME/.local/opt/chrome-libs/lib/x86_64-linux-gnu
> pnpm test:e2e
> ```
>
> Com sudo, `pnpm exec playwright install-deps chromium` resolve de vez.

### CI

`.github/workflows/ci.yml` roda a cada push na `main` e em pull requests, com jobs separados: **ESLint**, **Prettier**, **TypeScript**, **Vitest** e **Playwright** (build + E2E + axe). Quando o Playwright falha, os resultados ficam como artefato por 7 dias.

## Como trocar o conteúdo

Todo o texto está em arquivos TypeScript tipados em [`src/content/`](src/content/). Não há CMS: edite, rode `pnpm dev` e veja.

| Arquivo                    | O que tem                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------- |
| `perfil.ts`                | Nome, frases do topo, "Sobre", cidades, links (GitHub, LinkedIn, e-mail), contato e foto |
| `projetos.ts`              | Os três projetos, os prints do topo e o número de pessoas da Confraria                   |
| `experiencia.ts`           | Linha do tempo profissional                                                              |
| `formacao.ts` / `stack.ts` | Formação e tecnologias                                                                   |
| `secoes.ts`                | Itens do menu e títulos das seções em cada universo                                      |

**Textos por universo.** Campos do tipo `PorTema` têm um `padrao` e, se quiser, uma versão por tema. O que não tiver versão própria usa o `padrao`:

```ts
frase: {
  padrao: "Dev full stack. Construo software de ponta a ponta, do problema à entrega.",
  oficina: "Dev full stack. Construo software de ponta a ponta, com ofício e cuidado de artesão.",
},
```

**Número de pessoas da Confraria.** Em `src/content/projetos.ts`, troque `null` pelo número:

```ts
export const PESSOAS_NA_CONFRARIA: number | null = 12;
```

Enquanto for `null`, a página mostra `[Nº de pessoas]` destacado em amarelo.

**Telefone:** não publique. Um teste falha se aparecer um número com cara de telefone ou um link `tel:`.

## Como trocar as imagens

Enquanto uma imagem tem `src: null`, a página mostra um placeholder hachurado com a etiqueta **"Imagem pendente"**, já na proporção final. Para trocar:

1. Salve o arquivo em [`public/images/`](public/images/), na proporção indicada abaixo.
2. No arquivo de conteúdo, troque `src: null` pelo caminho, por exemplo `src: "/images/confraria-estoque.png"`.
3. Confira o `alt`: ele descreve a imagem para quem usa leitor de tela.

| Onde aparece               | Arquivo sugerido         | Proporção | Onde editar                |
| -------------------------- | ------------------------ | --------- | -------------------------- |
| Topo: site da Defensoria   | `defensoria-home.png`    | 16:10     | `vitrine` em `projetos.ts` |
| Topo: Confraria no celular | `confraria-celular.png`  | 9:19      | `vitrine` em `projetos.ts` |
| Confraria: tela de estoque | `confraria-estoque.png`  | 9:19      | projeto `confraria`        |
| Confraria: próximo da vez  | `confraria-proximo.png`  | 9:19      | projeto `confraria`        |
| Defensoria: página interna | `defensoria-interna.png` | 16:10     | projeto `defensoria`       |
| Clone do TabNews           | `tabnews.png`            | 16:10     | projeto `tabnews`          |
| Sua foto                   | `kaio.jpg`               | 4:5       | `foto` em `perfil.ts`      |

As imagens passam pelo `next/image`, que gera tamanhos e formatos otimizados. Exporte os prints em 2x (por exemplo, 1600×1000 para 16:10).

## Como os universos funcionam

- **Tema na página:** `data-theme="sutil|lote|oficina|multiverso"` no `<html>`. O `layout.tsx` lê o cookie `universo` no servidor; valor ausente ou inválido vira `sutil`.
- **Troca:** o cliente grava o cookie e pede ao servidor a página no novo tema (`router.refresh()`). O atributo e a estrutura das seções chegam juntos, sem recarregar e sem perder a rolagem. Sem JavaScript, cada opção é um link para `/universo/<tema>`, que grava o cookie e volta.
- **Link compartilhável:** `/?universo=<tema>`. O `src/proxy.ts` aplica o tema já na primeira resposta, inclusive para o robô que monta a prévia do link.
- **Tokens:** cores, fontes, raios e sombras ficam em [`src/themes/tokens.css`](src/themes/tokens.css), um bloco por tema. O que um tema não define vem do Sutil. Os pares de texto e fundo são testados para contraste de pelo menos 4,5:1.
- **Registro:** [`src/themes/registry.ts`](src/themes/registry.ts) tem nome, descrição, as duas cores da bolinha e a ordem dos universos.
- **Seções:** `src/components/sections/<tema>/` traz a variante de cada universo, e `sections/comum/` o que é compartilhado com estilos por tema. `Secoes.tsx` escolhe a variante.
- **Arte:** `src/components/decor/<tema>/`, carregada com `next/dynamic` só para o tema ativo. A regra é que a arte nunca passa atrás de texto; o teste mede isso.
- **Fontes:** `next/font` em `src/app/fonts.ts`. A Saira Stencil One fica em `src/app/fontes/`, porque saiu do `next/font/google`.

## Prévia do link (Open Graph) e SEO

- Uma imagem 1200×630 por universo, gerada no build em `/opengraph-image/<tema>` (`src/app/opengraph-image.tsx`).
- A página usa a prévia do tema em que foi aberta; sem cookie, a do Sutil.
- Também ficam prontos: título, descrição, Twitter card, JSON-LD de `Person` (sem telefone), canônico, `robots.txt`, `sitemap.xml` e ícone.

## Deploy na Vercel

1. Importe o repositório na Vercel. O framework é detectado como Next.js e o pnpm pelo `packageManager`.
2. Sem variável nenhuma, as URLs absolutas usam o domínio de produção da Vercel.
3. Com domínio próprio, defina `NEXT_PUBLIC_SITE_URL` (por exemplo, `https://kaiocabral.dev`) em _Settings → Environment Variables_.

A página é renderizada a cada requisição, porque o tema vem do cookie. As imagens de prévia, o `robots.txt` e o `sitemap.xml` são estáticos.

## Regras de design (do SPEC)

- Contraste mínimo de 4,5:1 (3:1 em texto grande) em todos os temas.
- Nada de arte atrás de texto.
- Alvos de toque de pelo menos 44 px e foco visível.
- `prefers-reduced-motion`: o glitch do Multiverso fica parado.
- Multiverso: só atmosfera, sem personagem, símbolo ou nome de filme ou HQ.
- Nada de telefone.
