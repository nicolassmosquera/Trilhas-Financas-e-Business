---
slug: guia-tir-real
source: materials/raw/35_GUIA_ITA-Finance_TIR-Real-e-Spread-vs-NTN-B.pdf
pages: 6
extracted_pages: 1-6
extracted_with: MinerU 4.2.3 local (tier standard), outside build.js
quality: unchecked
---

## Page 1

📈

# TIR Real de um Projeto e Spread vs NTN-B

## Sumário:

<u>1. Introdução: a TIR de um Projeto</u>

<u>2. A TIR Real de um Projeto</u>

3. O ERP Equity Risk Premium) sobre a NTN B Longa

## 1. Introdução: a TIR de um Projeto

A título introdutório, vale citar que a **TIR (Taxa Interna de Retorno, ou IRR - Internal Rate of Return)** é uma métrica utilizada para calcular o retorno proveniente de um investimento a ser realizado. Via de regra, trata-se da taxa que é utilizada para trazer um projeto a valor presente de modo que se obtenha um NPV (net present value, ou valor presente líquido) igual a zero.

**Exemplo:** suponha que você possua a oportunidade de investir R\$ 120 mi em um projeto que possui uma duração de 10 anos, sem valor residual, com geração de caixa de R\$40 mi anuais e necessidade de capex de manutenção de R\$ 10 mi anuais.

| Projeto 1 (R$ mi) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Capex Inicial | -120 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Capex de Manutenção |  | -10 | -10 | -10 | -10 | -10 | -10 | -10 | -10 | -10 | -10 |
| Caixa Gerado pelo Ativo |  | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 |
| Fluxo de Caixa | -120 | 30 | 30 | 30 | 30 | 30 | 30 | 30 | 30 | 30 | 30 |

| NPV | 57 |
| --- | --- |
| TIR do Projeto | 21,4% |
| Taxa de Desconto | 11,0% |

