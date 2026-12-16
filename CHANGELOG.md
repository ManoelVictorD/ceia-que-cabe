# Changelog

Todas as mudanças relevantes deste projeto são registradas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [1.0.0] — 2026-12-16

### Adicionado

- Jogo de montar a ceia: convidados, orçamento (apertado/justo/folga),
  um item por categoria (prato principal, acompanhamento, salada,
  sobremesa, bebida) e satisfação da família.
- Preços relativos com IPCA real de novembro/2026 (IBGE, 11/12/2026):
  alimentação +1,70%, tomate +43,36%, carnes +3,54%, cebola +18,40%,
  com fonte citada na tela e item oficial identificado.
- 3 rodadas de mercado com eventos de preço (alta e promoção) no meio
  da compra, determinísticos por seed.
- Fechamento com economia contra a lista original e explicação de
  cada troca; dica de melhor troca; recordes locais.
- Acessibilidade: cartas-botão por teclado, foco visível, medidores
  rotulados, `aria-live`, `prefers-reduced-motion`.
- Identidade própria "mesa posta de dezembro", fontes
  auto-hospedadas, CSP via meta, frame-buster e console silencioso
  verificado; testes de motor, armazenamento e interface e CI
  completo da baseline (audit, Gitleaks com trava, TruffleHog, Trivy,
  Semgrep, CodeQL, Socket, ZAP, Scorecard, actions.lock, zizmor,
  console A39, SBOM, trava do canário).

### Ressalva registrada

- Canary A49: uma tentativa de geração em 16/12/2026 pela rota web
  (canarytokens.org) não retornou token no ambiente de execução;
  nenhuma URL reutilizada, inventada ou acessada. Registro conferido
  pela trava `canary-trava` no README e no THREAT-MODEL; plantio da
  URL https em commit próprio quando a geração for possível.
