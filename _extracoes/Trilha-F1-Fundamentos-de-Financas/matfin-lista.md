---
slug: matfin-lista
source: materials/raw/21_TREINAMENTO_ITA-Finance-2026_Lista-Matematica-Financeira.pdf
pages: 6
extracted_pages: 1-6
extracted_with: MinerU 4.2.3 local (tier standard), outside build.js
quality: unchecked
---

## Page 1

Lista de Exercícios — Aula 0

ITA Finance

## Lista de Exercícios

Macroeconomia, SFN e Matemática Financeira

Lista de exercícios complementar à Aula 0. Sugere-se que sejam resolvidos com calculadora financeira (HP-12C ou equivalente) ou Excel. O gabarito e a memória de cálculo completa estão disponíveis na planilha de gabarito da aula.

## Estrutura da Lista

A lista cobre os três blocos da aula em ordem crescente de dificuldade:

• **Bloco I — Fundamentos (Q1–Q5):** regimes de capitalização, equivalência de taxas, Fisher, séries uniformes e perpetuidades.

• **Bloco II — Análise de Investimentos (Q6–Q11):** VPL, TIR, custo de capital e Modelo de Gordon.

• **Bloco III — Tópicos Avançados (Q12–Q15):** Duration, marcação a mercado, decisões make or buy e conflitos VPL/TIR.

## Como Resolver

Antes de calcular: **esquematize sempre o fluxo de caixa no tempo**. Identifique sinais (entradas/saídas), o regime de capitalização e a periodicidade da taxa. Se a taxa estiver em um período diferente do fluxo, converta antes (juros compostos). Mostre a fórmula utilizada e o raciocínio econômico — finanças não é decoreba.

## 1 Bloco I — Fundamentos

## Q1. Equivalência de Taxas e Convenções de Mercado

O CDI fechou o ano em **13,65% a.a.** (regime de juros compostos, base 252 dias úteis).

a) Calcule a taxa CDI **diária** (252 du) e a taxa **mensal** (21 du) equivalentes.

b) Um CDB oferecido por um banco médio paga **105% do CDI** ao ano. Pela convenção do mercado brasileiro, qual a rentabilidade efetiva anual do CDB no cenário acima?

c) Considerando que sobre o CDB incide IR de 17,5% (prazo > 720 dias), qual a rentabilidade líquida anual? E qual seria a rentabilidade líquida **real** se o IPCA do período for 4,2%?

## Q2. Tesouro IPCA+ e Equação de Fisher

Um investidor compra uma NTN-B Principal 2035 com taxa de **IPCA + 6,2% a.a.**. As expectativas Focus apontam IPCA médio de **4,5% a.a.** no período até o vencimento.

a) Qual a taxa nominal esperada do título no período?

b) Sobre a NTN-B incide IR de 15% (alíquota mínima) sobre a rentabilidade **nominal**. Qual a taxa nominal líquida esperada?

c) Qual o ganho **real** líquido (após IR e inflação) que o investidor de fato embolsa? Comente: o título realmente entrega “IPCA + 6,2%” líquido?

1

## Page 2

Lista de Exercícios — Aula 0

ITA Finance

## Q3. Capitalização e Equivalência Periódica

Dois bancos oferecem produtos concorrentes para um cliente Private:

• **Banco A:** CDB pré-fixado pagando **5,8% ao semestre** (juros compostos).

• **Banco B:** LCA pré-fixada pagando **11,9% ao ano** (juros compostos), isenta de IR.

Considerando que sobre o CDB do Banco A incide alíquota de IR de 22,5% (prazo ≤ 180 dias) sobre os juros, qual produto entrega maior rentabilidade líquida anual? Justifique numericamente.

## Q4. Financiamento de Veículo (Tabela Price)

Um membro recém-formado deseja financiar um carro de **R\$ 120.000** em **48 parcelas mensais** fixas, à taxa efetiva de **1,4% a.m.** (Tabela Price, sem entrada).

a) Calcule o valor da parcela mensal (PMT).

b) Quanto será pago em juros ao longo de todo o financiamento?

c) Imediatamente após pagar a 12<sup>a</sup> parcela, o cliente recebe um bônus e quer quitar o saldo devedor. Qual o valor a ser pago para liquidar o contrato? Dica: o saldo devedor é o valor presente das parcelas remanescentes descontadas pela taxa do contrato.

## Q5. Planejamento de Aposentadoria (Acumulação + Perpetuidade)

Henri, 22 anos, deseja planejar a aposentadoria. Ele projeta o seguinte cenário (todas as taxas **reais**, ou seja, líquidas de inflação):

• Quer se aposentar aos **57 anos** (35 anos para acumular).

• Na aposentadoria, deseja uma renda **perpétua** mensal de **R\$ 15.000** (em valores de hoje).

• Durante a fase de acumulação, projeta retorno real de **0,7% a.m.**

• Após aposentado, alocará tudo em renda fixa indexada à inflação rendendo **0,4% a.m.** de juro real.

a) Qual o montante necessário no dia da aposentadoria para sustentar a renda perpétua sem consumir o principal?

