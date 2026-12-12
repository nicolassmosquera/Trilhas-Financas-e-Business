---
slug: guia-roe-roic
source: materials/raw/35_GUIA_ITA-Finance_ROE-e-ROIC.pdf
pages: 10
extracted_pages: 1-10
extracted_with: MinerU 4.2.3 local (tier standard), outside build.js
quality: unchecked
---

## Page 1

📈

# ROE e ROIC

## Sumário:

<u>1.</u> <strong><u>Introdução</u></strong>

2. **ROE** <strong><u>Return on Equity)</u></strong>

3. **ROIC** <strong><u>Return on Invested Capital)</u></strong>

<u>4. Resumo</u>

<u>5. Tópicos Adicionais de Discussão</u>

## 1. Introdução

Ao se analisar uma empresa, existem inúmeros indicadores que são boas referências para a realização de estudos comparativos entre companhias e até setores distintos, sejam eles de liquidez, solvência, operacionais ou financeiros. Tais métricas são importantes por permitirem que decisões de investimento tenham mais embasamento e por conferirem um grau de granularidade maior à atividade de análise de empresas. Eventualmente, como vocês verão na montagem de modelos, alguns indicadores servem como inputs para extrapolarmos projeções futuras, como no caso de uma margem ou de um indicador de capital de giro.

Neste material, focamos em dois indicadores financeiros: **o ROE (Return on Equity) e o ROIC (Return on Invested Capital).**

ROE e ROIC

1

## Page 2

![Image block](doc:8b149c6/tier:standard/page:2/block:1)

Antes da leitura, vale que se exponham alguns conceitos iniciais:

O ROE e o ROIC são métricas que refletem a capacidade de uma empresa gerar resultado a partir de uma determinada base de ativos.

