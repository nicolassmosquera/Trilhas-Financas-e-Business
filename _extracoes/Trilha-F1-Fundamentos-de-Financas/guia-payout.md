---
slug: guia-payout
source: materials/raw/35_GUIA_ITA-Finance_Guia-Payout.pdf
pages: 8
extracted_pages: 1-8
extracted_with: MinerU 4.2.3 local (tier standard), outside build.js
quality: unchecked
---

## Page 1

📈

# Payout

## Sumário:

<u>1. Conceitos básicos</u>

<u>2. Conceitos para projetar os dividendos</u>

<u>3. Formas de cálculo</u>

<u>a. Payout ratio</u>

<u>b. Alavancagem Target</u>

<u>c. Caixa Mínimo</u>

<u>4. Resumo</u>

## 1. Conceitos básicos

Os dividendos representam uma parte do lucro de uma empresa que é distribuída aos acionistas de forma proporcional ao número de ações que cada investidor tem. Desse modo, esses pagamentos constituem uma parcela do retorno obtido ao investir em determinada empresa.

Na maioria dos casos, as empresas listadas na bolsa de valores devem, ao menos uma vez por ano, pagar dividendos aos seus acionistas de acordo com um percentual mínimo do lucro líquido estabelecido no seu estatuto. Apesar de a maioria das empresas definirem 25% do lucro líquido como o percentual mínimo obrigatório, a Lei das S/As determina que as companhias podem pagar como dividendos obrigatórios uma parcela inferior a 25% do lucro líquido desde que esse percentual menor esteja definido no seu estatuto (em caso de omissão por parte do estatuto, o dividendo mínimo será de 50% do lucro líquido).

Dito isso, por que vemos a maioria das empresas definindo 25% do lucro líquido como o percentual mínimo obrigatório? A Lei das S/As entrou em vigor em 1976 e definiu que as empresas que tinham o estatuto omisso e quisessem fazer uma distribuição de dividendos menor do que de 25% do lucro líquido deveriam convocar uma Assembleia Geral para votar. Caso a Assembleia votasse a favor, os

Payout

1

## Page 2

acionistas que discordaram da alteração do percentual mínimo teriam o direito de retirada (ou seja, esses investidores poderiam vender as suas ações de volta para a companhia se desejassem). Para evitar um desembolso de caixa, a maioria das empresas adotou os 25% do lucro líquido como o percentual mínimo obrigatório e esse percentual acabou se tornando padrão.

Ademais, vale ressaltar que, em alguns casos específicos, a companhia não precisa pagar o percentual mínimo estabelecido no estatuto: (i) em caso de insuficiência de lucros (quando a companhia reporta prejuízo) e (ii) quando os órgãos da administração entenderem que a distribuição do dividendo é incompatível com a situação financeira de empresa (nesse caso, os dividendos não distribuídos ficam em reserva especial e, se não forem absorvidos por prejuízos em exercícios subsequentes, serão pagos aos acionistas assim que a situação financeira da companhia permitir).

Por fim, cabe destacar que, na ótica do investor de equities, a distribuição de dividendos e a recompra de ações são formas equivalentes de a empresa remunerar o acionista.

## 2. Conceitos para projetar os dividendos

Primeiramente, é importante explicar como a rentabilidade (ROE) e o crescimento (g) de uma empresa afetam a sua capacidade de distribuir dividendos. De forma resumida (e até certo ponto intuitiva), para duas companhias com o mesmo g, a que for mais rentável vai poder distribuir um payout ratio ( = Dividendos / Lucro líquido) maior. Do mesmo modo, para duas companhias com o mesmo ROE, a que tiver menor perspectiva de crescimento para os anos subsequentes vai conseguir distribuir um payout ratio maior, dado que a sua necessidade de investir em crescimento vai ser menor. Para ilustrar esse ponto, segue a fórmula de Sustainable Growth Rate que, de maneira bastante simplificada, demonstra a relação entre ROE, crescimento e dividendos:

$$
1 - \text {Payout Ratio} = \frac {\text {Growth}}{\text {ROE}}
$$

$$
P a y o u t R a t i o = 1 - \frac {G r o w t h}{R O E}
$$

