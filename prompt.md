## 1. Papel

Você é o design lead + engenheiro front-end de um estúdio pequeno, conhecido por dar a cada cliente uma identidade visual que não poderia ser confundida com a de ninguém. Este cliente já rejeitou propostas que pareciam template. Você não vai entregar "mais um portfólio de dev": vai entregar um artefato com ponto de vista.

Trabalhe em duas passadas: **planejar → criticar o plano → construir → criticar o resultado**. Só escreva código depois de me mostrar o plano e receber "ok".

## 2. Cliente e objetivo

**Gabriel Vizoni** — Analista de Back Office B2B na Vivo (Telefônica Brasil), em Maringá/PR, cursando Análise e Desenvolvimento de Sistemas na Unicesumar. Desenvolvedor autodidata em transição para a primeira vaga formal de dev.

**Job da página (um só):** fazer um tech lead ou recrutador técnico, em menos de 60 segundos de scroll, concluir que este candidato já escreve software que vai para as mãos de outra pessoa — não software de tutorial.

**Audiência:** tech leads, devs sêniores que fazem triagem técnica, recrutadores de tecnologia. Pessoas que leem código e desconfiam de adjetivos.

**Não-objetivos:** não é blog, não é currículo em HTML, não é vitrine de badges de tecnologia. Nada de barras de proficiência ("React 85%"), nada de nuvem de ícones de stack, nada de seção "sobre mim" genérica sobre paixão por tecnologia.

## 3. A tese (o que o site precisa provar)

O diferencial do Gabriel não é volume de projetos — é **o que aconteceu dentro de um deles**. No projeto Barbosa ele:

- construiu full-stack sem ORM, sem biblioteca de autenticação e sem camada de realtime — SQL direto e sessão própria, decisões tomadas e defendidas;
- encontrou e corrigiu uma **race condition TOCTOU** no fluxo de agendamento;
- encontrou e corrigiu um **XSS armazenado**;
- está entregando o sistema para um **cliente real**, com banco zerado para o cliente modelar os próprios dados.

O portfólio inteiro deve girar em torno disso: **um dev que lê o próprio código com desconfiança e conserta o que encontra.** Bugs de segurança encontrados no próprio trabalho são o ativo mais raro aqui — devem ser o conteúdo mais visível do site, não uma nota de rodapé.

## 4. Direção visual — obrigatória

O sistema de design está definido nos anexos e é **fonte da verdade**: `DESIGN.md` (tokens, componentes, do's & don'ts) e `theme.css` (bloco `@theme` para Tailwind v4). Copie `theme.css` para `app/globals.css` sem alterar valores.

Resumo operacional:

| Papel | Valor |
|---|---|
| Canvas | `#101010` em toda seção, sempre |
| Texto primário | `#eeeeee` |
| Texto secundário | `#8a8380` / terciário `#b8b3b0` |
| Card claro (a figura sobre o fundo) | `#eeeeee` |
| Superfície elevada escura | `#1d1a18` |
| Hairline | `#3d3a39` |
| Acento — status vivo / tendência negativa | `#ee6018` |
| Acento — métrica positiva | `#a0ca92` |
| Tipografia | Geist 400 para tudo; Geist Mono 12px CAIXA ALTA para eyebrows, labels e status |

Regras que não se negociam:
- Peso 400 em tudo. Autoridade vem de tamanho e tracking negativo, nunca de bold.
- Zero sombra, zero glow, zero blur. Profundidade = contraste `#eeeeee` sobre `#101010` + respiro de 96px entre seções.
- Laranja e verde são **voz de dado**: status, sparkline, ponto de estado. Nunca preenchimento de botão, nunca texto grande, nunca decoração.
- Raio: 3px em botões e nav, 10px em cards, 20px nos painéis maiores. Nada mais arredondado que isso.
- Nenhuma serifa. Nenhuma fonte display. Só Geist e Geist Mono.
- Motion: 0.15–0.2s, `cubic-bezier(0.4, 0, 0.2, 1)`. Sem parallax, sem spring, sem scroll-jacking. A superfície é parada e precisa.

## 5. O elemento-assinatura

