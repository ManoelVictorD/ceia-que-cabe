# Teste adversário — Ceia Que Cabe (16/12/2026)

Vetores tentados contra o jogo local e o repositório, com resultado:

- **Entrada absurda:** orçamento NaN/negativo/gigante e convidados
  fora de 2–40 ou fracionários — `validarSetup` rejeita e a tela
  mostra o erro; nenhum total absurdo é calculado (testes de motor).
- **localStorage adulterado:** JSON quebrado, recorde com pontos
  negativos/gigantes, satisfação acima de 100 — `sanitizarRecordes`
  limita e descarta; o jogo abre normalmente (testes de storage).
- **XSS:** nenhum texto livre do usuário é renderizado; nomes e notas
  vêm do catálogo fechado e são interpolados como texto pelo React.
  CSP `default-src 'self'` barra script de terceiros.
- **Clickjacking:** frame-buster em `src/main.tsx` sai de iframe de
  outra origem quando possível; CSP via meta não carrega diretiva de
  framing (console silencioso, A39).
- **Desinformação de preço:** números do IPCA travados em teste
  (tomate +43,36%, carnes +3,54%, cebola +18,40%); preço em reais
  declarado como referência do jogo na tela e no README.
- **Supply-chain:** lockfile, `npm audit` bloqueante, Socket,
  Dependabot com cooldown, actions por SHA + `actions.lock`, zizmor.
- **Segredo no repo:** Gitleaks (histórico completo, trava A51) +
  TruffleHog `--results=verified,unknown`; nenhum placeholder com
  userinfo literal em código ou teste.
- **Canary A49:** uma tentativa de geração em 16/12/2026 pela rota web
  (canarytokens.org) não retornou token; nenhuma URL reutilizada,
  inventada ou acessada. Registro conferido pela trava `canary-trava`.

Nenhum vetor confirmado aberto. Ressalva única: canário A49 aguardando
geração possível para plantio da URL https (registro já conferido em
CI pela trava).
