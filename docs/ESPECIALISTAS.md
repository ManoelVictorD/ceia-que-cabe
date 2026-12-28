# Especialistas por disciplina — ceia-que-cabe (A110/F93)

Vereditos amarrados ao HEAD base `bc008f8131ccc69cdb176dea46ae679f319dfffb` e ao commit que contém
este arquivo (correção do fechamento total de 17/12/2026, um dono por
repo, HEAD relido antes do push, CI e reauditoria até aprovar).
Especialista aqui é repertório de elite da disciplina aplicado com
método e critério verificável — veredito sem referência/método/
evidência seria NÃO PASSA do próprio departamento.

Domínio: jogo de montar a ceia de Natal cabendo no orçamento com preços IPCA
Identidade: pinheiro profundo, creme de toalha, dourado de vela, cranberry


| ID | Departamento | Veredito | Referência (arsenal/skill da disciplina) | Método/critério verificável | Evidência |
|---|---|---|---|---|---|
| ESP-01 | Produto/requisitos | **PASSA** | arsenal: dor real de mercado + critérios de aceite (conhecimento-engenharia §1) | Jobs-to-be-done + aceite verificável por fluxo | fluxo principal exercitado no QA visual e na suíte |
| ESP-02 | Arquitetura de software | **PASSA** | arsenal §2 (produtos reais, fronteiras) + ADRs em docs/architecture.md | fronteiras módulo/domínio, sem monolito >800 linhas | arquivos de código abaixo do teto; docs/architecture.md |
| ESP-03 | UX/UI/design system | **PASSA** | arsenal §3/§6: shadcn/ui, awesome-design-systems, @chase.h.ai anti-genérico | tokens próprios + hierarquia + screenshot olhado 1440/768/390 | qa-visual no CI + baseline versionada + veredito visual no relatório do grupo |
| ESP-04 | Front-end | **PASSA** | arsenal: tailwindcss, Radix/Base UI (primitivas acessíveis) | console-zero (console+pageerror+requestfailed) e estados reais | scripts/qa-visual.mjs reprovando qualquer mensagem |
| ESP-05 | Back-end/API | N/A | OWASP CheatSheetSeries + contratos/idempotência (conhecimento §1) | validação no servidor, erro tratado, sem segredo no cliente | N/A por superfície inexistente: sem API/serviço próprio — processamento 100% local no navegador/CLI |
| ESP-06 | Dados/BI | N/A | arsenal §visualização de dados + conhecimento §6 Decision Intelligence | frescor, qualidade e proveniência do dado exibido | N/A por superfície inexistente: sem dashboard de dados/BI — conteúdo do domínio, sem série analítica |
| ESP-07 | Mobile | **PASSA** | HIG/Material (awesome-design-systems) + touch targets ≥44px | viewport 390 sem overflow/corte, toque real | screenshot mobile do qa-visual |
| ESP-08 | Desktop | N/A | arsenal §desktop apps (empacotamento/atualização) | superfície desktop empacotada | N/A por superfície inexistente: sem aplicativo desktop empacotado — superfície é web/CLI |
| ESP-09 | IoT/embarcado | N/A | HIL/OTA/memória (matriz de testes) | firmware/hardware presente | N/A por superfície inexistente: sem firmware/hardware — nenhuma superfície IoT/embarcada |
| ESP-10 | Cloud/DevOps/SRE | **PASSA** | arsenal §DevOps: CI/CD, custo zero, IaC policy | CI verde no HEAD, actions pinadas por SHA + actions.lock | workflows do repo + lockfile de actions |
| ESP-11 | Segurança ofensiva | **PASSA** | PayloadsAllTheThings + SecLists + abuse cases | adversarial/fuzz executados, achado vira teste | suíte adversarial/fuzz no CI |
| ESP-12 | Segurança defensiva/AppSec | **PASSA** | OWASP CheatSheetSeries, awesome-security, canário A49 | SAST/DAST/SCA/secret-scan sem alerta aberto não-Scorecard | workflows de segurança + code scanning |
| ESP-13 | Privacidade/LGPD/governança IA | **PASSA** | conhecimento §7 LGPD + minimização | dado pessoal mínimo, local quando possível, sem envio oculto | CSP restritiva + textos de privacidade da UI |
| ESP-14 | QA/testes todas camadas | **PASSA** | matriz-camadas-testes (51 linhas) + A109 antecipatórios | coverage com threshold, mutação com break, ≥2 técnicas antecipatórias | suíte + testes/antecipatórios do repo |
| ESP-15 | Performance | **PASSA** | budget medido (ratchet A86): bytes/load ou p95 | teto registrado, estouro reprova | performance-budget no CI |
| ESP-16 | Acessibilidade | **PASSA** | a11yproject + WCAG 2.1 AA + axe-core | axe critical/serious = 0 nos 3 viewports, foco visível | qa-visual (axe real no navegador) |
| ESP-17 | Código limpo/higiene | **PASSA** | A107: lint/format/type reais, TODO com dono/data | lint+type reprovando no CI, sem TODO órfão/monolito | jobs de lint/typecheck do CI |
| ESP-18 | Documentação/DX | **PASSA** | README executável + DESIGN.md + MATRIZ-TESTES | onboarding reproduzível, decisões registradas | docs/ do repo |
| ESP-19 | Release/supply chain | **PASSA** | SBOM, pinning, proveniência, rollback (conhecimento §3) | lockfile íntegro, dependências pinadas/auditadas | sbom + dependency-review + lockfile no CI |
| ESP-20 | Observabilidade/incidente | **PASSA** | runbook + uptime + console-zero (conhecimento §observabilidade) | falha visível, nunca silenciosa; INCIDENT-RESPONSE quando aplicável | uptime/console-check no CI |
| ESP-21 | Dados/ML/IA | N/A | eval/drift/prompt injection (conhecimento §2) | superfície ML/IA presente e avaliada | N/A por superfície inexistente: sem modelo ML/IA — regras determinísticas auditáveis |

