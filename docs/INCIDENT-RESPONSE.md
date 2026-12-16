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