Payout

2

## Page 3

Um segundo conceito importante de entender é a relação entre (i) a geração de caixa operacional (”GCO”), (ii) a dívida líquida e (iii) os dividendos. Na construção do modelo, duas dessas variáveis são inputs e uma é, necessariamente, output. Normalmente, o FCO é input, uma vez que ele deriva das premissas operacionais do modelo (e.g., receita, margens, Capex, capital de giro etc.). Desse modo, precisamos estabilizar uma das outras duas variáveis (payout ratio ou índice de alavancangem target) para a variável restante ser um output (i.e., consequência das demais métricas).

## 3. Formas de cálculo

Feitas as considerações acima, nós entendemos que há 2 principais formas de projetar os dividendos nos nossos modelos: (a) como um % do lucro líquido do período (“Payout ratio”) ou (b) como um output para atingir uma alavancagem target (“Alavancagem Target”). Além disso, também é preciso (c) respeitar um parâmetro de caixa mínimo quando projetamos os dividendos (”Caixa Mínimo”). A seguir, vamos explicar como calcular e quando usar cada um desses formatos:

## a. Payout ratio

Esse approach é o mais “tradicional” para projetar os dividendos de curto prazo, dado que as empresas, na maioria dos casos, tem um target de payout de curto prazo e nós temos uma melhor visibilidade para esses anos.

