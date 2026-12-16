# Matriz de testes — Ceia Que Cabe (baseline A65)

Cobertura por camada: evidência executável ou N/A justificado por
**superfície inexistente** (nunca por improbabilidade). Jogo web
estático, 100% local, sem back-end, sem conta, sem dado em servidor.

| # | Camada | Estado | Evidência / justificativa |
|---|--------|--------|---------------------------|
| 1 | Unidade | ✅ | `tests/engine.test.ts` + `tests/storage.test.ts` (lógica, IPCA, eventos, trocas, recordes) |
| 2 | Componente | ✅ | `tests/App.test.tsx` com Testing Library (troca, mercado, fechamento, abas) |
| 3 | Integração | ✅ | App + motor + storage juntos nos testes de interface |
| 4 | Contrato/API | N/A | Sem API própria nem consumo de API em runtime |
| 5 | Sistema | ✅ | Build Vite + preview servido e navegado pelo console-check |
| 6 | E2E/UI | ✅ | `scripts/console-check.mjs`: trocar item, rodada de mercado, fechar ceia, 4 abas |
| 7 | Acessibilidade | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Recursos presentes (teclado, foco visível, `progressbar` rotulado, `aria-live`, `prefers-reduced-motion`), mas sem auditoria axe/WCAG executável — ✅ anterior era decorativo (auditoria 16/12) |
| 8 | Visual | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Sem screenshot diff automatizado — ✅ anterior era decorativo (auditoria 16/12) |
| 9 | Performance | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Bundle pequeno e sem rede em runtime, mas sem medição/orçamento (LCP/INP/CLS) registrado — ✅ anterior era decorativo (auditoria 16/12) |
| 10 | Carga | N/A | Sem servidor; hospedagem estática do GitHub Pages |
| 11 | Estresse | N/A | Sem servidor nem fila; cálculo local O(categorias) |
| 12 | Soak | N/A | Sessão curta no navegador, sem processo de longa duração |
| 13 | Spike | N/A | Sem back-end para receber pico |
| 14 | SAST | ✅ | Semgrep `--severity ERROR --error` + CodeQL `security-extended` com SARIF no CI |
| 15 | DAST | ✅ | ZAP baseline contra o site publicado, gate em HIGH |
| 16 | IAST | N/A | Sem servidor instrumentável; SAST+DAST cobrem a superfície |
| 17 | SCA | ✅ | `npm audit --audit-level=high`, Trivy fs, Socket Firewall, Dependabot |
| 18 | Secret scan | ✅ | Gitleaks histórico completo com trava A51 + TruffleHog verified,unknown |
| 19 | Fuzz | ✅ | Entradas extremas/NaN/JSON quebrado nos testes de motor e storage |
| 20 | Pentest | ✅ | `docs/TESTE-ADVERSARIO.md` (vetores tentados e desprovados) |
| 21 | Mutação | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Superfície existe (motor de regras); N/A por custo/conveniência é proibido — rebaixado na auditoria 16/12 |
| 22 | Property-based | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Determinismo de seed testado não é property-based (sem invariantes geradas) — ✅ anterior era decorativo (auditoria 16/12) |
| 23 | Snapshot | N/A | Sem snapshot frágil de DOM; asserts semânticos por papel/texto |
| 24 | Compatibilidade | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Sem matriz de navegadores executada — ✅ anterior era decorativo (auditoria 16/12) |
| 25 | Dispositivo/responsivo | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Grades responsivas e viewport presentes, sem teste em tamanhos/aparelhos reais — rebaixado na auditoria 16/12 |
| 26 | Offline/PWA | N/A | Sem service worker por decisão registrada (A29); página carregada funciona sem rede |
| 27 | Migração/dados | ✅ | `sanitizarRecordes`: dado corrompido/adulterado volta vazio/limitado |
| 28 | Backup/restore | N/A | Sem dado em servidor; recordes locais apagáveis e recriáveis |
| 29 | Caos | N/A | Sem dependência externa em runtime para derrubar |
| 30 | Observabilidade | ✅ | Uptime horário com issue de alerta; console silencioso verificado (A39) |
| 31 | Aceitação | ✅ | Fluxos do enunciado: orçamento/convidados, eventos, trocas, economia explicada |
| 32 | Regressão | ✅ | Suíte completa roda em todo push/PR no CI |
| 33 | Smoke | ✅ | Console-check confirma montagem real (não só HTTP 200) |
| 34 | Exploratório | ✅ | Teste adversário documentado |
| 35 | i18n | N/A | Produto em pt-BR por definição; números formatados pt-BR |
| 36 | Usabilidade | ⚠️ GAP nomeado (dono: Pôti, prazo: 2026-12-21) | Linguagem simples por desenho, sem teste com usuário real registrado — rebaixado na auditoria 16/12 |
| 37 | LGPD | ✅ | Nenhum dado sai do aparelho; sem conta, sem rastreador, apagar em 1 clique |
| 38 | Firmware/HIL | N/A | Sem hardware |
| 39 | Supply-chain | ✅ | Actions por SHA + `actions.lock`, zizmor, Scorecard, SBOM CycloneDX |
| 40 | Conteúdo/honestidade | ✅ | Testes travam os números do IPCA e a declaração de preço de referência |

