# Gabriel Vizoni — Portfólio

Portfólio pessoal desenvolvido com Next.js, React, TypeScript e Tailwind CSS.

O projeto apresenta meus trabalhos, tecnologias que utilizo, algumas decisões de desenvolvimento e um case detalhado do Barbosa, projeto de sistema para gerenciamento de uma barbearia.

## Tecnologias

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- GSAP
- OGL
- React Icons

## Estrutura

O portfólio é uma single page com uma página dedicada ao case do Barbosa:

- Hero e apresentação
- Stack de tecnologias
- Projeto em destaque
- Case do Barbosa
- Saiba mais sobre o projeto
- Decisões de engenharia
- Sobre mim
- Contato

## Barbosa

O Barbosa é um sistema desenvolvido para gerenciamento e agendamento de serviços de uma barbearia.

O projeto foi pensado para resolver problemas reais do estabelecimento, incluindo agendamento, gerenciamento de profissionais, serviços, clientes, agenda e informações financeiras.

No case apresentado neste portfólio, mostro não apenas o resultado final, mas também alguns dos problemas encontrados durante o desenvolvimento e as decisões tomadas para resolvê-los.

Entre os principais pontos estão:

- Prevenção de conflitos na agenda
- Controle de autenticação
- Rate limiting sem Redis
- Validação de uploads
- Dashboard financeiro

O projeto está disponível no GitHub:

[Barbosa — GitHub](https://github.com/gabrielvizoni/Barbosa)

## Design e animações

A interface utiliza uma estética mais experimental, combinando tipografia, efeitos de movimento e elementos visuais inspirados em mapas topográficos.

Alguns componentes utilizados no projeto:

- MoltenMetal
- Topography
- MaskedHeading
- LogoLoop
- ScrollExpand
- CardNav

Parte desses componentes foi adaptada para se encaixar no visual e nas necessidades do portfólio.

Os componentes visuais utilizam GSAP e OGL para animações e efeitos em WebGL.

## Acessibilidade e performance

O projeto possui suporte a `prefers-reduced-motion` em parte das animações e efeitos próprios.

Os shaders WebGL são pausados quando estão fora da área visível ou quando a página deixa de estar ativa, reduzindo o processamento desnecessário.

Como o portfólio utiliza WebGL, GSAP e animações contínuas, existe um equilíbrio entre a experiência visual e o desempenho. Ainda existem pontos que podem ser aprimorados nesse aspecto.

## Como executar

Clone o projeto e instale as dependências:

```bash
npm install