b) Quanto Henri precisa poupar e investir mensalmente, partindo do zero, para atingir esse montante?

c) Qual seria o impacto sobre o aporte mensal se a meta de renda perpétua fosse **R\$ 25.000/mês** em vez de R\$ 15.000/mês? Comente o resultado.

2

## Page 3

Lista de Exercícios — Aula 0

ITA Finance

## 2 Bloco II — Análise de Investimentos

## Q6. Modelo de Gordon e Sensibilidade a Juros

A ação de uma elétrica madura está sendo analisada pelo equity research de uma asset. As projeções da casa apontam:

• Dividendo esperado para os próximos 12 meses $(D_{1}) = \text{R} \$ 4,80/\text{ação}.$

• Crescimento perpétuo dos dividendos $(g) = 4,0\%$ **a.a.** (consistente com a inflação de longo prazo).

• Custo de capital próprio $(k_{e}) = 11,0\% \text{ a.a.}$

a) Calcule o preço justo da ação pelo Modelo de Gordon.

b) Suponha que o COPOM, em meio a uma crise fiscal, surpreenda o mercado e a curva longa abra 200 bps, levando o $k_{e}$ exigido para **13,0% a.a.** O 𝑔 permanece constante. Qual a queda percentual no preço justo?

c) Explique conceitualmente, em no máximo 4 linhas, por que a ação caiu mesmo sem nenhuma mudança nos fundamentos da empresa (lucros, dividendos, 𝑔).

## Q7. VPL e TIR de um Projeto Industrial

Uma indústria de bens de consumo está avaliando a abertura de uma nova linha de produção. As projeções de fluxo de caixa livre da operação (já líquidos de impostos e capex de manutenção) são:

| Ano | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| FCL (R$ mil) | (800) | 250 | 280 | 310 | 350 | 400 |

A taxa mínima de atratividade (custo de capital) da empresa é **12% a.a.**

a) Calcule o VPL do projeto. Ele cria valor para o acionista?

b) Calcule a TIR do projeto.

c) Se o cenário macroeconômico se deteriorar e o custo de capital subir para **20% a.a.**, o projeto continua viável? Comente.

## Q8. Consistência: Fluxos Nominais vs. Fluxos Reais

Uma analista júnior projetou os seguintes **fluxos de caixa nominais** (em R\$ mil) para um projeto:

| Ano | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| FCL Nominal | (1.500) | 500 | 600 | 700 | 800 |

O custo de capital nominal da empresa é **14% a.a.** e a inflação esperada para os próximos 4 anos é de **5% a.a.**

a) Calcule o VPL descontando os fluxos nominais pela taxa nominal.

b) Calcule a taxa real implícita pela Equação de Fisher.

c) Calcule o VPL alternativo: deflacione cada fluxo nominal para valores reais (em moeda do ano 0) e desconte-os pela taxa **real**. Compare com o item (a) e explique por que os dois resultados devem ser **idênticos**.

Observação: este é um princípio fundamental do valuation. Misturar fluxo nominal com taxa real (ou vice-versa) é um dos erros mais comuns em modelagem financeira.

3

## Page 4

Lista de Exercícios — Aula 0

ITA Finance

## Q9. Marcação a Mercado de uma LTN

Uma tesouraria comprou um lote de LTN com 4 anos de vencimento, ao yield de **11,0% a.a.** O valor de face de cada título é R\$ 1.000.

a) Qual o preço unitário (PU) pago pela tesouraria?

b) No dia seguinte, em meio a uma crise de credibilidade fiscal, o mercado passa a exigir **13,5% a.a.** para o mesmo prazo. Qual o novo PU? Qual a variação percentual sofrida pela tesouraria via marcação a mercado?

c) Calcule a Macaulay Duration e a Modified Duration deste título no momento da compra. Estime a variação percentual no preço usando a aproximação $\Delta P / P \approx -D_{mod} \cdot \Delta y$ e compare com o resultado exato do item (b). Por que a aproximação subestima (ou superestima) a queda real?

## Q10. Duration de um Título com Cupom

Considere uma NTN-F sintética com as seguintes características:

• Valor de face: R\$ 1.000.

• Cupom semestral fixo de R\$ 50 (equivalente a 10% a.a.).

• Prazo restante até o vencimento: **2 anos** (4 cupons remanescentes).

• Yield to Maturity (YTM) atual: **12% a.a.** (equivalente a 6% ao semestre, em juros compostos pela convenção).

a) Calcule o preço atual do título.

b) Calcule a Macaulay Duration em semestres e em anos.

c) Compare a Duration calculada com o prazo de vencimento (2 anos). Por que ela é menor? Em que situação ela seria igual ao prazo?

## Q11. Duration de uma Perpetuidade Imobiliária

Um Fundo Imobiliário (FII) detém um galpão logístico AAA alugado em contrato atípico de longo prazo, gerando um Net Operating Income de **R\$ 8.000/ano** (assuma constante e perpétuo, sem reajuste real). O cap rate (yield) exigido pelo mercado é de **8% a.a.**

