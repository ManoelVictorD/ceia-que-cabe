# Modelo de ameaças — Ceia Que Cabe

Jogo web 100% local (React + Vite, GitHub Pages): sem back-end, sem
conta, sem dado de usuário em servidor. Baseline aplicada: seção 1 +
seção 3 (site estático / jogo single-player local) de
`seguranca-baseline-projetos.md` (v2.24).

## Superfícies e fronteiras

- **Entrada do usuário:** convidados e orçamento digitados na tela,
  limitados por `validarSetup` (faixas fechadas, NaN/texto rejeitados)
  e escolhas restritas ao catálogo fechado do motor — nenhum texto
  livre é renderizado como HTML.
- **Persistência:** recordes em `localStorage` no aparelho, saneados
  por `sanitizarRecordes` (número fora da faixa, JSON corrompido ou
  tipo errado nunca quebra nem infla recorde além do teto). Sem
  segredo, sem token, sem dado pessoal. Botão de apagar na aba
  "Recordes".
- **Rede:** nenhuma chamada de rede em tempo de execução. Fontes
  auto-hospedadas (Fontsource), sem CDN, sem rastreador. CSP via
  `<meta>` restritiva (`default-src 'self'`), sem diretiva válida só
  por header na meta (console silencioso, A39) e frame-buster em JS
  como compensação de framing no Pages.
- **Conteúdo:** risco principal é **desinformação de preço** — tratar
  referência do jogo como cotação ou inventar variação. Mitigação:
  variações oficiais do IPCA nov/2026 citadas com fonte e data na
  tela e no README, item oficial marcado como oficial, preço em reais
  declarado como referência do jogo, testes que travam os números
  (+43,36% tomate, +3,54% carnes, +18,40% cebola).
- **Cadeia de suprimentos:** dependências fixadas em lockfile,
  `npm audit` bloqueante, Socket Firewall, Dependabot (alerts +
  security updates + version updates com cooldown de 7 dias), actions
  fixadas por SHA com `actions.lock` verificado em CI, Gitleaks com
  trava A51, TruffleHog `--results=verified,unknown`, Trivy, Semgrep +
  CodeQL `security-extended` com SARIF, ZAP DAST contra o site
  publicado, OSSF Scorecard, dependency review em PRs, SBOM CycloneDX
  como artefato.
- **CI:** permissões mínimas por job, `persist-credentials: false`,
  timeout em todo job, zizmor auditando os workflows.

## Canary A49

- **Canary token (A49) plantado em 16/12/2026:** https://h1zo5ue9vf0bq31luw5399rsw.canarytokens.com/ — tripwire de detecção (web bug, memo conforme o repositório); se alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca acessada por nós; a trava `canary-trava` confere a presença aqui e no README sem acessar a URL.

## Cobertura por catálogo (A57–A64)

- **A57 — Catálogo de ameaças:** superfícies acima mapeadas contra o
  catálogo (injeção, XSS, supply-chain, segredo vazado, clickjacking,
  desinformação de conteúdo, clone para golpe). Sem back-end, injeção
  SQL/auth/RLS são N/A por superfície inexistente.
- **A58 — ASVS por risco:** nível compatível com jogo local sem dado
  sensível: validação de entrada, CSP, sem segredo, dependências
  auditadas. Autenticação/sessão: N/A (sem conta).
- **A59 — LLM/agente:** o jogo não usa IA em runtime nem recebe
  instrução de terceiros; prompt injection é N/A por superfície
  inexistente.
- **A60 — KEV/ameaça nova:** Dependabot + audit + Socket cobrem
  CVE/KEV das dependências; varredura diária do programa atualiza a
  baseline.
- **A61 — SLSA/proveniência:** build reproduzível a partir do lockfile
  no CI do GitHub, SBOM CycloneDX publicado como artefato; sem
  artefato de release binário.
- **A62 — Superfícies:** web estática apenas; sem API, sem webhook,
  sem upload, sem container, sem firmware — itens correspondentes são
  N/A por superfície inexistente, não por improbabilidade.
- **A63 — Humano:** risco de a pessoa tomar preço de referência como
  cotação mitigado por declarações na tela, no README e em testes.
- **A64 — Resposta exercitada:** plano em
  `docs/INCIDENT-RESPONSE.md` (site fora do ar, conteúdo adulterado,
  vulnerabilidade, dependência vulnerável, clone para golpe) e uptime
  horário com issue de alerta.

## O que este projeto NÃO faz

- Não vende nada, não coleta dado, não guarda nada em servidor, não
  pede senha/CPF/pagamento, não promete preço de mercado.

## Canário A49

Canary token (web bug) A49 plantado em 16/12/2026 — tripwire de detecção: https://canarytokens.com/traffic/w83xcr71kphmahxbjgigzcy92/post.jsp (URL nunca acessada pela manutenção; o workflow `canary-trava.yml` confere a presença nos dois arquivos e falha se ela sumir em silêncio).
