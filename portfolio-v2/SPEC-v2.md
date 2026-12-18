# Portfólio Kaio Cabral · v2 · especificação

A v2 é a página profissional "com marca": cabeçalho flutuante, números em destaque, linha do tempo, experiências com detalhes, README pessoal, projetos, recomendações, canais, estudos e certificados. Ela existe em 4 universos (temas), com o logo KC e um botão para trocar de universo.

A referência visual está em `design/`: `sutil.html`, `lote.html`, `oficina.html` e `multiverso.html`. Abra no navegador, com e sem DevTools no modo celular (390 px). Os quatro arquivos têm o mesmo conteúdo e a mesma estrutura, mudando só o tema. A Sutil tem, além disso, os detalhes dos estados (ver abaixo).

Os arquivos de `design/` são protótipos estáticos com estilos inline. Reescreva em componentes e tokens; não copie o HTML.

## Princípios

- O conteúdo é um só. O universo muda tokens (cores, fontes, raios) e alguns ornamentos, nunca o texto ou a ordem das seções.
- O universo é escolhido pelo visitante, fica salvo em cookie e é lido no servidor, para não piscar o tema errado ao carregar.
- Tudo funciona por teclado, com contraste de pelo menos 4.5:1 no texto e alvos de toque de pelo menos 44 px.
- Respeitar `prefers-reduced-motion`.
- Nada de telefone publicado. Nada de logos, personagens ou nomes de Arcane, Spider-Man ou Cyberpunk.
- Não inventar recomendações nem depoimentos: o que não for real fica como espaço reservado visível até ser preenchido.

## Universos e tokens

| Token | Sutil | Lote de café | Oficina | Multiverso |
|---|---|---|---|---|
| fundo | #ffffff | #c8a46e | #10202a | #140a26 |
| superfície (cards) | #ffffff | #dcc195 | #172c38 | #1f1238 |
| texto | #0d0d0d | #2a1a0f | #efe3cf | #f6f0ff |
| texto secundário | #4b4b4b | #4a3320 | #c2b6a2 | #cbbfe6 |
| linha | #e4e4e4 | #a8855a | #2c4554 | #3a2a5c |
| destaque | #0f5f73 | #7d1a13 | #d4a24c | #ff5068 |
| destaque 2 | #ffc72c | #f3e2b8 | #e8c27a | #ffd23f |
| C do logo KC | #0f5f73 | #7d1a13 | #d4a24c | #e8384f |
| títulos | Unbounded 800 | Saira Stencil One 400 | Marcellus 400 | Unbounded 900 |
| texto corrido | Figtree | Public Sans | Alegreya Sans | Figtree |
| detalhes | JetBrains Mono | JetBrains Mono | JetBrains Mono | JetBrains Mono |

Implementar como variáveis CSS por `[data-theme="sutil|lote|oficina|multiverso"]` no `<html>`, consumidas pelo Tailwind (ou pelo sistema de estilos que o projeto já usa). Fontes via `next/font` ou equivalente, carregando só as do universo ativo quando possível.

## Estrutura da página (ordem)

1. **Cabeçalho flutuante (dock)**, fixo no topo e centralizado:
   - KC (link para o topo);
   - relógio ao vivo "HH:MM · São José" com ponto verde;
   - ícones das seções (Experiência, Projetos, Recomendações, Certificados), com `aria-label` e `title`;
   - botão ⌘K;
   - botão "Contato".
   - No celular somem o relógio, o ⌘K e o rótulo "Início"; o dock nunca passa da largura da tela.
2. **Topo:**
   - pílulas (São José, SC · Full Stack · curso.dev 2026);
   - nome grande "Kaio Cabral" e, logo abaixo em mono, "a.k.a. o dev da Confraria do Café · código, café e arte";
   - subtítulo, texto curto e quatro princípios com ícone (Spec antes do código, Testo o que construo, Olhar de quem gosta de arte, Do problema à entrega);
   - botões "Ver recomendações" e "Copiar e-mail" (copia e mostra confirmação);
   - à direita, o retrato com o selo "Aberto a conversas" e quatro cards de números: anos em tecnologia, projetos em produção, certificados, recomendações.
3. **Trajetória:** linha do tempo horizontal 2018 → 2026 (Jovem aprendiz, Lidera 20+ no varejo, Suporte e operações, QA, Dev full stack, Assessor de Tecnologia). O ponto atual fica destacado. No celular vira grade de 2 colunas.
4. **Minhas experiências** (`#experiencia`):
   - linha do tempo vertical numerada (01, 02, 03) com cards `<details>`: ícone da empresa, nome, cargo, período, resumo e lista;
   - um interruptor "Mais detalhes" abre e fecha cada card; o primeiro começa aberto;
   - a Fivelabs é um item só, com a progressão de cargos (Técnico de Operações → QA → Dev Full Stack);
   - no celular, o interruptor vai para baixo do nome.
5. **README:**
   - cartão com foto, no formato `README.md`: Construindo, Cuidando, Estudando, Fora do código, Curiosidade;
   - um parágrafo sobre como trabalho;
   - "Notas de degustação" com a stack em pílulas;
   - botão "Meu currículo em PDF".