Ambas são métricas de retorno, mas note que são calculadas de forma completamente distinta da [TIR](https://www.notion.so/9a0d2e4cb1204c2193ae8ab5cd986d33), sendo esta a taxa a partir da qual um projeto se torna economicante viável.

Tudo o mais constante, uma empresa que gera mais resultado com menos capital possui um ROE/ROIC maior e, por conseguinte, tende a valer mais, seja por crescer mais investindo menos, seja por conseguir gerar caixa, reinvestí-lo, distribuir proventos etc.

ROE e ROIC maiores do que o custo de capital de uma companhia tendem a ser um bom sinal no que diz respeito à existência de diferenciais competitivos.

Por fim, vale se ter em mente que o ROE e o ROIC refletem as características de um business em um determinado instante no tempo, sendo assim “fotografias” da operação da companhia em certo momento. Dito isso, ter uma opinião sobre a capacidade de a empresa sustentar (ou melhorar) o patamar de rentabilidade ao longo do tempo pode, dependendo do caso, ser uma parte relevante do processo de análise de uma empresa. Tal ponto é importante, por exemplo, para entender se uma empresa que apresentou um ROIC elevado a partir de uma certa base de ativos consegue manter o mesmo nível de retorno para projetos incrementais (ROIC Marginal).

## 2. ROE (Return on Equity)

O ROE (em português, Retorno sobre Patrimônio Líquido ou Retorno sobre Capital Próprio) é uma métrica de performance financeira que deriva do **lucro líquido dividido pelo patrimônio líquido** de uma empresa. É um bom indicador de rentabilidade com relação ao capital proprietário da companhia. Quanto mais alto o ROE, maior é a conversão do financiamento via equity em lucro líquido. Ainda,

ROE e ROIC

2

## Page 3

de maneira mais simples, o ROE nos mostra o retorno em lucro líquido para cada R\$ 1,00 aportado na companhia.

**Figura 1 - Fórmula do ROE**

$$
R O E = \frac {L u c r o L í q u i d o}{P a t r i m ô n i o L í q u i d o}
$$

Vale destacar, no entanto, que o ROE: poderá variar consideravelmente em indústrias diferentes, pois, como tem o lucro líquido como numerador, leva em conta vários fatores, como todos os custos e despesas de uma empresa, além de tributos e do seu respectivo resultado financeiro.

No sentido do exposto acima e a título de exemplo, o ROE é uma métrica muito relevante para análise de rentabilidade de bancos por dois principais motivos: (i) métricas operacionais tradicionais (como EBITDA, capital empregado, dívida líquida) não se aplicam para empresas financeiras, e principalmente (ii) porque em um banco praticamente toda a operação é derivada do capital aportado pelos acionistas, dados os requerimentos de Basileia (regulação específica do setor bancário), a partir do qual a instituição se alavanca para realizar as suas operações.

Figura 2 - ROE de empresas do Portfólio

| ROE | 2017 | 2018 | 2019 | 2020 | 2021 |
| --- | --- | --- | --- | --- | --- |
| Itaú | 21% | 20% | 22% | 14% | 19% |
| BTG | 16% | 15% | 19% | 17% | 20% |
| Natura | 37% | 29% | 24% | 1% | 0% |
| Ambev | 28% | 25% | 20% | 15% | 14% |

Embora o ROE nos dê uma visibilidade pura dos resultados de uma companhia com base no bottom line da DRE, devemos ter em mente que o indicador depende

ROE e ROIC

3

## Page 4

(i) das margens do negócio; (ii) da necessidade de capital da operação (quanto mais ativos forem necessários para uma operação rodar, menor o ROE) e (iii) da estrutura de capital e do custo da dívida (mais detalhes abaixo). Desse modo, uma boa forma de entender a decomposição é por meio da **Análise Dupont,** que quebra o indicador em **rentabilidade** (margem líquida), **eficiência operacional** (giro dos ativos) e **alavancagem** (multiplicador do patrimônio líquido).

Vale lembrar que:

Margem Líquida = Lucro Líquido / Receita Líquida

Giro dos Ativos = Receita Líquida / Ativos Totais

Multiplicador do PL = Ativos Totais / Patrimônio Líquido

$$
R O E = \frac {\text {Lucro Líquido}}{\text {Receita Líquida}} \times \frac {\text {Receita Líquida}}{\text {Ativos Totais}} \times \frac {\text {Ativos Totais}}{\text {Patrimônio Líquido}}
$$

| ROE - Dupont | 2017 | 2018 | 2019 | 2020 | 2021 |
| --- | --- | --- | --- | --- | --- |
| Margem Líquida | 27% | 26% | 22% | 17% | 15% |
| Giro dos Ativos | 0,56 | 0,54 | 0,51 | 0,47 | 0,53 |
| Mult. PL | 1,88 | 1,67 | 1,66 | 1,70 | 1,68 |
| Ambev ROE | 28% | 25% | 20% | 15% | 14% |

No caso da Ambev, por exemplo, temos que o ROE da companhia decresceu ao longo dos últimos anos, principalmente, por uma redução em sua rentabilidade, enquanto a alavancagem reduziu levemente e a eficiência operacional se manteve constante.

ROE e ROIC

4

## Page 5

![Image block](doc:8b149c6/tier:standard/page:5/block:1)

Por fim, um resumo dos principais takeaways:

**O ROE (dado pela divisão entre o Lucro Líquido e o Patrimônio Líquido de uma empresa) é uma métrica bem útil para se avaliar o retorno da operação em relação ao capital proprietário alocado na companhia;**

O ROE é um bom indicador para avaliar a rentabilidade pura de empresas alavancadas, como no caso de bancos e seguradoras;

**Uma maneira comumente utilizada de se entender o que afeta o ROE de uma empresa é por meio da Análise Dupont**, que decompõe a métrica em função de três principais fatores: a margem líquida (rentabilidade), o giro dos ativos (eficiência operacional) e o multiplicador do patrimônio líquido (ativos/PL).

## 3. ROIC (Return on Invested Capital)

Outra métrica muito utilizada em nosso dia dia é o **ROIC** (em português, Retorno sobre Capital Investido), resultado da divisão entre o **NOPAT** (net operating profit after taxes) **e o Capital Investido** de uma companhia. Vale lembrar que: NOPAT = EBIT \* (1-t).

## Figura 5 - Fórmula do ROIC

$$
R O I C = \frac {N O P A T}{C a p i t a l I n v e s t i d o}
$$

O ROIC é utilizado, sobretudo, para mensurar a **eficiência operacional** de uma companhia, pois confere ao analista uma boa noção sobre a capacidade de geração de valor **do negócio** em comparação ao custo de capital, como veremos adiante (já o ROE traz a geração de valor **para o acionista**).

No que diz respeito ao cálculo do ROIC, devem-se ter algumas ideias em mente:

ROE e ROIC

5

## Page 6

1) O **NOPAT** envolve os rendimentos de uma empresa antes de quaisquer receitas ou despesas relacionadas a financiamento, ou em outras palavras, desconsidera alavancagem financeira (o que, consequentemente, já o torna inválido para análise de bancos, por exemplo). Dito isso, o NOPAT será o mesmo independente da estrutura de capital da companhia em questão, o que atribui um aspecto importante de comparabilidade para o indicador. Tal métrica é calculada a partir do EBIT, multiplicado pelo complemento da alíquota da companhia (dessa forma, analisa a operação de um determinado player sem que se considere a sua alavancagem financeira).

$$
N O P A T = E B I T \times (1 - t)
$$

2) O **Capital Investido**, por definição, envolve todos os proceeds necessários para que uma companhia consiga rodar a sua operação (fundamentalmente, imobilizado e capital de giro).

