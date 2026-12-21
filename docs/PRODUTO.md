# Produto — Ceia Que Cabe

Ceia Que Cabe — jogo em pt-BR de montar a ceia de Natal/Réveillon com orçamento e convidados, preços relativos reais do IPCA de novembro/2026 (IBGE: alimentação +1,70%, tomate +43,36%, carnes +3,54%, cebola +18,40%), eventos de preço no meio da compra, trocas que mantêm a satisfação e explicação de cada economia. 100% local, sem conta.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## Árvore de oportunidade e solução (OST)

Método de Teresa Torres (Product Talk), registrado em 2026-12-21 na
passada ESP-01. A North Star já declarada neste documento é a tarefa
principal concluir sem erro e sem vazamento; neste jogo ela se mede,
como definição registrada e sem telemetria, por partidas completas até
o fechamento explicado em sessões de teste e pela suíte verde no CI.
Recordes ficam no aparelho de quem joga.

Resultado mensurável buscado: quem monta a ceia com orçamento apertado
treina a troca antes do mercado e sai sabendo quanto economiza contra a
lista original e o que perde ou mantém de satisfação em cada troca.

Oportunidades do cliente, derivadas da dor documentada no README:

1. A lista de sempre estourou com o IPCA de novembro de 2026, e a
   descoberta acontece no caixa, no susto.
2. Trocar item por item sem régua comum vira chute: economiza no prato
   principal e estoura na sobremesa, ou corta o que a família mais
   valoriza.
3. Preço muda no meio da compra: promoção e alta durante as rodadas
   pedem reajuste, não plano fechado em casa.

Soluções comparadas para a oportunidade principal (a primeira):

| Solução | Como atacaria | Decisão e motivo |
|---|---|---|
| Jogo de montar a ceia com orçamento, convidados e IPCA real por item (adotada) | Cartas por categoria com preço por pessoa, satisfação e variação do IPCA, 3 rodadas de mercado e fechamento explicado | Adotada: treina a decisão com preços relativos reais e satisfação declarada, 100% local e sem conta |
| Lista de substituições prontas em texto | Tabela fixa de troque isto por aquilo | Descartada: não considera orçamento, número de convidados nem o que a família valoriza |
| Calculadora de custo da ceia sem jogo | Somar itens escolhidos e mostrar o total | Descartada como solução única: informa o total, mas não treina reajuste quando o preço muda no meio da compra |

Teste de suposição antes da próxima evolução: a suposição mais arriscada
é que a satisfação declarada por carta é aceita como régua de troca, e
não ignorada em favor do menor preço. Antes de adicionar categoria ou
evento novo, observar partidas completas e registrar as trocas feitas
contra a satisfação. Limiar declarado como hipótese, antes do teste:
pelo menos 7 de 10 participantes explicam uma troca citando orçamento e
satisfação juntos, e não só preço. Abaixo disso, revê-se a apresentação
da satisfação antes de ampliar o cardápio.

## Classificação de Kano das funcionalidades

Método de Kano e outros (1984), baseline A158. Origem: hipótese
registrada com evidência do README e do jogo real, sem amostra de
jogadores; coeficientes só com amostra futura. Regra de decisão:
obrigatória incompleta reprova o lançamento; indiferente e reversa não
entram sem justificativa registrada.

| Funcionalidade | Classe | Justificativa |
|---|---|---|
| Orçamento e convidados editáveis definindo o limite da partida | Obrigatória | Sem limite, não há ceia que cabe nem decisão para treinar |
| Variações do IPCA oficiais citadas, com preço em reais rotulado como referência do jogo | Obrigatória | Misturar índice oficial com preço inventado sem rótulo quebraria a honestidade dos dados |
| Fechamento com economia contra a lista original e o porquê de cada troca | Obrigatória | É onde o treino vira aprendizado para a compra real |
| Eventos de preço nas 3 rodadas de mercado, com reajuste das trocas | Desempenho | Quanto mais fiel a mudança de preço, melhor o treino de reação |
| Sugestão de troca pelo motor, com explicação | Desempenho | Ajuda quem travou sem tirar a decisão de quem joga |
| Recordes locais de melhores pontuações | Atrativa | Convida a repetir a partida sem conta nem ranking público |
| Aba de preços do IPCA com a fonte ao lado da carta | Atrativa | Quem duvida do número confere sem sair do jogo |
| Compra real dos itens dentro do jogo, com pagamento | Reversa | Transformaria treino sem conta em comércio com dado de pagamento; fora |
| Figurinhas e colecionáveis de Natal | Indiferente | Não melhora a troca treinada; fora sem evidência de demanda |