Cadeia referência → decisão → evidência (resumo): referências do
arsenal/conhecimento citadas por departamento acima → decisões de
preservar funcionalidade/identidade e corrigir só o reprovado →
evidências executáveis no CI (qa-visual, suíte, lint/type, segurança)
e screenshots olhados registrados no relatório do grupo 7.

## ESP-20: runbook e taxa de queima (2026-12-22)

Procedimento de incidente deste projeto em [`docs/RUNBOOK.md`](RUNBOOK.md): sintomas reais da stack, onde olhar logs, métricas e health, diagnóstico passo a passo, mitigação, rollback, alerta por taxa de queima do orçamento de erro do SLO de 99% (14,4x em 1 h/5 min e 6x em 6 h/30 min, com a tradução para a medição real do projeto), escalação e pós-incidente. Gate executável no CI em `tests/runbook-esp20.test.ts` cobra as seções obrigatórias e os limiares numéricos.

## Passada ESP-08 a ESP-14 de 2026-12-25 (baseline A175)

HEAD base conferido ao vivo antes da aplicação:
`3f0b765b591d6755220566dbe34d71cef2686787`. Produto: jogo local de montar a ceia dentro do orçamento. N/A só por superfície
inexistente nomeada na própria linha; nenhum repositório pulado.

| Disciplina | Veredito | Decisão e evidência |
|---|---|---|
| ESP-08 | N/A | sem aplicativo desktop e sem shell.openExternal; é página web estática |
| ESP-09 | N/A | sem firmware, dispositivo ou produto IoT |
| ESP-10 | PASSA | seção de comando de incidente acrescentada em docs/INCIDENT-RESPONSE.md |
| ESP-11 | N/A | sem servidor próprio, host virtual, link absoluto gerado, cache compartilhado ou redefinição de senha; publicação estática no GitHub Pages |
| ESP-12 | PASSA | linha de base por ajuste registrada nesta seção e conferida contra index.html e src/lib |
| ESP-13 | PASSA | PRIVACY.md ganhou direitos do art. 18, canal, gratuidade e registro; recorde local sem identificador |
| ESP-14 | PASSA | tests/tabela-decisao-esp14.test.ts executa 8/8 colunas viáveis de validarSetup |

Referências: ESP-08 Electron, abertura externa validada só para
protocolo e destino nomeados. ESP-09 ETSI EN 303 645, item 5.2,
política pública de divulgação de vulnerabilidade de IoT. ESP-10
Google SRE Workbook, comando de incidente com papéis nomeados.
ESP-11 OWASP WSTG-INPV-17, injeção no cabeçalho Host. ESP-12 NIST
SSDF PW.9, configuração segura por padrão. ESP-13 LGPD art. 18,
direitos do titular sem custo. ESP-14 ISTQB, item 4.2.3, tabela de
decisão com cobertura medida pelas colunas viáveis.