3) O **ROIC** nos permite avaliar se o economics de uma operação é suficiente para remunerar o capital total investido, seja via dívida, seja via equity.

4) Deve se ter em mente que, para fins de análise, existem diferenças significativas na forma com que se calcula e se interpreta o ROIC, principalmente no que diz respeito ao ágio decorrente de aquisições realizadas por uma determinada companhia ao longo do tempo.

Nesse tópico, vale comentar: a importância em excluir o ágio e itens não recorrentes de aquisições reside no fato de que, quando uma empresa realiza expansão inorgânica, a adquirida entra na base de capital sem nenhum ajuste. Dito isso, passa a se considerar um prêmio pago na aquisição, sendo que este não é um capital empregado de natureza operacional.

Sendo assim, quando se olha o ROIC de uma companhia, deve-se, geralmente, excluir o ágio do indicador.

Existe, contudo, uma exceção: quando o M&A é uma forma recorrente e constante que uma companhia utiliza para crescer e gerar valor incremental (como no caso do Grupo GPS, por exemplo). Neste caso, o capital alocado para aquisições é uma parte intrínseca do capital empregado da companhia e deve ser levado em conta .

ROE e ROIC

6

## Page 7

| Ratios | 2018 | 2019 | 2020 | 2021 | 2022E | 2023E | 2024E | 2025E | 2026E |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Average Employed Capital | 1.193 | 1.383 | 2.171 | 2.363 | 3.220 | 3.802 | 4.409 | 5.220 | 6.075 |
| Average Emp. Capital (ex-Intangibles) | 357 | 437 | 721 | 774 | 1.055 | 1.161 | 1.284 | 1.589 | 1.937 |
| Average Net Debt | 240 | 362 | 613 | 330 | 513 | 691 | 848 | 1.117 | 1.328 |
| Average Cash | 542 | 642 | 834 | 1.203 | 1.426 | 1.179 | 1.183 | 1.553 | 1.342 |
| Average Debt | 781 | 1.004 | 1.447 | 1.533 | 1.939 | 1.870 | 2.030 | 2.670 | 2.670 |
| Average M&amp;A Payments | 232 | 254 | 467 | 178 | 267 | 267 | 267 | 267 | 267 |
| Average Book | 599 | 738 | 739 | 1.599 | 2.379 | 2.718 | 3.168 | 3.710 | 4.354 |
| Average Shares Outstanding | 577 | 577 | 577 | 631 | 669 | 670 | 670 | 670 | 670 |
| LTM ROIC | 17,9% | 18,8% | 16,4% | 18,1% | 18,4% | 19,0% | 19,9% | 20,2% | 20,5% |
| LTM ROIC (ex-Intangibles) | 59,9% | 59,5% | 49,4% | 55,2% | 56,1% | 62,1% | 68,2% | 66,3% | 64,3% |
| LTM ROE | 31,2% | 31,0% | 44,1% | 25,0% | 20,2% | 20,4% | 22,0% | 22,1% | 22,5% |

Diferença entre ROIC com e sem itens intangíveis de aquisições - Excel no modelo do Grupo GPS

5) Quando o ROIC de uma companhia excede seu custo de capital, a companhia **gera valor para a sua base de stakeholders**, pois gera um retorno superior ao seu custo de oportunidade. No caso contrário, a companhia acaba destruindo valor.

6) Vale considerar, no entanto, que uma empresa em estágios iniciais de crescimento (ou no começo de novos ciclos de investimento, como no caso de muitas companhias de Utilities e de setores que exigem alta intensidade de capital) não apresentará necessariamente um ROIC alto, pois grande parte de seus gastos podem se concentrar em um OpEx necessário para expandir, o que pode “poluir” suas respectivas métricas de rentabilidade. Nessas situações, vale considerar o ROIC que se normalizar passado tal ciclo de investimento no médio/longo prazo, a depender do business e da duração do ciclo de investimento.

## 4. Resumo

ROE e ROIC

7

## Page 8

![Image block](doc:8b149c6/tier:standard/page:8/block:1)

Por fim, um resumo dos principais takeaways:

**O ROIC (resultado da divisão entre NOPAT e Capital Investido) é uma métrica muito útil para se analisar a eficiência operacional e a qualidade da alocação de capital de uma companhia**

Quando incluímos o ágio no cálculo do ROIC, calculamos o retorno da companhia considerando prêmios pagos em aquisições feitas ao longo do tempo. O ROIC sem o ágio é um indicador que mensura estritamente o nível de eficiência operacional.

Sempre que utilizarmos o ROIC, devemos olhá-lo contra o custo de capital da companhia, pois assim sabemos se a empresa gera ou destrói valor com as suas operações.