6. **4 universos, pensados por mim.** (`#universos`):
   - o nome "Kaio Cabral" fatiado em 4 quadros, cada quadro no visual de um universo, com nome e descrição;
   - o universo atual leva o selo "você está aqui";
   - clicar num quadro troca o universo;
   - no celular os quadros ficam baixos e as descrições somem.
7. **Projetos:** Confraria do Café (destaque, com print grande), Site da Defensoria Pública de SC, Clone do TabNews. Cada um tem contexto em mono, título, texto, pílulas de stack e link. Link "Todos no GitHub".
8. **O que dizem sobre o meu trabalho:**
   - à esquerda, avatares agrupados por empresa (Defensoria, Fivelabs);
   - clicar num avatar leva a recomendação para o destaque à direita, com aspas grandes, nome, cargo e relação;
   - setas anterior e próxima, contador "1 / N" e link "Ver todas no LinkedIn".
9. **Canais que me formaram:** cards com thumbnail, nome, por que recomendo, tema e "Visitar canal". O primeiro é Filipe Deschamps; os outros são espaços reservados.
10. **Como estou estudando + Certificados:** cartão de destaque com o que estou estudando agora e capa do livro ou curso, ao lado da grade de certificados (curso.dev 2026 e outros).
11. **Contato (`#contato`):** na Sutil é a seção laranja "Bora tomar um café?" com o e-mail em botão; nos outros universos é o bloco de contato do rodapé.
12. **Rodapé:**
    - KC + kaio.cabral, frase "Software de ponta a ponta, do problema à entrega. São José, SC.";
    - colunas Páginas, Redes e Contato (botão que copia o e-mail);
    - "© 2026 Kaio Cabral · feito com café em São José, SC".

## ⌘K

Paleta de atalhos (Ctrl ou Cmd + K e o botão do dock): ir para seções, copiar e-mail, trocar universo, baixar currículo. Modal acessível: foco preso, Esc fecha, setas navegam.

## Sutil: os estados viram o fundo das seções

Na Sutil, cada lugar onde morei vive dentro de uma seção, não em faixas soltas:

- **RJ · topo:** o retrato fica sobre o padrão das ondas do calçadão (preto e branco), com um sol amarelo no canto do card.
- **SC · experiências:** a seção inteira tem fundo #0f5f73, aberta por uma ilustração da ponte Hercílio Luz com o sol laranja (#ff7a3d). Os cards continuam brancos.
- **MG · README:** a seção tem fundo #f5f7fb, e a foto fica em arco sobre o azulejo da Pampulha (#1d4fa3).
- **Café · contato:** a seção é laranja (#ff7a3d), com a silhueta da igrejinha da Pampulha discreta ao fundo, em #f0692c.

Os padrões (`onda` e `azulejo`) estão como `<pattern>` SVG no `design/sutil.html`. Viram componentes SVG reutilizáveis.

## Botão "Trocar universo"

- Fixo no canto inferior direito, com o texto "Trocar universo" e quatro mini avatares do KC, cada um nas cores do seu universo. O atual tem um anel. No celular aparecem só os avatares.
- Ao clicar abre um painel pequeno, sem modal, com os quatro universos. Esc fecha e o foco volta ao botão.
- Na primeira visita, um aviso discreto: "Este portfólio tem 4 universos". Some sozinho e não volta (localStorage).
- O rodapé tem espaço embaixo para o botão não cobrir os links.

## Logo KC

O kit está em `marca/` (leia `marca/LEIA-ME.md`). Copie para `public/marca/` e não redesenhe.

- O C abraça o K. O K usa a cor do texto e o C a cor "C do logo KC" do universo.
- No código, use o SVG inline com `currentColor` no K e `var(--kc-c)` no C.
- Sem moldura, tecla ou quadrado em volta. Só avatar e favicon usam o círculo no tom da página.
- Em 24 px ou menos, use a versão `pequeno` (traço mais grosso).
- O favicon e os ícones trocam com o universo (`marca/icones/<universo>/`), escolhidos no servidor pelo cookie.

## Celular (390 px)

Nada pode passar da largura da tela. Os grids viram uma coluna, exceto os números do topo e os certificados, que ficam em duas. Nos cards de canal, a imagem vai em cima e o texto embaixo. As colunas do rodapé viram lista.

## Conteúdo ainda a preencher

Ficam como espaço reservado visível (fundo amarelo claro) até eu mandar:

- número de recomendações e o texto, nome e cargo de cada recomendação real do LinkedIn;
- "[Nº de pessoas] usando no dia a dia" da Confraria;
- o que estou estudando agora e capa;
- hobby;
- instituição e ano dos certificados;
- canais 2 e 3 do YouTube, com motivo e tema;
- foto real e retrato ilustrado.

## Testes

- Unidade: registro de temas e conteúdo tipado.
- E2E com Playwright, nos 4 universos e em 1440 e 390 px:
  - axe sem violações sérias;
  - nenhuma rolagem horizontal;
  - trocar universo funciona e é lembrado após recarregar;
  - ⌘K abre e fecha por teclado;
  - "Copiar e-mail" copia.