No [Excel](https://veltp.sharepoint.com/:x:/s/VELTCompanies/EQE6RAMbJ0FEljpikiwCUiIB6Qdz3h1W_6Kf-Kv8hkKJbg?e=ol87rg), as planilhas estão está na aba “IRR Real de um Projeto”.

TIR Real de um Projeto e Spread vs NTN B

1

## Page 2

Nessa alocação de capital, além de um NPV positivo, você terá uma TIR significativamente superior à sua taxa de desconto (que pode ser interpretada como um custo de oportunidade, ou seja, quanto você poderia receber em um investimento desprovido de risco em vez de optar por investir no projeto), o que implica uma geração de valor significativa para o investidor.

PS: Pensando em outra interpretação, a TIR é a taxa a partir da qual um investimento se torna economicamente viável. Note que, se a taxa de desconto for exatamente a TIR, o NPV será nulo.

| Projeto 1 (R$ mi) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Capex Inicial | -120 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Capex de Manutenção |  | -10 | -10 | -10 | -10 | -10 | -10 | -10 | -10 | -10 | -10 |
| Caixa Gerado pelo Ativo |  | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 | 40 |
| Fluxo de Caixa | -120 | 30 | 30 | 30 | 30 | 30 | 30 | 30 | 30 | 30 | 30 |

| NPV | 0 |
| --- | --- |
| TIR do Projeto | 21,4% |
| Taxa de Desconto | 21,4% |

No [Excel](https://veltp.sharepoint.com/:x:/s/VELTCompanies/EQE6RAMbJ0FEljpikiwCUiIB6Qdz3h1W_6Kf-Kv8hkKJbg?e=ol87rg), as planilhas estão está na aba “IRR Real de um Projeto”.

## 2. A TIR Real de um Projeto

A depender do setor, existem métricas em específico que são mais ou menos utilizadas, como no caso de margens (para bancos, por exemplo, olha-se bastante para o [ROE](https://www.notion.so/1d740e8a40d841738b3989fc61a01ed4), enquanto no e-commerce, olha-se para a margem EBITDA) e de múltiplos (dependendo do grau de alavancagem das empresas de um setor, pode-se optar por olhar o P/L ou o EV/EBITDA). Ainda, em se tratando de **segmentos com fluxos de caixa constantes e previsíveis,** especialmente aqueles corrigidos por inflação**, uma métrica comumente utilizada é a TIR Real,** que possibilita visualizar os ganhos de um projeto ou até de um ativo em específico, descontada a taxa de inflação.

A TIR Real é comumente utilizada para avaliar investimentos em que existe uma previsibilidade considerável dos fluxos de caixa a serem recebidos, como no caso

TIR Real de um Projeto e Spread vs NTN B

2

## Page 3

do setor de Energia, em que algumas empresas são chamadas de “bond-like businesses”, como no segmento de transmissão.

**Exemplo:** suponha que a VELT esteja avaliando investir em um projeto que demanda R\$ 1,5 bi de investimento inicial. Simplificando algumas premissas, podemos projetar os fluxos futuros do ativo em questão para calcular as TIRs desalavancada (resultante do FCFF, que é o Unlevered Free Cash Flow) e alavancada (do FCFE, Levered Free Cash Flow).

Para esse exercício, assumem-se 80% de alavancagem e custo da dívida de 5%.

Aqui, vale uma observação: como o modelo **já está em termos reais**, ou seja, não está indexado à inflação, não é necessário descontar a taxa de inflação para se chegar no cálculo da TIR. No entanto, se o modelo estivesse em termos nominais (receitas, custos e fluxos corrigidos pela inflação dos respectivos períodos), seria necessário incluir a taxa de inflação de longo prazo no cálculo, o que seria feito por meio da conta: (1+TIR)/(1+Inflação)-1.

| Projeto VELT (R$ mi) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NOPAT |  | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 | 80 |
| (+) D&amp;A | 0 | 150 | 150 | 150 | 150 | 150 | 150 | 150 | 150 | 150 | 150 |
| Capex | -1.500 |  |  |  |  |  |  |  |  |  |  |
| FCFF (Fluxo Desalavancado) | -1.500 | 230 | 230 | 230 | 230 | 230 | 230 | 230 | 230 | 230 | 230 |
| Δ Debt | 1.200 | -120 | -120 | -120 | -120 | -120 | -120 | -120 | -120 | -120 | -120 |
| Interest (after-tax) |  | -60 | -60 | -60 | -60 | -60 | -60 | -60 | -60 | -60 | -60 |
| FCFE (Fluxo Alavancado) | -300 | 50 | 50 | 50 | 50 | 50 | 50 | 50 | 50 | 50 | 50 |
| Dividends | 300 | -50 | -50 | -50 | -50 | -50 | -50 | -50 | -50 | -50 | -50 |
| (-) Δ Debt | -1.200 | 120 | 120 | 120 | 120 | 120 | 120 | 120 | 120 | 120 | 120 |
| Δ Net Debt | -1.200 | 120 | 120 | 120 | 120 | 120 | 120 | 120 | 120 | 120 | 120 |
| Net Debt | 1.200 | 1.080 | 960 | 840 | 720 | 600 | 480 | 360 | 240 | 120 | 0 |
| Alavancagem | 80% |  |  |  |  |  |  |  |  |  |  |
| Custo da Divida | 5,0% |  |  |  |  |  |  |  |  |  |  |
| TIR Real Desalavancada | 9% |  |  |  |  |  |  |  |  |  |  |
| TIR Real Alavancada | 11% |  |  |  |  |  |  |  |  |  |  |

No [Excel](https://veltp.sharepoint.com/:x:/s/VELTCompanies/EQE6RAMbJ0FEljpikiwCUiIB6Qdz3h1W_6Kf-Kv8hkKJbg?e=ol87rg), as planilhas estão está na aba “IRR Real de um Projeto”.

Com isso, chega-se a uma TIR desalavancada de 9% e alavancada de 11%, aproximadamente.

TIR Real de um Projeto e Spread vs NTN B

3

## Page 4

![Image block](doc:c6a77a4/tier:standard/page:4/block:1)

## Por fim, um breve resumo:

A TIR, ou Taxa Interna de Retorno, é a taxa de desconto utilizada para se trazer um projeto a valor presente de modo que o NPV do mesmo seja nulo;

Para que um projeto faça sentido sob a ótica do investidor, ele deve apresentar um valor presente líquido positivo com uma TIR que exceda a taxa de desconto (o custo de oportunidade em questão);

A TIR real é via de regra utilizada para projetos com fluxos de caixa previsíveis, no qual o investimento pode ser comparado a um título de renda fixa indexado à inflação.

## 3. O ERP (Equity Risk Premium) sobre a NTN-B Longa

Outro conceito interessante para empresas de Utilities e Infraestrutura é que, dada a previsibilidade de seus fluxos de caixa e o fato de serem, subsequentemente, “bond-like businesses”, uma métrica comumente visualizada é o **spread da TIR real com relação a uma NTN-B Longa** (ou seja, com vencimento a partir de, no mínimo, 2045).

Por definição, as NTN-Bs são os títulos do Tesouro Direto que pagam os juros reais ao investidor, ou seja, a taxa de juros descontada a inflação (mais em: [https://www.tesourodireto.com.br/titulos/precos-e-taxas.htm](https://www.tesourodireto.com.br/titulos/precos-e-taxas.htm)).

Na data em que este material foi escrito, os juros reais da NTN-B de duration (prazo médio do pagamento do título) mais longa estavam um **pouco acima de 6%.** Tendo isso em vista, um eventual investimento no projeto da Figura 3 (TIR Real de 12%) possuiria um spread de 6% contra a NTN-B longa, o que tende a ser um retorno atrativo diante de um patamar de risco reduzido (lembre-se de que o rendimento de um projeto sempre deve ser analisado em função de seus respectivos riscos. Dito isso, faz sentido que se compare um projeto de renováveis com uma NTN-B pela perspectiva de baixo risco. No entanto, tal

TIR Real de um Projeto e Spread vs NTN B

4

## Page 5

retorno não seria igualmente atrativo se resultasse de um business de complexidade operacional elevada).

## TESOURO IPCA com juros semestrais 2055

![Image block](doc:c6a77a4/tier:standard/page:5/block:3)

IPCA + 6,05%

O Spread contra a NTN-B longa possibilita uma boa visualização de risco x retorno de um investimento e, se analisado de forma histórica com relação à TIR de um ativo em específico, é um fator importante para uma eventual tomada de decisão de investimento.

![Image block](doc:c6a77a4/tier:standard/page:5/block:6)

## Por fim, um resumo dos últimos conceitos:

Para modelos de negócios com previsibilidade de fluxo de caixa, o spread da TIR Real contra uma NTN-B de longo prazo é uma boa métrica para se analisar a relação de risco x retorno do investimento.

Dito isso, o spread que se obtém de um investimento deve ser analisado em função da complexidade do business (quanto maior o risco de execução envolvido, maior deveria ser o spread exigido).

Dito isso, temos alguns **temas adicionais** que são tópicos de discussão para quem se aprofundar nos assuntos deste material:

**Diferenças entre TIR e NPV: como ponderar uma TIR alta vs um NPV reduzido e vice-versa?**

**R:** Investir em um projeto que possui uma TIR extremamente elevada pode não ser necessariamente o melhor investimento se estivermos diante de outro projeto com uma TIR um pouco menor, mas no qual é possível alocar muito mais capital, dado que o NPV do segundo será consideravelmente maior.

## Faz mais sentido construir um modelo em termos reais ou nominais?

**R:** Construir um modelo em termos reais é de certa forma arriscado por conta da dinâmica de depreciação, endividamento do ativo e outros elementos que, via de regra, são dados em termos nominais. Dito isso, é mais prudente construir um

TIR Real de um Projeto e Spread vs NTN B

5

## Page 6

modelo nominal e depois calcular as métricas em termos reais, descontando a taxa de inflação. Modelos em termos reais, por outro lado, são uma boa maneira de se obter uma visão preliminar, ainda que simplificada, a respeito do retorno de um ativo.

TIR Real de um Projeto e Spread vs NTN B

6