Businesses que possuem intensidade de capital, ou seja, um Capex elevado ao longo do tempo, podem apresentar um ROIC reduzido, principalmente em ciclos iniciais de investimento. No entanto, (i) deve-se olhar o ROIC de médio e longo prazo para esse tipo de ativo e (ii) se a companhia tem frequentemente reinvestido o capital em novos projetos, o ROIC deve ser olhado com cautela.

## 5. Tópicos Adicionais de Discussão

Separamos, por fim, alguns tópicos adicionais nos quais é válido o aprofundamento após um bom entendimento dos conceitos iniciais referentes ao ROE e ao ROIC. Um deles é a **conciliação do ROIC ao ROE,** dada pela fórmula: ROE = (ROIC - (Kd after tax \* Alavancagem)) / (1-Alavancagem)).

A relação exposta nos mostra que, para uma companhia que possua um ROIC superior ao custo da dívida após impostos, aumentar o nível de alavancagem (contrair mais dívida) aumenta o ROE para o acionista, e vice-versa. No entanto, tal fato não leva as empresas a se alavancarem necessariamente, dado que **o ROE e o ROIC são medidas de retorno, e não de risco.**

Em outras palavras, uma alavancagem acima de um determinado patamar pode aumentar a perspectiva de risco do business tanto para o credor quanto para o

ROE e ROIC

8

## Page 9

## acionista.

Do lado do credor, em uma empresa muito alavancada, ele passa a estar exposto a um risco cada vez maior, visto que a chance de o EBIT cair e passar a não ser suficiente para arcar com as despesas financeiras e/ou de o caixa para suprir os pagamentos de principal se torna bem maior.

Já para o acionista, em empresas alavancadas, pequenas variações no resultado operacional se transformam em variações significativas no lucro líquido e na geração de caixa, de forma que o risco do investimento aumenta consideravelmente.

Além disso, vale ter em mente que existem cenários nos quais o crescimento pode ser promotor ou detrator do ROE, ou seja, gerar ou destruir valor (caso queira aprofundar no tema, a [tabela](https://veltp.sharepoint.com/:x:/s/VELTCompanies/EQE6RAMbJ0FEljpikiwCUiIB6Qdz3h1W_6Kf-Kv8hkKJbg?e=ol87rg) está na aba ROE e ROIC).

<table><tr><td colspan="2">ROIC x ROE Localiza</td></tr><tr><td>Employed Capital</td><td>30.542</td></tr><tr><td>NOPAT</td><td>4.320</td></tr><tr><td>ROIC</td><td>14,1%</td></tr><tr><td>Kd (after taxes)</td><td>9%</td></tr><tr><td>Alavancagem</td><td>58%</td></tr><tr><td>DL</td><td>16.616</td></tr><tr><td>PL</td><td>11.947</td></tr><tr><td>ROE</td><td>21,3%</td></tr></table>

No [Excel](https://veltp.sharepoint.com/:x:/s/VELTCompanies/EQE6RAMbJ0FEljpikiwCUiIB6Qdz3h1W_6Kf-Kv8hkKJbg?e=ol87rg), está na aba ROE e ROIC.

## Outros tópicos:

**Relação entre ROE e taxa de crescimento sustentável** [(também abordada no material sobre payout)](https://www.notion.so/557da244f4934418b97c05e07202e7f7): uma outra forma de se analisar o ROE advém da relação entre o indicador, a taxa de crescimento sustentável e a taxa de retenção da companhia (parte do lucro líquido que não é distribuída aos acionistas na forma de proventos).

De acordo com Aswath Damodaran, professor da New York University e uma das maiores referências no tema de avaliação de empresas, é possível descrever a

ROE e ROIC

9

## Page 10

[taxa de crescimento sustentável](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/growth.htm) (taxa em que a empresa consegue crescer sem a necessidade de contrair mais dívida) de uma companhia pela seguinte fórmula:

$$
g = R O E \times b
$$

Note que: b = taxa de retenção ou de reinvestimento, dada por (1 - payout), em que payout é a porção do lucro líquido distribuída aos acionistas na forma de dividendos e afins.

O maior insight dessa fórmula é o fato de colocar de maneira objetiva a vantagem de uma companhia com ROE elevado, que reside no fato de conseguir crescer sustentavelmente com o mesmo nível de devolução de capital ao acionista

**Relação entre ROIC, ROIC Marginal e Custo de Capital: quando crescer e alocar capital gera ou destrói valor?**

Tendo em vista outros conceitos mais granulares e aplicações práticas do ROIC, tem-se como recomendação de leitura o paper [“Calculating ROIC”](https://research-doc.credit-suisse.com/docView?language=ENG&format=PDF&sourceid=csplusresearchcp&document_id=806230540&serialid=dBve3cH%2BHSFm1zoXnWVgkwZUHD2g0c1RqyUyHTE3o%2BM%3D&cspId=null), do Michael Mauboussin.

ROE e ROIC

10