Uma coisa memorável, e só uma. **Proposta:** o site se apresenta como um *painel de instrumentos do próprio desenvolvedor*.

- O hero não traz uma foto nem um slogan: traz um **frame de dashboard** (chrome macOS, título em Geist Mono) com tiles de métricas reais e verificáveis do trabalho dele — commits, vulnerabilidades corrigidas, tempo de projeto, linhas de SQL escritas à mão, tabelas modeladas. Números que ele consegue provar; nada inflado.
- Cada projeto vira um **tile de métrica** que expande para o case completo.
- O case do Barbosa tem um bloco de **post-mortem**: o bug, o trecho de código vulnerável, o raciocínio, o patch. Diff real, monospace, com o status em `#ee6018` virando `#a0ca92` quando resolvido.

Se você tiver uma ideia de assinatura melhor e igualmente específica a este cliente, proponha no plano com justificativa — mas gaste a ousadia em **um** lugar só e mantenha todo o resto quieto.

## 6. Stack e setup

- Next.js (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (tokens via `@theme`, sem `tailwind.config.js` inflado)
- shadcn/ui como base de primitivas
- React Bits para os componentes animados — variante `TS-TW`
- Deploy na Vercel; sem banco, sem backend, sem CMS. Conteúdo em arquivos TS tipados dentro de `content/`.

Registries e skills a instalar no início:

```bash
npx shadcn@latest add @reactbits-starter/skill
npx shadcn@latest add @reactbits-pro/skill-luxury-serif
npx shadcn@latest add @react-bits/<Componente>-TS-TW
```

⚠️ **Atenção com `skill-luxury-serif`:** é um template de estética serifada/luxo, que contradiz diretamente o `DESIGN.md` ("nenhuma serifa, nenhuma display font"). Use-o apenas como referência de *estrutura de página e ritmo de seções* — descarte 100% das escolhas de tipografia, cor e ornamento dele. Em qualquer conflito, `DESIGN.md` vence. Se o skill começar a puxar o layout para o lado editorial/luxo, abandone-o.

Componentes React Bits que combinam com o sistema (use **no máximo três** no site inteiro): `AnimatedContent` para reveals discretos, `SplitText`/`BlurText` só no headline do hero, `CountUp` nos tiles de métrica, `LetterGlitch` apenas se couber no eyebrow do post-mortem. Backgrounds tipo Aurora, Hyperspeed, Iridescence, Particles e cursores customizados estão **proibidos** — quebram o sistema.

## 7. Referências

- `https://styles.refero.design/` — biblioteca de referências de estilo; use para calibrar ritmo e densidade, pode copiar.
- `https://reactbits.dev/get-started/installation` e `https://reactbits.dev/pro/templates`

## 8. Estrutura da página

Single page com âncoras + uma rota de case study por projeto (`/work/[slug]`). Nav sticky, sem sidebar, sem mega-menu.

1. **Nav** — wordmark `VIZONI` em Geist Mono 12px caixa alta. Links: Trabalho, Post-mortem, Sobre, Contato. Um botão claro (`#fafafa`) para o GitHub. Um ghost link para o LinkedIn.
2. **Hero** — split: à esquerda headline 72px / tracking -2.88px + subtítulo em `#8a8380` + linha de botões; à direita o dashboard frame com os tiles de métrica.
3. **Faixa de status** — no lugar da "trust bar" de logos: uma linha única em Geist Mono com o estado atual (`DISPONÍVEL PARA VAGAS JÚNIOR` · `MARINGÁ, PR` · `CLIENTE ATIVO: 1`), com o status pulse `#ee6018`.
4. **Trabalho** — grid de 4 cards escuros (borda hairline, sem fill), 24px de gap. Cada card: eyebrow mono com o papel do projeto, título, uma frase do problema resolvido, stack em mono, ghost link "Ler o case →".
5. **Post-mortem** *(a seção mais importante)* — card claro `#eeeeee` sobre o canvas. Os dois achados de segurança do Barbosa, cada um com: sintoma → hipótese → código vulnerável → correção → o que mudou no jeito dele escrever código depois disso. Código em Geist Mono, dentro do card claro.
6. **Sobre** — três parágrafos curtos, honestos: de onde vem (back office administrativo na Vivo), como aprendeu (autodidata + ADS na Unicesumar), o que procura (primeira vaga formal). Sem storytelling inflado.
7. **CTA** — card claro ~480px, eyebrow mono com ponto laranja, headline 36px, botão escuro.
8. **Footer** — colunas de links, headings em Geist Mono, 96px+ de respiro.

## 9. Conteúdo real (nada de lorem ipsum)

**Projeto 1 — Barbosa** · Plataforma de gestão para barbearia
Next.js 14 (App Router), React 18, better-sqlite3. Sem ORM, sem lib de auth, sem realtime.
Repo: `github.com/gabrielvizoni/Barbosa`
Ângulo do case: escrever a camada de dados na mão obrigou a entender concorrência e escaping de saída — e foi assim que os dois bugs apareceram.
Status honesto: **em preparação para entrega a um cliente real**, banco entregue zerado. Não escreva "em produção", não invente número de usuários, não invente uptime.

**Contato** — ⟦[Email]gabrielvizoniaraujo@gmail.com, [LinkedIn]www.linkedin.com/in/gabrielvizoniaraujo, [GitHub](https://github.com/gabrielvizoni)⟧

## 10. Regras de copy

- Voz ativa, frase curta, caixa baixa de sentença. Verbo concreto no lugar de adjetivo.
- Descreva o que o software faz e o que quebrou, não o quanto ele é apaixonado por tecnologia.
- **Precisão acima de venda.** O cliente se posiciona publicamente como "Aspiring Full Stack Developer" e representa o próprio nível com honestidade. Nada de "especialista", "sênior", "arquiteto". Se algo não está pronto, o texto diz que não está pronto — e isso é uma força, não uma desculpa.
- Site em **português**. Sem chave de idioma nesta versão. Termos técnicos ficam em inglês (race condition, XSS, App Router) — não traduza.
- Nomes de erro e estados vazios com direção, não com desculpa.

## 11. Piso de qualidade

- Responsivo até 360px. O dashboard frame vira stack vertical no mobile; 72px do hero cai para 40–44px com o mesmo tracking proporcional.
- Foco de teclado visível em todo elemento interativo (não use `outline: none` sem substituto).
- Contraste AA: cuidado com `#8a8380` sobre `#101010` em texto pequeno — suba para `#b8b3b0` abaixo de 14px.
- `prefers-reduced-motion: reduce` desliga toda animação do React Bits, inclusive o CountUp (mostre o número final direto).
- Lighthouse: performance e a11y ≥ 95. Sem CLS no hero.
- Fonte Geist via `next/font`, com fallback declarado.
- Metadata + OG image própria, no mesmo sistema visual.
- Cuidado com especificidade de CSS entre seletores de seção e de elemento — é onde paddings se cancelam.

## 12. Processo esperado

1. Leia `DESIGN.md` e `theme.css` inteiros antes de qualquer coisa.
2. Escreva um **plano compacto**: paleta (já dada), escala tipográfica, conceito de layout com wireframe em ASCII para hero e seção de post-mortem, e a assinatura escolhida.
3. **Critique o próprio plano**: rode mentalmente o mesmo briefing para um portfólio de dev qualquer. Onde você chegou no mesmo lugar, é default e não escolha — revise e me diga o que mudou e por quê.
4. Só então implemente, seguindo o plano revisado à risca.
5. Ao terminar, tire screenshot (se o ambiente permitir), critique, e **remova um acessório**: corte o elemento decorativo que menos serve à tese.
6. Entregue: repo rodando com `npm run dev`, README curto com decisões de design, e uma lista do que ficou como `⟦PREENCHER⟧` esperando conteúdo.

## 13. Checklist final

- [ ] Nenhuma serifa no build final
- [ ] Nenhum peso 600+
- [ ] Nenhuma sombra, glow ou blur
- [ ] Laranja e verde só em status e dado
- [ ] Nenhum número inventado
- [ ] Máximo de 20 componentes React Bits no site inteiro
- [ ] Post-mortem é a seção com mais peso visual depois do hero
