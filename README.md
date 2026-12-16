# Ceia Que Cabe

**Jogue agora:** https://manoelvictord.github.io/ceia-que-cabe/

A lista de sempre da ceia estourou: no IPCA de novembro/2026 (IBGE,
divulgação de 11/12/2026), a alimentação subiu **+1,70%** no mês, o
**tomate +43,36%**, as **carnes +3,54%** e a **cebola +18,40%**. Quem
monta a ceia de Natal/Réveillon com orçamento apertado descobre isso no
caixa, no susto.

O **Ceia Que Cabe** é um jogo em pt-BR para treinar a troca antes:

1. **A mesa e o bolso** — convidados e orçamento (apertado, justo ou
   com folga, editável).
2. **Cardápio com IPCA real** — um item por categoria (prato principal,
   acompanhamento, salada, sobremesa, bebida); cada carta mostra preço
   por pessoa, satisfação da família e a variação do IPCA do item
   (oficial quando o número é do item; do grupo nos demais).
3. **3 rodadas de mercado** — no meio da compra, preços sobem e
   promoções aparecem; você reajusta as trocas a cada rodada.
4. **Fechamento explicado** — economia contra a lista original (peru,
   farofa pronta, salada de tomate, panetone famoso, espumante
   importado) e o porquê de cada troca, em reais e em satisfação.
5. **Recordes locais** — melhores pontuações guardadas no aparelho.

## Honestidade dos dados

- As variações do IPCA são as oficiais de novembro/2026 (IBGE,
  11/12/2026): alimentação +1,70%, tomate +43,36%, carnes +3,54%,
  cebola +18,40% — citadas na tela, na aba "Preços do IPCA" e aqui.
- Os preços em reais são **referência do jogo por convidado**, para
  treinar a troca com preços relativos reais — não são cotação do seu
  mercado. Confira o preço da sua cidade antes de comprar.
- Satisfação é a régua do jogo (0–100 por item), declarada em cada carta.

## Privacidade

100% local: sem servidor, sem conta, sem rastreador. Recordes ficam só
no seu aparelho (`localStorage`) e podem ser apagados na aba
"Recordes". Nenhum dado sai do navegador.

## Acessibilidade

Cada carta é um botão de verdade (Tab + Enter), foco visível, medidores
com `progressbar` rotulado, avisos em região `aria-live`, contraste alto
e `prefers-reduced-motion` respeitado.

## Como rodar localmente

Requer Node.js 24.24.0 ou mais novo (patch de segurança vigente).

```bash
npm ci
npm run dev        # desenvolvimento
npm test           # testes (motor, armazenamento e interface)
npm run lint       # ESLint
npm run build      # build de produção (dist/)
npm run console-check -- http://127.0.0.1:4173/ceia-que-cabe/
```

## Arquitetura

- `src/lib/engine.ts` — motor puro e testado: catálogo com IPCA,
  preços com eventos, avaliação/pontos, trocas explicadas, sugestão de
  troca, eventos determinísticos por seed.
- `src/lib/storage.ts` — recordes locais com validação defensiva
  (dado corrompido/adulterado nunca quebra o jogo).
- `src/App.tsx` — interface com identidade própria "mesa posta de
  dezembro" (pinheiro, creme, dourado de vela, cranberry; Fraunces +
  Space Grotesk auto-hospedadas via Fontsource, sem CDN).
- Detalhes em [docs/architecture.md](docs/architecture.md) e cobertura
  de testes em [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).

## Segurança

Baseline de segurança aplicada (site estático/jogo local): CI com lint,
testes, build, `npm audit` bloqueante, Gitleaks com trava de
configuração, TruffleHog, Trivy, Semgrep + CodeQL `security-extended`
com SARIF, Socket Firewall, ZAP DAST, OSSF Scorecard, actions fixadas
por SHA com `actions.lock`, CSP via `<meta>` (Pages não permite header)
+ frame-buster, console do navegador totalmente silencioso verificado
em CI, Dependabot com cooldown, `security.txt`, reporte privado de
vulnerabilidades. Modelo de ameaças em [THREAT-MODEL.md](THREAT-MODEL.md);
como reportar em [SECURITY.md](SECURITY.md); resposta a incidentes em
[docs/INCIDENT-RESPONSE.md](docs/INCIDENT-RESPONSE.md).

- **Canary token (A49) plantado em 16/12/2026:** https://h1zo5ue9vf0bq31luw5399rsw.canarytokens.com/ — tripwire de detecção (web bug, memo conforme o repositório); se alguém acessar, o alerta chega ao e-mail do mantenedor. Nunca acessada por nós; a trava `canary-trava` confere a presença aqui e no THREAT-MODEL sem acessar a URL.

## Próximos passos / Roadmap

- Atualizar o catálogo a cada IPCA mensal, com a variação nova citada.
- Modo Réveillon (lentilha, uva, espumante) com a mesma mecânica.
- Lista de compras exportável a partir da ceia fechada.

## Licença

MIT — ver [LICENSE](LICENSE). Jogo educativo gratuito; preços em reais
são referência do jogo e as variações são do IPCA/IBGE citado.

## Canário A49

Canary token (web bug) A49 plantado em 16/12/2026 — tripwire de detecção: https://canarytokens.com/traffic/w83xcr71kphmahxbjgigzcy92/post.jsp (URL nunca acessada pela manutenção; o workflow `canary-trava.yml` confere a presença nos dois arquivos e falha se ela sumir em silêncio).
