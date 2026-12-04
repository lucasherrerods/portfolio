# Design

Regras visuais do portfólio. Baseadas em "Visual design rules you can safely follow every time", de Anthony Hobday (https://anthonyhobday.com/sideprojects/saferules/).

Nenhuma regra é obrigatória: quebre qualquer uma quando houver um bom motivo, e anote o motivo em "Exceções". Sem motivo, siga.

## As 28 regras

### Cor
1. **Sem preto e branco puros.** Use quase-preto e quase-branco.
2. **Sature os neutros.** Um toque da cor principal nos cinzas (saturação HSB abaixo de ~5%).
3. **Uma temperatura só.** Neutros quentes ou frios, nunca os dois.
4. **Cores da paleta com brilhos distintos**, para não disputarem atenção.
5. **Alto contraste no que importa** (botões, conteúdo). Estrutura e sombras com o menor contraste possível.
6. **Container perto do fundo:** diferença de brilho HSB de até 12% no escuro e até 7% no claro.
7. **O que está mais perto é mais claro**, nos dois temas.
8. **Ícone ao lado de texto com menos contraste** (opacidade menor), porque pesa mais que a letra.

### Bordas e profundidade
9. **A borda contrasta com o container e com o fundo:** no escuro, mais clara que os dois; no claro, mais escura.
10. **Blur da sombra = 2 × deslocamento Y.** Quanto mais perto, menor a opacidade.
11. **Sem sombras no tema escuro.** Elevação por brilho.
12. **Uma técnica de profundidade só**, usada sempre.
13. **Nunca dois divisores rígidos juntos** (troca de fundo, borda de container, linha).
14. **Cantos aninhados:** raio interno = raio externo − espaço entre eles.

### Layout e espaçamento
15. **Seja deliberado:** todo espaço, tamanho, cor e alinhamento tem um motivo explicável.
16. **Tudo alinhado com alguma coisa.**
17. **Alinhamento óptico vence o matemático** quando a forma engana o olho.
18. **Escala de medidas:** múltiplos de 4/8.
19. **Grid de 12 colunas** quando houver grid horizontal.
20. **Meça o espaço entre pontos de alto contraste**, não entre bordas invisíveis.
21. **Padding externo ≥ espaço interno** entre os elementos do container.
22. **Peso visual em triângulo:** o elemento mais pesado primeiro, na borda de fora.
23. **Fundo complexo pede frente simples**, e vice-versa.

### Texto e componentes
24. **Corpo com 16px ou mais.**
25. **Linha com ~70 caracteres** (60 a 80).
26. **Texto grande com tracking e entrelinha menores; texto pequeno com maiores.**
27. **No máximo duas fontes.**
28. **Botão com padding horizontal = 2 × vertical.**

## Como valem aqui

| Regra | No portfólio | Onde |
|---|---|---|
| Cor (1, 2, 3) | Neutros frios tingidos de violeta. Mais escuro `#0f0f16`, mais claro `#fcfcfe`. | `src/shared/styles/tokens.css` |
| Ritmo da página | Seções alternam entre a **faixa** (índigo/violeta: hero, processo, contato, rodapé) e o fundo neutro. A troca de fundo já é o divisor: sem linha extra entre elas (regra 13). | `bg-faixa`, `Secao tom="faixa"` |
| Contraste (5, 4) | Uma cor de destaque (`primaria`) no fundo neutro e `faixa-suave` na faixa. O verde `disponivel` só em status. | tokens |
| Títulos | Sempre em duas cores: a segunda parte leva o destaque. | `TituloDuplo` |
| Profundidade (9, 11, 12, 7) | Só borda + brilho, sem sombras nos dois temas. `superficie` é mais clara que `fundo`. | `bg-superficie border-borda` |
| Cantos (14) | Cartão `rounded-3xl` (24) com `p-2` (8) → imagem `rounded-2xl` (16). | `CartaoDeProjeto` |
| Espaço (18, 21) | `gap-2/4/6/8/12`, seção com `py-24`. Cartão com `p-6`/`p-8`, itens dentro com `gap-4` ou menos. | classes do Tailwind |
| Grid (19) | `lg:grid-cols-12` no hero, sobre e contato (7 + 5, 6 + 6). | |
| Texto (24, 25, 26) | Corpo 16px, `text-lg` nos parágrafos de abertura, `max-w-[60ch]`. Títulos com `tracking-tight`; rótulos `uppercase tracking-wider`. | `Secao` |
| Fontes (27) | Outfit (negrito) nos títulos, Inter no corpo. Ambas hospedadas no próprio site. | `@fontsource-variable/*` |
| Botão (28) | `px-6 py-3`, sempre em pílula. Um preenchido por bloco; o resto em contorno. Na faixa, as variantes `claro`. | `Botao` |
| Ícone (8) | `size-4 opacity-70` ao lado de texto. | |
| Fundo complexo (23) | A mancha de luz do hero fica atrás de texto simples. | `Hero` |

## Movimento

- Toda animação respeita "reduzir movimento" (`MotionConfig reducedMotion="user"` e `motion-reduce:`).
- Entrada de seção: subir 16px e aparecer em 0,5s, uma vez só (`Revelar`).
- **Abertura com mate** (`MateDeAbertura`): só o tabuleiro, grande e sem moldura, sobre o fundo do site. Nada de título, legenda ou frase. Toca o fim da Partida do Século (Byrne × Fischer, 1956), o mate em 3, de 39…Ce2+ até 41…Tc2#, visto pelas pretas. As casas do lance acendem e os cavalos saltam em arco. No mate, a casa do rei fica vermelha e o rei tomba; um instante depois, o próprio tabuleiro se desfaz em onda a partir do rei, casa por casa, e o site aparece por trás. Único texto: "Pular", discreto no canto. Não aparece com movimento reduzido. Cada lance é conferido em `mate.test.ts`.
- **Seleção antes de aparecer** (`Selecionar`): um cursor com nome (entender, testar, construir, entregar) entra, arrasta uma caixa de seleção do tamanho do bloco, com alças nos cantos e a medida `L × A`, e só então o conteúdo aparece. Vale para títulos de seção e cartões. Com movimento reduzido, o conteúdo aparece direto.
- **Xadrez** (`modules/chess`): na pasta `xadrez` de "Fora do código", aberta por padrão, o tabuleiro reproduz a Partida da Ópera (Morphy, 1858), um lance a cada 1,1s, com as peças deslizando e as casas do último lance destacadas. Só anda enquanto está na tela; no fim, espera e recomeça. Com movimento reduzido, mostra a posição final parada. Casas e peças usam `--color-casa-*` e `--color-peca-*`.
- **Cursor de foco** (`CursorFoco`): colchetes nos quatro cantos seguem o mouse e abraçam o link ou botão embaixo dele. Só com mouse; o cursor do sistema continua. Usa `mix-blend-difference` para aparecer em qualquer fundo.
- **Nome em retícula** no fim do rodapé: o nome gigante preenchido por pontos, cortado pela borda.
- Os cursores usam `--color-cursor-1…4`, iguais nos dois temas, com brilhos distintos (regra 4).
- A barra de build no rodapé da tela avança a cada seção vista (`BarraDeBuild`).
- Os cartões do hero flutuam devagar; a fita de palavras rola. Os dois param com movimento reduzido.

## Exceções, e por quê

- **14px** (`text-sm`) em rótulos, etiquetas, datas e stack: são apoio, o corpo continua em 16px.
- **Mancha de luz** (`bg-brilho`) no hero: decoração atrás de tudo, não indica profundidade.
- **Fonte mono** nos elementos de "ferramenta de dev" (terminal, barra de build, pastas): é a do sistema, não uma terceira fonte da marca.
- **Rotação** leve na foto, no post-it e na fita: decoração, para quebrar a grade sem desalinhar o conteúdo.

## Checklist

- [ ] Sem `#000`/`#fff`; cores só dos tokens
- [ ] Medidas na escala de 4/8
- [ ] Corpo ≥ 16px, ~60–70ch, no máximo 2 fontes
- [ ] Botões `y : x = 1 : 2`
- [ ] Só borda e brilho como profundidade
- [ ] Raios aninhados `interno = externo − gap`
- [ ] Nunca dois divisores rígidos juntos
- [ ] Ícones junto ao texto com contraste reduzido
- [ ] Testado nos dois temas, no celular e com "reduzir movimento"
