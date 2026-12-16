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
| 7 | Acessibilidade | ✅ | Cartas-botão por teclado, foco visível, `progressbar` rotulado, `aria-live`, `prefers-reduced-motion`, contraste alto |
| 8 | Visual | ✅ | Identidade própria conferida no build; grades responsivas |
| 9 | Performance | ✅ | Bundle único pequeno, fontes auto-hospedadas, sem rede em runtime |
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
| 21 | Mutação | N/A | Motor pequeno com asserts de valor exato; mutação formal desproporcional — registrado, não escondido |
| 22 | Property-based | ✅ | Eventos determinísticos por seed verificados (mesmo seed, mesmos eventos; sem repetir item) |
| 23 | Snapshot | N/A | Sem snapshot frágil de DOM; asserts semânticos por papel/texto |
| 24 | Compatibilidade | ✅ | Navegadores modernos (ES2022); sem API exótica |
| 25 | Dispositivo/responsivo | ✅ | Grades que colapsam, viewport meta, alvos de toque grandes |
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
| 36 | Usabilidade | ✅ | Linguagem simples, fonte do preço onde o olho bate, dica de troca |
| 37 | LGPD | ✅ | Nenhum dado sai do aparelho; sem conta, sem rastreador, apagar em 1 clique |
| 38 | Firmware/HIL | N/A | Sem hardware |
| 39 | Supply-chain | ✅ | Actions por SHA + `actions.lock`, zizmor, Scorecard, SBOM CycloneDX |
| 40 | Conteúdo/honestidade | ✅ | Testes travam os números do IPCA e a declaração de preço de referência |

Suíte automatizada completa (`npm test`), lint, typecheck e build no
CI; console 0 mensagens verificado local e no CI.
