# Portfólio · Kaio Cabral

Portfólio pessoal de dev full stack: quem eu sou, onde trabalhei, o que construí e o que dizem do meu trabalho, numa página só. A mesma página existe em **4 universos**, que trocam cores, fontes e alguns ornamentos; o conteúdo é igual em todos.

| Universo                           | Estética                                                                                         |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Migrações** (padrão, id `sutil`) | Claro e limpo, com os lugares onde morei: calçadão do Rio, azulejo da Pampulha, ponte de Floripa |
| **Lote de café**                   | Saca de café, kraft e carimbo                                                                    |
| **Games** (id `oficina`)           | Azul-petróleo escuro, latão e serifa                                                             |
| **Cinema** (id `multiverso`)       | Noite urbana com cores desalinhadas                                                              |

O visitante troca de universo pelo botão fixo com o ícone do universo atual, que abre os outros três, pelos quadros da seção "4 universos, pensados por mim." ou pela paleta ⌘K. A escolha fica num cookie lido no servidor, então a página já chega no tema certo, sem piscar.

A especificação e os protótipos de referência estão em [`portfolio-v2/`](portfolio-v2/) (`SPEC-v2.md`, `design/` e o kit da marca em `marca/`).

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
| `pnpm test:e2e:iphone`      | Só os testes essenciais, no WebKit (o motor do Safari), em tela de iPhone           |
| `pnpm check`                | Lint, tipos, Vitest e build, nessa ordem                                            |

### Testes

- **Vitest** (`tests/unit`): conteúdo (sem telefone, links válidos, imagens que existem, números do topo batendo com as listas), registro de temas, cookie, arquivos do kit da marca iguais aos originais, contraste dos pares de cor de cada tema (lidos do `tokens.css`), proxy, robots e sitemap.
- **Playwright** (`tests/e2e`), em 1440 px e 390 px:
  - Para cada universo: ordem das seções, axe sem violações sérias, alvos de toque de pelo menos 44 px, sem rolagem horizontal, sem telefone e espaços reservados visíveis.
  - Marca: favicon, ícone da Apple e manifest do universo ativo; `/favicon.ico` igual ao do kit.
  - Troca de universo: sem recarregar e lembrada depois do reload; também funciona sem JavaScript.
  - Paleta ⌘K: abre e fecha por teclado, foco preso, setas, Enter, copiar e-mail e trocar universo.
  - SEO: prévia certa para cada universo.

- **iPhone:** os testes marcados com `@iphone` (trocar de universo, carrosséis, experiências) rodam também no WebKit. Não substitui um aparelho real. Na sua máquina, instale antes com `pnpm exec playwright install --with-deps webkit` (pede sudo); no GitHub roda sozinho.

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

`.github/workflows/ci.yml` roda a cada push na `main` e em pull requests, com jobs separados: **ESLint**, **Prettier**, **TypeScript**, **Vitest** e **Playwright** (build + E2E + axe), este dividido em 4 partes que rodam ao mesmo tempo, mais os essenciais no **WebKit**. Quando o Playwright falha, os resultados ficam como artefato por 7 dias.

## Como trocar o conteúdo

Todo o texto está em arquivos TypeScript tipados em [`src/content/`](src/content/). Não há CMS: edite, rode `pnpm dev` e veja.

| Arquivo            | O que tem                                                                |
| ------------------ | ------------------------------------------------------------------------ |
| `perfil.ts`        | Nome, cargo, texto do topo, princípios, foto, links e os números do topo |
| `trajetoria.ts`    | Marcos da linha do tempo, de 2022 a hoje                                 |
| `experiencias.ts`  | Experiências com resumo, itens e tecnologias                             |
| `organizacoes.ts`  | Empresas (nome, sigla e cor do selo)                                     |
| `readme.ts`        | O cartão README, a stack e o link do currículo                           |
| `projetos.ts`      | Os projetos, os prints e o número de pessoas da Confraria                |
| `recomendacoes.ts` | Recomendações do LinkedIn                                                |
| `canais.ts`        | Canais que me formaram; a seção só aparece com `MOSTRAR_CANAIS = true`   |
| `estudos.ts`       | "Como estou estudando" e os certificados                                 |
| `secoes.ts`        | Ícones do dock e o texto da seção de universos                           |

**Espaço reservado.** O que ainda não foi enviado é escrito como `{ pendente: "o que falta" }` e aparece na página entre colchetes, em amarelo tracejado. Para preencher, troque pelo valor real:

```ts
// antes
nome: { pendente: "Canal 2" },
// depois
nome: "Nome do canal",
```

**Recomendações.** Cada item de `recomendacoes` tem empresa, texto, nome, detalhe e foto; os avatares são agrupados por empresa na ordem da lista. O número do topo e o "pessoas recomendam" saem da lista. Nas longas, use só frases originais e marque o corte com "[…]".

**Currículo.** Edite `scripts/curriculo.html` e rode `pnpm curriculo`: ele refaz `public/curriculo-kaio-cabral.pdf` e falha se passar de uma página. Mudou experiência ou projeto no site? Atualize aqui também.

**Telefone:** não publique. Um teste falha se aparecer um número com cara de telefone ou um link `tel:`.

## Como trocar as imagens

Uma imagem com `src: null` aparece como espaço reservado hachurado com a etiqueta do que falta, já no tamanho final. Para trocar:

1. Salve o arquivo em [`public/images/`](public/images/).
2. No arquivo de conteúdo, troque `src: null` pelo caminho, por exemplo `src: "/images/kaio-real.jpg"`.
3. Confira o `alt`: ele descreve a imagem para quem usa leitor de tela.