Suíte automatizada completa (`npm test`), lint, typecheck e build no
CI; console 0 mensagens verificado local e no CI.

## Elevação onda 11 — piso v2.28, só não-visuais (16/12/2026, pausa de design 10:26)

Ferramenta real, nunca menção (A81/F70); threshold/budget = ratchet medido
(nunca abaixo do já alcançado); meta de subida: coverage linhas/funções ≥ 90,
branches ≥ 85; mutação ampliar a lista de mutantes dirigidos; budget apertar
a margem a cada passada. Axe/visual-regression/monolito de interface
**aguardam a pausa de design** (nenhuma mudança visual nesta onda).

- **Coverage com threshold bloqueante (A82)**: linhas 100.00 / funções 100.00 / branches 96.29 / statements 100.00 → threshold 100/100/96/100. Comando no CI de
  push: `npm run test:coverage` (Vitest v8) ou `coverage run -m pytest` +
  `coverage report` (Python, `fail_under` no `pyproject.toml`).
- **Mutação dirigida com break 100% (A83)**: 3 mutantes nomeados nos módulos
  críticos mortos pela suíte alvo; workflow agendado semanal + manual
  `.github/workflows/mutacao.yml` (actions por SHA + `actions.lock`),
  comando `npm run test:mutation` / `python3 scripts/mutation_check.py`.
  Score dirigido medido na elevação: 3/3 mortos (100%, break 100; 1 mutante vivo inicial virou teste exato de arredondar).
- **Performance budget (A86)**: 290601 bytes / load 3267ms medidos → budget 335215 bytes / 6534ms. Ferramenta
  `scripts/performance-budget.mjs` (Chrome headless sobre a UI servida
  localmente) + `scripts/performance-budget.json`; job
  `performance-budget` no CI reprova estouro de bytes ou de load.
- **Frescor de dados (A87)**: IPCA embarcado com fonte datada (IBGE, divulgação de 11/12/2026), teto de 180 dias travado no guarda.
- **innerHTML seguro + monolito em src (A88/A89)**: guarda executável na
  suíte (`elevacao-guard`) reprova `innerHTML`/`outerHTML`/`document.write`/
  `dangerouslySetInnerHTML` e arquivo de código em `src` acima de 800 linhas.
  Nenhuma ocorrência dinâmica existia; a guarda trava a regressão.
- **Snapshot local (A90)**: elevação feita a partir do tarball/API do HEAD
  remoto da hora (parent do push = HEAD confirmado); snapshot velho nunca
  editado.

