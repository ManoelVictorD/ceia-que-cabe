# SLO e recuperação: Ceia Que Cabe

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Quando chamar uma pessoa (ESP-20, 2026-12-27)

Chama uma pessoa quando a sonda de uptime confirmar a página do jogo
fora do ar em duas verificações seguidas ou quando a conferência de
console apontar erro que impeça montar a ceia. É urgente porque a
família que chega para jogar encontra a porta fechada; é acionável
porque quem atende sabe o passo seguinte, voltar para a release
anterior e conferir de novo; e o impacto é visível, não uma suspeita.
Falha isolada de rede da sonda, sem repetição, fica registrada e não
acorda ninguém.