| Onde aparece                   | Proporção | Onde editar                       |
| ------------------------------ | --------- | --------------------------------- |
| Foto original, no README       | 4:5       | `foto` em `readme.ts`             |
| Prints da Confraria            | 9:19      | projeto `confraria`               |
| Prints da Defensoria e TabNews | 16:10     | projetos `defensoria` e `tabnews` |

As imagens passam pelo `next/image`, que gera tamanhos e formatos otimizados. Exporte os prints em 2x.

## Como os universos funcionam

- **Tema na página:** `data-theme="sutil|lote|oficina|multiverso"` no `<html>`. O `layout.tsx` lê o cookie `universo` no servidor; valor ausente ou inválido vira `sutil`.
- **Troca:** o cliente grava o cookie e pede ao servidor a página no novo tema (`router.refresh()`), sem recarregar e sem perder a rolagem. Sem JavaScript, cada opção é um link para `/universo/<tema>`, que grava o cookie e volta.
- **Link compartilhável:** `/?universo=<tema>`. O `src/proxy.ts` aplica o tema já na primeira resposta, inclusive para o robô que monta a prévia do link.
- **Tokens:** cores, fontes, pesos e sombras ficam em [`src/themes/tokens.css`](src/themes/tokens.css), um bloco por tema. A página tem uma estrutura só; os universos mudam os tokens. Texto na cor de destaque só vai sobre a superfície, onde o contraste passa de 4,5:1 em todos os temas.
- **Registro:** [`src/themes/registry.ts`](src/themes/registry.ts) tem nome, descrição, as cores do kit da marca e a cor da barra do navegador de cada universo.
- **Arte do Migrações:** ondas, ponte, azulejo e igrejinha são componentes SVG em `src/components/decor/`.
- **Retrato do topo:** `src/components/secoes/Retrato.tsx`, com uma arte por universo: calçadão (Migrações), café com leite (Lote), moldura de latão (Games) e teia com a foto virando poeira (Cinema). Cada universo tem o seu retrato em `public/images/topo-<tema>.webp`, gerado por IA a partir de fotos reais e depois recortado; os textos alternativos ficam em `retratos`, em `perfil.ts`. A poeira já vem no arquivo do Cinema.
- **Troca automática:** as recomendações (em todas as telas) e os projetos (no celular, onde são um carrossel) passam sozinhos quando a barrinha de `src/components/ui/BarraDeTempo.tsx` acaba. Nas recomendações, o tempo acompanha o tamanho do texto, e os avatares escolhem uma. O tempo para fora da tela, com o dedo em cima, com o mouse no texto e com o foco do teclado.
- **Troca de universo:** cada destino entra com a sua cena, em `src/components/transicao/`: a teia puxa a página (Cinema), o portão fecha e abre (Games), o café enche a tela (Lote) e um bando de gaivotas traz o tema (Migrações). A busca no servidor acontece durante o primeiro gesto, com a tela ainda viva, e a página sempre abre no topo. Com "menos movimento" ligado no aparelho, ou sem a View Transitions API, a troca é direta.
- **Som das trocas:** `src/components/transicao/som.ts`, com um botão para desligar na lista de universos. A origem e a licença dos arquivos estão em [`public/sons/LEIA-ME.md`](public/sons/LEIA-ME.md).
- **Emblema do botão:** a cada 3 s, um gesto curto do universo em `src/components/decor/EfeitoDoEmblema.tsx`: ondas (Migrações), fumacinha de café (Lote), engrenagem (Games) e cores desalinhadas (Cinema). Para quando a lista está aberta.

## Marca

O kit em `portfolio-v2/marca/` foi copiado sem mudanças para `public/marca/` (um teste compara os bytes). O logo do site é um SVG em linha com o K na cor do texto e o C na cor do universo (`--kc-c`), com os mesmos caminhos do kit. Favicon, ícone da Apple e manifest seguem o universo ativo: o `manifest.ts` lê o cookie, e o proxy serve `/favicon.ico` da pasta do universo.

## Prévia do link (Open Graph) e SEO

- Uma imagem 1200×630 por universo, gerada no build em `/opengraph-image/<tema>` (`src/app/opengraph-image.tsx`), com o símbolo KC e os quatro avatares do kit.
- A página usa a prévia do tema em que foi aberta; sem cookie, a do Migrações.
- Também ficam prontos: título, descrição, Twitter card, JSON-LD de `Person` (sem telefone), canônico, `robots.txt` e `sitemap.xml`.

## Deploy na Vercel

1. Importe o repositório na Vercel. O framework é detectado como Next.js e o pnpm pelo `packageManager`.
2. Sem variável nenhuma, as URLs absolutas usam o domínio de produção da Vercel.
3. Com domínio próprio, defina `NEXT_PUBLIC_SITE_URL` (por exemplo, `https://kaiocabral.dev`) em _Settings → Environment Variables_.

A página é renderizada a cada requisição, porque o tema vem do cookie. As imagens de prévia, o `robots.txt` e o `sitemap.xml` são estáticos.

## Regras de design

- Contraste mínimo de 4,5:1 (3:1 em texto grande) em todos os temas.
- Alvos de toque de pelo menos 44 px e foco visível.
- `prefers-reduced-motion`: sem animações de entrada, pulsos ou transições.
- Conteúdo que ainda não chegou fica visível como espaço reservado; nada é inventado.
- Nada de telefone.