a) Calcule o valor justo do imóvel.

b) Calcule a Macaulay Duration e a Modified Duration usando as fórmulas fechadas para perpetuidade.

c) Suponha que o cap rate suba para 9,5% a.a. devido a uma alta na NTN-B longa. Calcule a variação percentual exata no preço do imóvel e compare com a estimativa via $D_{mod}$ . Por que há uma diferença significativa entre as duas?

Dica: para perpetuidade simples, $D_{mac} = (1 + y) / y.$

4

## Page 5

Lista de Exercícios — Aula 0

ITA Finance

## 3 Bloco III — Tópicos Avançados

## Q12. Decisão Make or Buy (VPL Incremental Perpétuo)

Uma empresa de e-commerce avalia duas alternativas para sua operação logística (assuma horizonte perpétuo, sem inflação):

• **Opção A — Terceirizar:** contratar um operador logístico (3PL) por **R\$ 1,15 mi/ano**, indefinidamente.

• **Opção B — Frota própria:** investir hoje **R\$ 5,5 mi** em frota e CDs e arcar com despesas operacionais (combustível, motoristas, manutenção) de **R\$ 550 mil/ano** perpétuos. Assuma valor residual desprezível e reposições incluídas no opex.

O custo de capital da empresa é de **10% a.a.**

a) Calcule o Valor Presente do **custo total** de cada alternativa.

b) Qual opção a empresa deve escolher? Qual o ganho de valor (em R\$) da decisão correta?

c) Faça uma análise de sensibilidade: para qual taxa de custo de capital 𝑘 as duas opções se tornam indiferentes em VP? Comente a intuição econômica desse resultado.

## Q13. Transmissão da Política Monetária ao Preço de Ações

Um analista buy-side avalia uma ação de empresa madura usando o Modelo de Gordon. As premissas atuais são:

• Dividendo esperado em 12 meses $(D_{1}) = \text{R} 6,00$ (já em termos nominais).

• Crescimento real perpétuo dos dividendos = **3,0% a.a.**

• Inflação esperada de longo prazo = **4,0% a.a.**

• Taxa livre de risco real (NTN-B 2050) = **6,0% a.a.**

• Prêmio de risco de mercado para esta aç $\tilde{ao}=4,0$ **p.p.** sobre a taxa livre de risco nominal.

a) Calcule a taxa livre de risco **nominal** $(r_{f})$ usando Fisher.

b) Calcule o custo de capital próprio nominal $(k_{e})$ e o crescimento perpétuo nominal $(g_{nom})$

c) Calcule o preço justo da ação.

d) Suponha agora que, devido a uma deterioração fiscal, a NTN-B longa abre para **IPCA + 7,5%** (mantendo inflação esperada e prêmio de risco constantes). Recalcule o preço justo e a variação percentual. Esta é a transmissão final da política monetária ao preço dos ativos.

5

## Page 6

Lista de Exercícios — Aula 0

ITA Finance

## Q14. Conflito VPL vs. TIR (Cross-Over Rate)

Uma firma de Private Equity avalia dois projetos mutuamente excludentes (a empresa só pode executar um), ambos com investimento inicial de R\$ 100 mi:

| Ano | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Projeto A (R$ mi) | (100) | 60 | 50 | 40 |
| Projeto B (R$ mi) | (100) | 20 | 50 | 90 |

O custo de capital relevante é **10% a.a.**

a) Calcule VPL e TIR de cada projeto. Há conflito de ranking? Qual projeto a firma deve escolher?

b) Calcule a **Cross-Over Rate** (Taxa de Fisher) — a taxa 𝑘<sup>∗</sup> na qual os dois projetos têm o mesmo VPL. Dica: é a TIR do fluxo incremental (𝐵 − 𝐴).

c) Explique conceitualmente por que existe conflito de ranking entre VPL e TIR neste caso. Em que premissa a TIR “mente” que o VPL não mente?

## Q15. Build-to-Suit vs. Compra Financiada (Decisão Real)

Uma empresa de logística precisa de um galpão e estuda duas alternativas (horizonte de análise: **15 anos = 180 meses**):

• **Opção A — BTS (Build-to-Suit):** alugar via contrato atípico de 15 anos por **R\$ 80 mil/mês**. Ao final, devolve o imóvel.

• **Opção B — Comprar financiado:** construir o galpão por R\$ 8 mi, financiados em 180 meses pela Tabela Price à taxa de **0,9% a.m.** Custo de manutenção e IPTU adicional de R\$ 8 mil/mês durante toda a vida do galpão.

O custo de capital da empresa é **0,8% a.m.** Ignore efeitos tributários e considere fluxos no **final** de cada mês.

a) Calcule o VP do custo total da Opção A.

b) Calcule a parcela mensal do financiamento e o VP do custo total da Opção B (financiamento + manutenção).

c) Qual opção é mais barata em VP? Qual a economia em reais?

d) **Análise crítica:** esta análise ignora um fator econômico importante presente apenas na Opção B. Que fator é esse, e como ele poderia mudar a decisão?

6
