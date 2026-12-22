# Runbook de operação: Ceia Que Cabe

Superfície: jogo web em React, Vite e TypeScript publicado no GitHub Pages, com motor de preços e orçamento em `src/lib/engine.ts` e estado salvo em `src/lib/storage.ts` no navegador. Os preços vêm do IPCA divulgado pelo IBGE e envelhecem a cada divulgação nova.

Este runbook é o procedimento de incidente deste projeto (ESP-20,
observabilidade e incidente). O objetivo de disponibilidade e o
orçamento de erro estão em `docs/SLO.md`; a resposta a incidente de
segurança, quando existir, está em `docs/INCIDENT-RESPONSE.md`.

## Sintomas e primeiros sinais

- Site publicado fora do ar, tela branca ou jogo que não inicia em celular.
- Conta da ceia errada: total divergindo da soma dos itens, orçamento estourando sem aviso ou troca sugerida mais cara que o item original.
- Preço de item sem referência de mês, ou variação do IPCA diferente da divulgação do IBGE citada.
- Progresso e lista salvos somem ao recarregar; erro no console na abertura.

## Onde olhar: logs, métricas e health

- Actions: `uptime.yml` (horário), `pages.yml`, `ci.yml` e `mutacao.yml`.
- Motor e estado: `src/lib/engine.ts`, `src/lib/storage.ts` e testes em `tests/engine.test.ts` e `tests/App.test.tsx`.
- Console do navegador na página publicada, em janela anônima e em largura de celular.
- Local: `npm run test:coverage`, `npm run build` e `node scripts/console-check.mjs`.
- Alerta nunca fecha por silêncio: só fecha com a recuperação
  verificada ao vivo, do mesmo jeito que um usuário veria.

## Diagnóstico passo a passo

1. Monte a mesma ceia do relato e confira item a item contra a soma exibida antes de mexer no código.
2. Separe defeito de motor, de dado de preço e de estado salvo: perfil limpo elimina o terceiro.
3. Confira a referência do IPCA de cada preço contra a divulgação citada no repositório.
4. Se a tela quebra só no celular, reproduza na largura relatada e confira o console nessa largura.
5. Registre HEAD publicado, horário, itens da reprodução e total exibido.

## Mitigação

- Publicação quebrada: rollback para a última versão boa e investigação com o site de pé.
- Conta errada no ar: corrija o motor ou o dado, rode a suíte e registre no CHANGELOG o período afetado.
- IPCA novo divulgado: atualize os preços com mês e fonte novos; nunca misture preço de meses diferentes sem dizer.
- Contenha antes de corrigir a causa: serviço de pé com a última
  versão boa vale mais que diagnóstico rápido com o serviço fora.

## Rollback

O procedimento completo está em `docs/ROLLBACK.md`. Resumo de
incidente: identifique a última versão boa pelo histórico de
publicações e Releases, volte para ela sem apagar dado local de
usuário, confirme ao vivo como espectador e só então investigue a
versão quebrada fora do ar. Rollback não é correção: a causa volta
como item rastreado com teste de regressão antes de republicar.

## Alerta por taxa de queima do orçamento de erro

SLO vigente em `docs/SLO.md`: 99% em janela móvel de 30 dias, ou
seja, orçamento de erro de 1% das verificações. A taxa de queima é
a taxa de erro observada dividida por 1%: queima de 1x consome o
orçamento exatamente no ritmo do mês; acima disso, o orçamento
acaba antes do fim da janela.

SLI medido: verificações horárias do workflow `.github/workflows/uptime.yml` sobre https://manoelvictord.github.io/ceia-que-cabe/.

| Severidade | Queima | Janela longa | Janela curta | Orçamento consumido | Ação |
|---|---|---|---|---|---|
| Página imediata | 14,4x | 1 h | 5 min | 2% em 1 h | acordar o dono e mitigar agora |
| Página | 6x | 6 h | 30 min | 5% em 6 h | mitigar no mesmo turno |
| Ticket | 3x | 24 h | 2 h | 10% em 24 h | corrigir com prazo no dia seguinte |
| Ticket | 1x | 3 dias | 6 h | 10% em 3 dias | planejar a correção na semana |

A janela curta confirma que a queima continua agora e evita alerta
por um pico já resolvido: as duas janelas precisam estar acima do
limiar ao mesmo tempo. Com SLO de 99%, queima de 14,4x significa
taxa de erro de 14,4% sustentada; 6x significa 6%; 3x significa 3%.

Tradução para a medição real deste projeto: com probe horário são cerca de 720 verificações no mês e o orçamento de 1% tolera cerca de 7 falhas. Preço exibido sem a referência do mês do IPCA é defeito de dado e se corrige na mesma passada, sem esperar taxa de queima.

Orçamento estourado no mês congela publicação de funcionalidade
nova até a confiabilidade voltar: só entra correção de incidente,
segurança e dado errado, registrada no CHANGELOG.

## Escalação

- Dono do projeto: Manoel Victor Duarte. Incidente de página
  imediata, veredito ou dado errado no ar e suspeita de segurança
  sobem para ele na hora, com sintoma, horário da primeira falha,
  HEAD publicado e o que já foi tentado.
- Quem detectar abre issue no repositório com esses quatro dados e
  mantém a issue como registro único do incidente até o fechamento.
- Suspeita de segurança segue também `SECURITY.md` e, quando
  existir, `docs/INCIDENT-RESPONSE.md`, sem esperar o fim do
  diagnóstico de disponibilidade.

## Pós-incidente

Sem culpa e na mesma passada do fechamento: causa, impacto com
horário de início e fim, orçamento de erro consumido, correção
aplicada, teste de regressão que reprova o defeito antigo e trava
nova no checklist ou no CI quando o defeito puder voltar. O resumo
vai para a issue do incidente e para o CHANGELOG quando o usuário
foi afetado. Se o runbook não cobriu o caso, ele é atualizado no
mesmo commit da correção.

## Registro anterior preservado

Passos que já existiam neste runbook antes da completude ESP-20,
mantidos porque continuam válidos:

1. Alerta de uptime/CI vermelho: confirme ao vivo (demonstração e
   console), nunca feche por silêncio.
2. Quebra causada por mudança recente: rollback (docs/ROLLBACK.md).
3. Falha de segurança: contenha, corrija com teste de regressão,
   registre no CHANGELOG.
4. Pós-incidente sem culpa: causa, impacto, correção e trava nova no
   checklist, na mesma passada.
