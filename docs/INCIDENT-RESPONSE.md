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

Neste jogo, incidente não é queda de servidor, porque não existe
servidor: é o preço da ceia ou a variação do IPCA exibidos errados
na página pública, a ponto de a pessoa montar a lista com número
falso, ou um clone do jogo cobrando pagamento em nome do projeto.

Quem percebe primeiro costuma ser o workflow `uptime.yml`, que
abre issue quando o GitHub Pages não responde, ou um relato pelo
e-mail do `SECURITY.md`. O sinal que declara o incidente é
concreto: divergência confirmada entre o valor publicado em
`src/lib/engine.ts` e a divulgação oficial do IBGE citada na
página, ou endereço estranho pedindo dinheiro com a cara do jogo.
Alerta isolado de ferramenta não declara nada sem essa conferência
na fonte.

Papéis, todos exercidos por Manoel Victor Duarte, um de cada vez:

- Comandante: decide se o erro fica no ar com aviso ou se a
  página sai do ar até corrigir, e registra a decisão com hora.
- Operações: corrige o motor de preços, trava o número certo em
  teste do Vitest e republica pelo workflow `pages.yml`.
- Comunicação: publica nota no repositório dizendo qual preço
  estava errado, desde quando e qual é o valor oficial; no caso
  de clone, aponta o endereço oficial e denuncia a cópia.

Contenção e reversão são simples porque a publicação é estática:
se a correção demorar, o comandante reverte o commit do dado e
redespacha o Pages, voltando ao último conjunto de preços
conferido. O recorde guardado no navegador de quem joga não é
tocado, pois nunca saiu do aparelho.

O estado fica em uma única nota viva na issue do incidente:
abertura, fato confirmado, decisão, próxima ação e hora da
próxima atualização. Encerra quando a página ao vivo mostrar o
número certo e o teste que trava esse número estiver verde no CI.
