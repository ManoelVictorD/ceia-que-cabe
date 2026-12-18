# ADR 0001 — Registro de decisões de arquitetura

Status: aceito (2026-12-18, elevação ESP-02).

## Contexto
Ceia Que Cabe — jogo em pt-BR de montar a ceia de Natal/Réveillon com orçamento e convidados, preços relativos reais do IPCA de novembro/2026 (IBGE: alimentação +1,70%, tomate +43,36%, carnes +3,54%, cebola +18,40%), eventos de preço no meio da compra, trocas que mantêm a satisfação e explicação de cada economia. 100% local, sem conta. evolui com auditorias recorrentes de especialistas
(ESP-01–21). Decisão relevante sem registro vira retrabalho e regressão.

## Decisão
Toda decisão estrutural (fronteira de módulo, dependência, formato de
dado, controle de segurança, superfície pública) ganha um ADR numerado
nesta pasta, com contexto, decisão, alternativas e consequência.
Núcleo de regra de negócio fica puro e testável; borda (UI, rede, disco)
depende do núcleo, nunca o contrário (fitness conferida nos testes).

## Consequência
Histórico auditável; revisão de arquitetura compara código × ADR.
