# Logo KC · Kaio Cabral

O C abraça o K. O K fica na cor do texto e o C na cor de destaque de cada universo.

## Arquivos
- svg/kc-<universo>.svg: símbolo sem fundo (sutil, lote, oficina, multiverso)
- svg/kc-<universo>-avatar.svg: no círculo, para foto de perfil
- svg/kc-<universo>-pequeno.svg: traço mais grosso, para 24 px ou menos
- svg/kc-assinatura-<universo>(-transparente).svg: símbolo + kaio.cabral na horizontal
- svg/kc-empilhada-<universo>.svg: símbolo em cima, nome embaixo
- svg/uma-cor/: preto, branco e uma cor
- icones/<universo>/: favicon.ico/svg, 16/32/48, apple-touch-icon, icon-192/512, maskable-512, site.webmanifest e head-snippet.html

## Cores
| Universo | K e texto | C e destaque | Fundo |
|---|---|---|---|
| Sutil | #111111 | #0f5f73 | #f6f4ee |
| Lote de café | #2a1a0f | #7d1a13 | #c8a46e |
| Oficina | #efe3cf | #d4a24c | #10202a |
| Multiverso | #f6f0ff | #e8384f | #140a26 |

## Regras
- Respiro: em volta, espaço livre igual a 2x a espessura do C.
- Mínimo: símbolo 16 px (use o "pequeno"); assinatura 120 px de largura.
- Sem moldura: não colocar em tecla, quadrado ou cartão. Fundo só no círculo do avatar ou favicon.
- Fora do site, use o Sutil.
- Não esticar, girar, trocar cores fora da tabela, pôr sombra, contorno ou gradiente, nem redigitar o nome em outra fonte.

## No site (Next.js)
Troque o favicon junto com o tema: copie icones/<universo>/ para public/icones/<universo>/ e
aponte o <link rel="icon"> para o universo ativo (data-theme).