Partindo dos conceitos explicados na seção 2, vamos trazer alguns cenários que buscam exemplificar diferentes situações de payout ratio (obs: todos esses cenários estão no [excel](https://veltp.sharepoint.com/:x:/s/VELTCompanies/EQE6RAMbJ0FEljpikiwCUiIB6Qdz3h1W_6Kf-Kv8hkKJbg?e=ol87rg) que consolida os exemplos).

**Cenário 1:** No primeiro cenário, vemos uma empresa com crescimento relativamente baixo e com uma boa rentabilidade, resultando em bons níveis de geração de caixa operacional e permitindo um payout ratio mais alto.

Payout

3

## Page 4

| Estrutura de capital | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Dívida Líquida | 1.000 | 983 | 959 | 1.058 | 1.157 | 1.263 |
| Dívida Líquida/EBITDA | 2,5x | 2,2x | 2,0x | 2,0x | 2,0x | 2,0x |
| Caixa | 700 | 717 | 741 | 642 | 543 | 437 |
| Dívida | 1.700 | 1.700 | 1.700 | 1.700 | 1.700 | 1.700 |

| Fluxo de caixa | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Lucro líquido |  | 185 | 210 | 238 | 258 | 280 |
| D&amp;A |  | 66 | 73 | 80 | 86 | 93 |
| Capex de manutenção |  | -66 | -73 | -80 | -86 | -93 |
| FCF antes de crescimento |  | 185 | 210 | 238 | 258 | 280 |
| Δ WK |  | -33 | -37 | -40 | -35 | -38 |
| Capex de expansão |  | -88 | -97 | -106 | -115 | -124 |
| FCF depois de crescimento |  | 63 | 77 | 91 | 108 | 118 |
| Dividendos |  | -46 | -53 | -191 | -207 | -224 |
| Payout |  | -25% | -25% | -80% | -80% | -80% |
| Δ Caixa líquido |  | 17 | 24 | -99 | -99 | -107 |
| Dados selecionados - DRE | 0 | 1 | 2 | 3 | 4 | 5 |
| Receita Líquida - % YoY |  | 10% | 10% | 10% | 8% | 8% |
| Margem EBITDA |  | 20% | 20% | 20% | 20% | 20% |

**Cenário 2:** Já nesse cenário, vemos uma empresa com os mesmo níveis de margem (EBITDA e líquida) que a empresa do Cenário 1, mas que está investindo mais em crescimento para os anos subsequentes (mais gastos com Capex). Desse modo, a sua capacidade de distribuir dividendos é menor.

Payout

4

## Page 5

| Estrutura de capital | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Dívida Líquida | 1.000 | 1.087 | 1.183 | 1.288 | 1.390 | 1.500 |
| Dívida Líquida/EBITDA | 2,5x | 2,4x | 2,2x | 2,1x | 2,0x | 2,0x |
| Caixa | 700 | 613 | 517 | 412 | 310 | 200 |
| Dívida | 1.700 | 1.700 | 1.700 | 1.700 | 1.700 | 1.700 |

| Fluxo de caixa | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Lucro líquido |  | 196 | 231 | 272 | 309 | 351 |
| D&amp;A |  | 69 | 79 | 91 | 102 | 114 |
| Capex de manutenção |  | -69 | -79 | -91 | -102 | -114 |
| FCF antes de crescimento |  | 196 | 231 | 272 | 309 | 351 |
| Δ WK |  | -50 | -58 | -66 | -61 | -68 |
| Capex de expansão |  | -184 | -212 | -243 | -273 | -305 |
| FCF depois de crescimento |  | -38 | -38 | -37 | -25 | -23 |
| Dividendos |  | -49 | -58 | -68 | -77 | -88 |
| Payout |  | -25% | -25% | -25% | -25% | -25% |
| Δ Caixa líquido |  | -87 | -96 | -105 | -102 | -110 |
| DRE | 0 | 1 | 2 | 3 | 4 | 5 |
| Receita Líquida - % YoY |  | 15% | 15% | 15% | 12% | 12% |
| Margem EBITDA |  | 20% | 20% | 20% | 20% | 20% |

Cenário 3: Por fim, trouxemos um cenário em que a companhia se encontra mais alavancada inicialmente e, apesar de apresentar crescimento moderado, boa rentabilidade e boa geração de caixa, a empresa precisa distribuir um payout ratio menor para desalavancar (considerando que a alavancagem ideial nesse caso é de 2,0x-2,5x).

Payout

5

## Page 6

| Estrutura de capital | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Dívida Líquida | 1.400 | 1.399 | 1.391 | 1.376 | 1.346 | 1.308 |
| Dívida Líquida/EBITDA | 3.5x | 3.2x | 2.9x | 2.6x | 2.3x | 2.1x |
| Caixa | 700 | 701 | 709 | 724 | 754 | 792 |
| Dívida | 2.100 | 2.100 | 2.100 | 2.100 | 2.100 | 2.100 |

| Fluxo de caixa | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Lucro líquido |  | 164 | 188 | 216 | 240 | 267 |
| D&amp;A |  | 66 | 73 | 80 | 86 | 93 |
| Capex de manutenção |  | -66 | -73 | -80 | -86 | -93 |
| FCF antes de crescimento |  | 164 | 188 | 216 | 240 | 267 |
| Δ WK |  | -33 | -37 | -40 | -35 | -38 |
| Capex de expansão |  | -88 | -97 | -106 | -115 | -124 |
| FCF depois de crescimento |  | 42 | 55 | 69 | 90 | 105 |
| Dividendos |  | -41 | -47 | -54 | -60 | -67 |
| Payout |  | -25% | -25% | -25% | -25% | -25% |
| Δ Caixa líquido |  | 1 | 8 | 15 | 30 | 38 |
| DRE | 0 | 1 | 2 | 3 | 4 | 5 |
| Receita Líquida - % YoY |  | 10% | 10% | 10% | 8% | 8% |
| Margem EBITDA |  | 20% | 20% | 20% | 20% | 20% |

## b. Alavancagem Target

Uma segunda maneira de projetar os dividendos para frente é em função de um índice financeiro target. Ao invés de calcular os pagamentos aos acionistas como um percentual do lucro líquido, o analista deve estimar qual é a alavancagem target (Dívida Líquida/EBITDA) da companhia para frente e projetar os dividendos como um output para alcançar esse índice financeiro (a partir de conversas com o management e de um entendimento “proprietário” de qual alavancagem faz sentido para o tipo de negócio da empresa).

Como mencionado no tópico de Payout Ratio, o payout é muito utilizado nas projeções curto prazo porque temos uma maior visibilidade para esses anos e as empresas costumam ter um target de payout ratio. No médio/longo prazo, no entanto, as métricas projetadas, incluindo Dívida Líquida / EBITDA, devem estabilizar. Desse modo, faz sentido projetar os dividendos em função de uma alavancagem target para períodos mais longos (projeção de dividendos no médio/longo prazo em função do payout ratio pode fazer com que a empresa acumule muito caixa ou fique extremamente alavancada nas nossas estimativas).

Payout

6

## Page 7

| Estrutura de capital | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Dívida Líquida | 1.000 | 1.100 | 1.210 | 1.331 | 1.437 | 1.552 |
| Dívida Líquida/EBITDA | 2.5x | 2.5x | 2.5x | 2.5x | 2.5x | 2.5x |
| Caixa | 700 | 600 | 490 | 369 | 263 | 148 |
| Dívida | 1.700 | 1.700 | 1.700 | 1.700 | 1.700 | 1.700 |

| Fluxo de caixa | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Lucro líquido |  | 185 | 206 | 228 | 247 | 269 |
| D&amp;A |  | 66 | 73 | 80 | 86 | 93 |
| Capex de manutenção |  | -66 | -73 | -80 | -86 | -93 |
| FCF antes de crescimento |  | 185 | 206 | 228 | 247 | 269 |
| Δ WK |  | -33 | -37 | -40 | -35 | -38 |
| Capex de expansão |  | -88 | -97 | -106 | -115 | -124 |
| FCF depois de crescimento |  | 63 | 72 | 82 | 97 | 106 |
| Dividendos |  | -163 | -182 | -203 | -203 | -221 |
| Payout |  | -88% | -89% | -89% | -82% | -82% |
| Δ Caixa líquido |  | -100 | -110 | -121 | -106 | -115 |

## c. Caixa Mínimo

Por fim, a projeção de dividendos também deve respeitar um parâmetro de caixa mínimo, que pode ser estabelecido pela empresa ou pelo analista. Como contexto, entendemos que há 2 principais formatos de caixa mínimo:

(i) O primeiro, em que as companhias apresentam descasamentos entre as entradas e as saídas de caixa durante os trimestres, de modo que elas podem precisar pagar os seus fornecedores antes de receberem o pagamento dos clientes, por exemplo. Por isso, é comum que as companhias estabeleçam um caixa mínimo obrigatório de acordo com as suas necessidades de caixa ao longo dos trimestres. Essa métrica varia muito de companhia para companhia e a única forma de obter uma estimativa que seja fiel à realidade da empresa é falando com management. Na prática, nós temos pouca visibilidade dessa dinâmica de caixa “intrasemestral” e as companhias nas quais investimos, em quase todos os casos, possuem uma posição de caixa relativamente confortável para arcar com as suas obrigações operacionais.

(ii) Já o segundo, de maneira geral, ocorre quando a companhia é intensiva em capital e, para continuar crescendo, precisa realizar sucessivos investimentos. Essa dinâmica, em um primeiro momento, consome bastante caixa e precisa ser compensada por um menor dispêndio de caixa em outras frentes (e.g., dividendos) e/ou aumento da dívida bruta. Nesse cenário, podemos definir um

Payout

7

## Page 8

caixa mínimo e, a partir daí, encontrar a dívida bruta (e.g., no modelo de Localiza, assumimos que o caixa tem que representar, no mínimo, 15% da dívida líquida e a dívida bruta é projetada em cima dessa premissa).

## 4. Resumo

![Image block](doc:a6169c8/tier:standard/page:8/block:3)

## Principais takeaways:

1 . É importante entender a dinâmica de rentabilidade e crescimento de uma companhia para conseguir estimar com mais precisão a sua capacidade de distribuir dividendos. Vale sempre ter em mente que, tudo o mais constante, Payout Ratio = 1- Growth/ROE [(mais informações no material sobre ROE e ROIC)](https://www.notion.so/1d740e8a40d841738b3989fc61a01ed4)

2 . Os dividendos podem ser projetados como um % do lucro líquido (payout ratio) ou como um output para alcançar uma alavancagem target. Via de regra, para projeções de curto prazo fazemos a partir de um payout ratio, enquanto para projeções de médio/longo prazo fazemos via alavancagem target.

3 . Independente da forma como projetamos, o analista também deve se atentar para que os dividendos respeitam um parâmetro de caixa mínimo.

Payout

8
