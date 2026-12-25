# Resposta a incidentes — Ceia Que Cabe

Jogo estático 100% local: não há servidor, conta nem dado de usuário
para vazar. Os incidentes possíveis são de publicação e conteúdo.

1. **Site fora do ar** — o uptime horário abre issue de alerta.
   Verificar o workflow de Pages e o status do GitHub; republicar pelo
   workflow `pages.yml` (dispatch manual) se o build estiver verde.
2. **Conteúdo adulterado / preço errado** — corrigir no motor
   (`src/lib/engine.ts`), com teste travando o número certo, e
   republicar. Variação do IPCA só muda com fonte oficial citada.
3. **Vulnerabilidade reportada** — fluxo em `SECURITY.md`: confirmação
   em até 7 dias, correção priorizada, crédito se a pessoa quiser.
4. **Dependência vulnerável** — Dependabot + `npm audit` bloqueante no
   CI; atualizar pelo PR do Dependabot (revisado manualmente) ou por
   commit próprio se o alerta for crítico.
5. **Clone para golpe** — o jogo nunca cobra nem pede dado. Avisar no
   README/SECURITY o endereço oficial
   (manoelvictord.github.io/ceia-que-cabe) e denunciar a cópia à
   plataforma onde ela estiver.
6. **Segredo vazado (não deveria existir)** — Gitleaks + TruffleHog no
   CI e secret scanning do GitHub; se algo aparecer, revogar primeiro,
   limpar o histórico depois e registrar no changelog.

## Comando de incidente (ESP-10, 2026-12-25)

Referência: Google SRE Workbook, capítulo de gestão de incidentes.
Vale para o incidente típico deste produto: preço ou variação do IPCA errado no ar, recorde local adulterado que quebra o jogo, ou clone do jogo pedindo pagamento.

| Papel | Quem assume | Responsabilidade neste produto |
|---|---|---|
| Comandante do incidente | Manoel Victor Duarte, mantenedor | Abre o incidente, classifica a gravidade, decide conter, corrigir ou tirar do ar e declara o encerramento |
| Operações | Manoel Victor Duarte, em turno separado do comando | Executa a contenção e a correção, roda os testes e confere o resultado ao vivo |
| Comunicação | Manoel Victor Duarte, em turno separado da operação | Avisa quem usa pelo canal do SECURITY.md e pelo registro público do repositório, dizendo o que houve, o que já foi feito e o que a pessoa deve fazer |

Como é uma pessoa só, os três papéis nunca são exercidos ao mesmo
tempo: primeiro o comando decide e registra, depois a operação
executa, depois a comunicação avisa. Se outra pessoa entrar no
projeto, cada papel passa a ter nome próprio nesta tabela antes de
qualquer incidente.

Documento vivo do estado: enquanto o incidente estiver aberto, o
comandante mantém uma única nota datada no repositório, com hora de
abertura, fato confirmado na fonte, gravidade, decisão tomada,
próxima ação e hora da próxima atualização. Alerta de ferramenta não
abre incidente sozinho: o fato é confirmado na fonte antes de
qualquer comunicação. O encerramento exige correção publicada,
conferência ao vivo e registro de causa e prevenção nova, se houver.