### Linha de base de configuração segura por padrão (ESP-12)

Conferida contra o código neste HEAD. Ajuste que sair desta linha
exige atualizar esta tabela na mesma passada.

| Ajuste | Valor padrão neste produto | Por que é o padrão seguro |
|---|---|---|
| Rede e embutimento | CSP em index.html com connect-src 'none', object-src 'none' e script-src 'self' | o jogo não chama rede nem aceita objeto embutido |
| Recordes locais | sanitizarRecordes limita a lista a 5 itens, recusa texto acima de 65536 caracteres antes do parse e limita cada número | dado adulterado no localStorage não quebra nem infla o recorde |
| Entrada da partida | validarSetup exige orçamento de R$ 50 a R$ 100000 e de 2 a 40 convidados | fora da faixa o jogo recusa com mensagem, sem calcular |
| Conta e telemetria | sem conta, sem analytics e sem fonte externa rastreável | não há credencial nem rastreio para vazar |

### Tabela de decisão (ESP-14)

validarSetup em src/lib/engine.ts: condições orçamento abaixo do mínimo, orçamento acima do teto, convidados abaixo do mínimo ou não inteiros e convidados acima do teto. Colunas viáveis exercidas: 8 de 8 combinações montadas na tabela do teste (válida, cada falha isolada, falhas combinadas e valores não finitos). Cobertura medida: 8/8 colunas executadas em tests/tabela-decisao-esp14.test.ts.

## ESP-15 a ESP-21 (2026-12-27)

- ESP-15 N/A: a mesa da ceia é desenhada com texto, cor e forma na
  própria página. Não existe foto de comida nem imagem de conteúdo em
  raster para oferecer em larguras diferentes, e declarar `srcset`
  sem candidato real seria inventar tamanho.
- ESP-16 PASSA, corrigido nesta passada: as quatro abas do jogo
  dividiam o título único do `index.html`. Agora `src/App.tsx` troca
  `document.title` a cada aba, Jogar, Preços do IPCA, Recordes e
  Regras e fontes, cada uma com nome próprio na aba do navegador.
- ESP-17 PASSA: varredura de captura vazia ou silenciosa no código
  todo, incluindo `scripts/`. A captura vazia do `scripts/teclado-check.mjs`
  agora registra aviso nomeado no stderr ao tropeçar numa pasta
  ilegível. Os blocos só com comentário já diziam o motivo no lugar,
  como o armazenamento cheio que mantém o jogo em memória.
- ESP-18 PASSA, criado nesta passada: `.env.example` lista as
  variáveis de ferramenta de QA que os scripts leem, todas opcionais
  e sem valor real. O jogo em si não lê nenhuma.
- ESP-19 PASSA, já existia e foi conferido no conteúdo: job
  `dependency-review` no `ci.yml`, só em pull request, action fixada
  por SHA completo e `fail-on-severity: high`.
- ESP-20 PASSA: `docs/SLO.md` ganhou o critério de chamar pessoa,
  preso à sonda que confirma a página fora do ar e ao erro que
  impede montar a ceia, com a falha isolada nomeada como ruído.
- ESP-21 N/A: o veredito da ceia é conta determinística sobre preço
  do IPCA e orçamento. Não há treino nem serviço de modelo, logo não
  há esquema de treino para validar contra o de serviço.
- Correção pós-cético (2026-12-27): a verificação independente achou
  a navegação do cenário de carregamento em `scripts/qa-visual.mjs`
  com captura silenciosa sem justificativa, contra o ESP-17 declarado
  acima. Agora ela registra aviso nomeado no stderr do script, com a
  mensagem do erro, e a espera do seletor logo abaixo continua
  decidindo a conferência. Varredura ampla refeita no repo inteiro,
  incluindo `scripts/`: zero captura vazia ou silenciosa sem
  justificativa no lugar.

## Correção semanal de 28/12/2026: skip-link único

A varredura profunda semanal dos especialistas de 28/12/2026 achou dois links de pular sobrepostos no mesmo ponto nas dez larguras capturadas. Ficou um só, para o jogo, no conteúdo principal, com foco visível ao tabular e altura mínima de 44 px. O link removido apontava para a raiz da aplicação, destino que o link mantido já cobre ao levar ao jogo. Identidade, layout e o restante da página foram preservados.
