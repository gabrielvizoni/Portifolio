# Gabriel Vizoni — portfólio

Single page + uma rota de case (`/work/barbosa`). Next.js 16 (App Router),
React 19, TypeScript, Tailwind v4. Sem banco, sem CMS: o conteúdo mora em
arquivos `.ts` tipados em [`content/`](content/).

## Como rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck  # tsc --noEmit
npm run lint       # eslint (Next 16 removeu `next lint`)
```

## Domínio / deploy

O domínio final ainda não está definido. Em produção, defina a env
**`NEXT_PUBLIC_SITE_URL`** (ex.: `https://seudominio.com`) — `metadataBase` e a OG
image usam esse valor. Sem ela, cai em `http://localhost:3000` e nada fica
fixado. Nada de `gabrielvizoni.vercel.app` hardcoded.

## Base do sistema visual

Tokens em [`theme.css`](theme.css) (bloco `@theme` do Tailwind v4), espelhados em
[`app/globals.css`](app/globals.css) — ao mexer em um, replique no outro.

- Canvas `#101010`, texto `#eeeeee`, secundário `#8a8380` (≥14px) / `#b8b3b0`
  (<14px). Superfície escura `#1d1a18`, hairline `#3d3a39`, card claro `#eeeeee`.
- **Tipografia: Space Grotesk** (sans/headlines) + Geist Mono (labels), via
  `next/font` com fallback declarado. Vars `--font-sans-var` / `--font-mono-var`.
  Escala fluida: `.text-display` = `clamp(2.5rem, 1.2rem + 6vw, 4.5rem)`,
  tracking `-0.04em`.
- Acento: laranja `#ee6018` (ponto pulsante da faixa de status, cristas do
  Topography, borda do CTA).
- Raio 3px / 10px / 20px. Respiro de 96px entre seções.
- `prefers-reduced-motion: reduce` desliga o reveal-on-scroll próprio, o CountUp
  (mostra o número final) e **congela o Topography** (`speed=0`, sem grão/mouse).
  Os outros efeitos React Bits ainda animam — ver ressalva.

## Estrutura

`Nav (CardNav)` → `Hero` (shader MoltenMetal de fundo + headline mascarada +
painel de números do Barbosa) → `StackLoop` (marquee da stack) → faixa de status
→ `Trabalho` (só o Barbosa, em destaque) → `ExpandBand` (scroll-expand revelando
o Topography) → `Post-mortem` (card claro, 3 relatos honestos) → `Engenharia`
(4 decisões técnicas em linguagem humana) → `Sobre` → `CTA` → `Footer`.

## Post-mortem e Engenharia

- **Post-mortem** — texto do próprio Gabriel, sem verniz: agenda/colisão de
  horários (resolvido), dashboard financeiro (funcional, quer aprimorar),
  entender o cliente (foi desafio, entregou alinhado). Em `content/projects.ts`
  → `barbosa.notes`.
- **Engenharia** — 4 decisões do Barbosa resumidas pra recrutador, o porquê antes
  do como: prevenção de colisão na agenda, rate limiter sem Redis, upload
  validado por conteúdo, auth própria. Baseado no README do
  [Barbosa](https://github.com/gabrielvizoni/Barbosa). Em `barbosa.engineering`.

## Componentes React Bits (decoração pedida pelo cliente)

O briefing original (`prompt.md`) pedia superfície parada — peso 400, sem
sombra/parallax/scroll-jacking. **A pedido do Gabriel** ("o mais decorado
possível"), essa direção foi abandonada. Componentes de
[reactbits.dev](https://reactbits.dev) (variante JS + CSS), vendorizados em
[`components/reactbits/`](components/reactbits/), envolvidos por wrappers
`"use client"` em `components/site/`:

| Componente | Onde | Notas |
| --- | --- | --- |
| **MoltenMetal** | fundo do hero | shader WebGL (`ogl`), `colorMode="ember"`, cores `#101010`/`#3d3a39`/`#ee6018` |
| **Topography** | dentro do `ScrollExpand`, na entrada do post-mortem | shader WebGL (`ogl`), mapa de curvas de nível — hairline `#3d3a39` com cristas laranja sobre `#101010`; congela com reduced-motion |
| **MaskedHeading** | headline do hero | texto mascara `public/heading-fill.svg` (curvas de nível claras); `gsap` |
| **LogoLoop** | faixa da stack | marquee, ícones `react-icons/si` em `currentColor` |
| **ScrollExpand** | banda antes do post-mortem | frame cresce até full-bleed no scroll; editado p/ aceitar `mediaSlot` (o Topography) em vez de `<img>` |
| **CardNav** | nav | gsap; `position: fixed`, cores dark via props; CTA editado p/ virar link |

Ajustes nos vendorizados: cores/labels via props; `ScrollExpand.jsx` ganhou
`mediaSlot`; `CardNav` `position: absolute → fixed` e CTA `<button> → <a>`. Os
`.jsx` ficam fora do TS (`allowJs: false` + `reactbits.d.ts`) e são ignorados
por ESLint/Prettier. **Não rode `shadcn add --overwrite`** sem reaplicar isso.
Deps: `gsap`, `ogl`, `react-icons` (nenhuma nova além do que os componentes
pedem — `ogl` é compartilhado por MoltenMetal e Topography).

### Ressalvas

- **Motion / a11y.** MoltenMetal, MaskedHeading, LogoLoop e ScrollExpand não
  respeitam `prefers-reduced-motion` (só o Topography e os efeitos próprios
  respeitam). Um usuário com movimento reduzido ainda vê o shader do hero e o
  marquee.
- **Lighthouse.** Dois shaders WebGL + `gsap` + `requestAnimationFrame`
  contínuos: o alvo de perf ≥ 95 do briefing provavelmente não se sustenta. Cada
  shader tem `IntersectionObserver` + `visibilitychange` (pausa fora da tela), o
  que ajuda. Não medi.
- **`npm audit`** acusa 3 high herdadas do `next@16.2.6` do scaffold. O fix sai
  do range declarado; não apliquei.

## `⟦PREENCHER⟧` / a revisar

| Onde | O quê |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | env com o domínio final, no deploy |
| `content/projects.ts` → `barbosa.engineering` | 4 relatos técnicos reconstruídos do README do Barbosa — conferir se batem com o código atual |
| `content/metrics.ts` | 114 testes / 10+ módulos / 1 cliente — do README do repo; conferir se seguem atuais |
| `public/heading-fill.svg` | textura de curvas de nível clara — trocar por imagem real se quiser (precisa de contraste alto p/ o texto ler) |
| `public/wordmark.svg` | wordmark "Gabriel Vizoni" em SVG — trocar se houver uma marca de verdade |
| `app/favicon.ico` | ainda o placeholder do scaffold; `app/icon.tsx` já gera o "V" |

`content/profile.ts` (Sobre), o headline, o subtítulo, os 3 relatos do
post-mortem, status e links são texto final do Gabriel.
