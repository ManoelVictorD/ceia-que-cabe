# Arquitetura — Ceia Que Cabe

Jogo web estático e 100% local (React 19 + Vite + TypeScript +
Tailwind 4), publicado no GitHub Pages. Sem back-end, sem conta, sem
chamada de rede em tempo de execução.

## Peças

- `src/lib/engine.ts` — motor puro, sem DOM: catálogo (22 itens, 5
  categorias) com variação do IPCA nov/2026 por item, `precoAtual`
  (IPCA + eventos de mercado), `totalCeia`, `satisfacaoMedia`,
  `avaliar` (pontos/veredito), `explicarTrocas` (economia vs lista
  original com explicação por troca), `sugerirTroca`,
  `gerarEventos` determinístico por seed (mulberry32) e
  `validarSetup`.
- `src/lib/storage.ts` — recordes em `localStorage` com sanitização
  defensiva e teto de 5; dado corrompido volta vazio.
- `src/App.tsx` — interface em 4 abas (Jogar, Preços do IPCA,
  Recordes, Regras e fontes), estado local com `useState`/`useMemo`.
- `src/index.css` — identidade "mesa posta de dezembro" (pinheiro,
  creme, dourado, cranberry), Fraunces + Space Grotesk via Fontsource
  auto-hospedado, foco visível e `prefers-reduced-motion`.
- `scripts/console-check.mjs` — verificação A39: Chromium headless
  joga de verdade (troca item, rodada de mercado, fecha a ceia, 4
  abas) e reprova com qualquer mensagem de console.

## Decisões

- **Sem service worker (A29):** página carregada funciona sem rede;
  PWA offline completo não é requisito e service worker ampliaria a
  superfície sem ganho para o jogo.
- **CSP via `<meta>` + frame-buster:** o Pages não permite headers;
  a diretiva de framing fica fora da meta (só vale por header e sujaria
  o console) e a proteção é o frame-buster em `src/main.tsx`.
- **Preço em reais é referência, variação é oficial:** o dado do IBGE
  entra como variação; o valor por convidado é do jogo e declarado.
