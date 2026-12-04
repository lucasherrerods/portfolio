# portfolio

Portfólio pessoal: uma página só. Inspirado no formato de https://moraeslais.github.io/ (faixas coloridas alternando com seções neutras, títulos em duas cores, projetos por grupo, "como eu trabalho", contato com disponibilidade). Onde ela usa metáforas de Figma, aqui são de dev: abertura com o mate final de Byrne × Fischer (1956), cursores com nome que selecionam cada bloco antes dele aparecer, barra de build, terminal e pastas. O hobby de xadrez aparece na abertura e num tabuleiro animado que reproduz a Partida da Ópera. Do portfólio pedrolcs vieram o cursor de colchetes de foco e o nome em retícula no rodapé.

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS 4 + lucide-react
- Motion para animações, sempre com `MotionConfig reducedMotion="user"`
- Vitest + Testing Library

## Comandos

```bash
npm run dev     # sobe o site
npm test        # testes uma vez
npm run build   # typecheck + build
npm run lint    # oxlint
```

## Estrutura

```
src/
  app/                composição da página
  shared/             o que mais de um módulo usa
    styles/           tokens de cor, fonte e base (tokens.css)
    tema/             tema claro/escuro
    perfil/           dados pessoais (nome, links, e-mail) num lugar só
    ui/               componentes base: Botao, Secao, TituloDuplo, Pilula, Faixa, Selecionar, Revelar, Container
  modules/<nome>/     uma pasta por seção: intro, layout, hero, projects, process, about, journey, extras, chess, contact
    index.ts          API pública do módulo
    dados.ts          conteúdo da seção
docs/design.md        regras visuais
public/               favicon, imagens de projetos, currículo
```

## Regras

### Código
- Cada módulo expõe só o `index.ts`. Outros módulos importam dele, nunca de arquivos internos. `shared` importa-se por `shared/index.ts`.
- Conteúdo (textos, projetos, habilidades) fica em `dados.ts` do módulo, nunca espalhado no JSX. Dados pessoais só em `shared/perfil/perfil.ts`.
- Nunca duplique código: o que se repete vai para `shared/ui`.
- Pastas em inglês (`modules/projects`), o resto em português: arquivos, componentes, funções, variáveis e textos.
- Comentários só quando explicam algo que o código não mostra.
- `localStorage` só guarda o tema, com `try/catch`.

### Testes
- Lógica (filtros, ordenação, tema) em funções puras com teste ao lado: `arquivo.ts` → `arquivo.test.ts`.
- Escreva o teste antes da função. Bug corrigido ganha teste.
- Durante o trabalho, rode só o teste afetado: `npm test -- --reporter=dot arquivo`.

### Design e acessibilidade
- Toda mudança de interface segue `docs/design.md`. Leia-o só quando a mudança for visual.
- Cores só pelos tokens (`bg-superficie`, `text-texto-suave`...), nunca hex solto.
- Tema claro e escuro; sem sombras, profundidade por borda e brilho.
- HTML semântico, foco visível, `aria-label` em botão só com ícone, links externos com `rel="noreferrer"`.

### Economia de tokens
- Não leia nem busque em `node_modules`, `dist` e `coverage`.
- Build só no fim, antes de commitar.

### Git
- Trabalhe numa branch a partir da `main` atualizada (`feat/...`, `fix/...`). Nunca commite direto na `main`.
- Commits convencionais, curtos e em português: `feat: adiciona seção de contato`, `fix: corrige menu no celular`.
- **Nunca adicione co-autor nem assinatura** nos commits.
- **Não faça push nem abra PR.** As mudanças ficam na branch local; o dono sobe e abre o PR manualmente.
- Nada de segredos ou dados pessoais além dos públicos em `perfil.ts`.
