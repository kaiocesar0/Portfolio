# Portfólio Kaio Cabral · especificação

Portfólio pessoal com **4 universos**: o mesmo conteúdo em quatro estéticas. O visitante troca de universo por um botão fixo sempre visível. Também há um atalho escondido, a igrejinha da Pampulha, que leva para o próximo universo.

As referências visuais estão em `design/`. São HTML estático exportado do protótipo: copie as cores, fontes, espaçamentos, SVGs e a ordem das seções. A estrutura de componentes você escolhe.

| Arquivo | Universo | Papel |
|---|---|---|
| `design/sutil.html` | Sutil | **Tema padrão.** Ondas do calçadão (RJ), azulejo da Pampulha (MG), ponte de Floripa (SC), igrejinha escondida no contato |
| `design/lote.html` | Lote de café | Saca de café, kraft, carimbos, estêncil |
| `design/oficina.html` | Oficina | Latão, engrenagens, serifa, azul-petróleo escuro |
| `design/multiverso.html` | Multiverso | Noite urbana, prédios em perspectiva, cores desalinhadas, glitch |

Dentro dos HTML, ignore as tags `<x-dc>`, `<helmet>` e o script `DCLogic`. São do editor do protótipo. O conteúdo de verdade é o HTML e CSS inline dentro delas.

## Stack

- Next.js (App Router), TypeScript estrito, Tailwind CSS v4, pnpm.
- Deploy na Vercel.
- Vitest para unidade, Playwright para E2E e @axe-core/playwright para acessibilidade.
- ESLint e Prettier.
- Sem CMS: o conteúdo fica em arquivos TypeScript tipados.

## Arquitetura

```
src/
  app/            layout.tsx (lê o cookie do tema), page.tsx, opengraph-image.tsx
  content/        perfil.ts, projetos.ts, experiencia.ts, formacao.ts, stack.ts  (tipados)
  themes/         registry.ts (id, nome, descrição, cores das bolinhas), tokens em CSS
  components/
    sections/     Hero, Projetos, Sobre, Universos, Experiencia, Contato
    decor/        sutil/*, lote/*, oficina/*, multiverso/*  (SVGs e arte por tema)
    TrocarUniverso.tsx
```

- **Tema:** `data-theme="sutil|lote|oficina|multiverso"` no `<html>`. Os tokens (cores, fontes, raio, sombra) são variáveis CSS por tema, usadas pelo Tailwind.
- **Persistência:** cookie `universo`, lido no servidor (no `layout.tsx`), para a página já chegar no tema certo, sem piscar. A troca de tema atualiza o cookie e o atributo no cliente, sem recarregar.
- **Arte por tema:** componentes em `decor/`, carregados com `next/dynamic` só para o tema ativo.
- **Fontes:** `next/font/google`, cada uma em uma variável CSS. Sutil: Unbounded + Figtree. Lote: Saira Stencil One + Public Sans. Oficina: Marcellus + Alegreya Sans. Multiverso: Unbounded + Figtree. A seção Universos usa a fonte de exibição de todos os temas.
- **Seções iguais nos quatro temas:** Hero, Projetos, Sobre ("Código com olhar de quem gosta de arte"), Universos, Experiência e Contato. Só os nomes dos títulos mudam por tema: no Lote, "Lotes selecionados", "Origem controlada" e "Histórico de safras". Copie de `design/lote.html`.

## Botão "Trocar universo"

- Fixo no canto inferior direito, com o texto "Trocar universo" e quatro bolinhas, cada uma com as duas cores do tema. O tema atual fica marcado com um anel. No celular aparecem só as bolinhas, e o botão tem pelo menos 48 px.
- Ao clicar, abre um painel pequeno, sem modal, com os quatro universos: nome e uma linha de descrição. Navegável por teclado: Esc fecha e o foco volta ao botão.
- Na primeira visita, um aviso discreto ao lado: "Este portfólio tem 4 universos". Some sozinho e não volta (fica guardado em localStorage).
- O rodapé tem um espaço embaixo para o botão não cobrir os links.

## Seção "4 universos, pensados por mim." (nome fatiado)

- Título: "4 universos, pensados por mim."
- Texto: "O mesmo portfólio em quatro estéticas. Cada uma nasceu de algo que me move: café, os lugares onde morei, ofício e cinema. Escolha a sua, o conteúdo é o mesmo em todas."
- Quatro fatias lado a lado. "Kaio Cabral" atravessa as quatro, cada pedaço na fonte e nas cores de um universo. Cada fatia é um link que troca o tema. A fatia do tema atual mostra o selo "você está aqui".
- Tamanho do nome por fonte, para ele cobrir as quatro fatias: Lote `clamp(64px,14vw,196px)`, Sutil `clamp(48px,10.2vw,140px)`, Oficina `clamp(64px,14.4vw,204px)`, Multiverso `clamp(46px,9.4vw,130px)`.
- No celular: mantém as 4 colunas, esconde descrição e símbolo, e o nome usa 12vw, 8.4vw, 12.2vw e 7.8vw (na mesma ordem).
- Descrições dos universos:
  - **Lote de café:** "Sacas, carimbos e papel kraft. O café que move o setor e virou a Confraria."
  - **Sutil:** "Calçadão do Rio, azulejo da Pampulha e a ponte de Floripa, só no fundo. Tem uma igrejinha escondida."
  - **Oficina:** "Latão, engrenagens e luz de lampião. Software feito com cuidado de artesão."
  - **Multiverso:** "Noite na cidade, cores desalinhadas e uma travadinha de quadro de vez em quando."

## Regras de design (não negociáveis)

- Contraste mínimo de 4,5:1 no texto e 3:1 no texto grande, em todos os temas.
- Nada de arte atrás de texto. Ornamentos ficam fora da área de leitura e somem em telas menores, se precisar.
- Alvos de toque com pelo menos 44 px. Foco visível no tema.
- `prefers-reduced-motion`: o glitch do Multiverso fica parado.
- Nada de rótulo pequeno acima de título, nem grade de cards todos iguais.
- Multiverso: só a atmosfera. Nada de personagem, símbolo ou nome de filme ou HQ.
- Cabeçalho no celular: some o nome e a navegação fica em uma linha só.

## Conteúdo

**Perfil:** Kaio Cabral, Dev Full Stack, Assessor de Tecnologia na Defensoria Pública de Santa Catarina. Mora em São José, SC.
- Frase: "Dev full stack. Construo software de ponta a ponta, do problema à entrega."
- Apoio: "Assessor de Tecnologia na Defensoria Pública de Santa Catarina. Escrevo a spec, registro as decisões e entrego coisas que as pessoas usam."
- Links: GitHub https://github.com/kaiocesar0, LinkedIn https://www.linkedin.com/in/kaioc, e-mail kcesar0910@gmail.com. **Não publique telefone.**

**Projetos:**
1. **Confraria do Café** (repo `kaiocesar0/cafe-com-geti`). App interno, em uso desde 2026.
   - Descrição: "Na copa do setor, café, leite e filtro acabavam e só então alguém percebia, e ninguém sabia de quem era a vez de repor. Criei um app que mostra o estoque no celular, calcula o próximo da vez por item e avisa o grupo no Google Chat na hora certa."
   - Destaques: fila justa (quem contribuiu menos é o próximo; empate vai para quem deve há mais tempo); alertas só quando chega a 1, zera ou volta ao estoque; spec antes do código e 24 decisões em ADRs; `[Nº de pessoas]` usando no dia a dia (**placeholder: perguntar ao Kaio**).
   - Stack: Next.js, TypeScript, shadcn/ui, Drizzle, Neon, Vitest e Vercel.
2. **Site da Defensoria Pública de SC** (https://defensoria.sc.def.br). "Desenvolvi do zero o novo site oficial, com foco em acessibilidade e performance, sobre o Design System institucional que também criei."
3. **Clone do TabNews** (repo `kaiocesar0/clone-tabnews`). "Reconstruí o TabNews do zero no curso do Filipe Deschamps: API versionada, ativação de usuários por e-mail, sessões e migrations, com 14 suítes de teste de integração."

**Sobre:** "Sou criativo: gosto de arte, de design e de detalhe bem acabado. Comecei como jovem aprendiz, liderei equipe no varejo, passei por suporte e QA até chegar ao desenvolvimento. Por isso testo o que construo e penso em quem vai usar."

**Experiência:**
- 2026 até hoje: Assessor de Tecnologia, Defensoria Pública de SC. Design System e boilerplate da casa, novo site oficial e front-end dos sistemas internos. Entrou como desenvolvedor em jan/2026 e virou assessor em set/2026.
- 2025: Desenvolvedor Full Stack, Fivelabs. WebSockets que mantêm os painéis do Qlik atualizados em tempo real.
- 2024: Analista de QA, Fivelabs. Planos de teste num CRM e num sistema de comissões; CI cerca de 2 horas mais rápida.
- 2022 a 2023: Técnico de Operações, Fivelabs. Suporte Salesforce e integrações com o CRM.
- 2018 a 2022: Antes da tecnologia. Jovem aprendiz na Supermix, assistente administrativo na COPASA e fiscal de caixa no Grupo Koch, coordenando mais de 20 pessoas.

**Formação:** Engenharia de Software (curso.dev); Administração e Negócios (Estácio, 2021–2023); Aprendizagem (SENAI BH CECOTEG, 2018–2020).

**Stack:** React, TypeScript, Next.js, Tailwind, React Native, PHP, Laravel, Node.js, PostgreSQL, TDD, Playwright, Jest, Vitest, Docker.

**Imagens:** os prints dos projetos e a foto ainda não existem. Use placeholders com proporção fixa (16:10 para prints, 9:19 para celular, 4:5 para a foto) em `public/images/`, para trocar depois.

## Ordem de entrega

1. Base do projeto: Next.js, Tailwind, lint, Vitest e Playwright configurados.
2. Conteúdo tipado em `src/content`.
3. Tema Sutil completo e responsivo, fiel a `design/sutil.html`.
4. Troca de universo: cookie, `data-theme` e botão com painel.
5. Seção Universos (nome fatiado).
6. Os outros três temas, um por vez: Lote, Oficina e Multiverso.
7. Imagem de prévia por tema com `opengraph-image`, metadados e SEO.
8. Testes: Vitest para o conteúdo e o registro de temas; Playwright passando pelos 4 temas, com axe sem violações sérias, troca de tema funcionando e o tema lembrado depois de recarregar.
9. README com como rodar e como trocar conteúdo e imagens.

Ao fim de cada etapa: rodar lint, testes e build, e fazer um commit com uma mensagem clara.
