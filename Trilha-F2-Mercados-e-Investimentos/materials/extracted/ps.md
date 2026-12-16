---
slug: ps
source: materials/raw/65_APOSTILA-HERDADO-F1_ITA-Finance_Material-de-Estudo-PS-2025-1.pdf
pages: 17
extracted_pages: 1-17
extracted_with: MinerU 4.2.3 local (tier standard), outside build.js
quality: unchecked
---

## Page 1

TA Finance

Instituto Tecnológico de Aeronáutica – ITA

ITA Finance

Material de estudo

Autor:

Dog - T26

Março de 2025

## Page 2

## Contents

- 1 Considerações 2
- 2 Macroeconomia 2
- 2.1 Taxa de juros e inflação 2
- 2.1.1 Taxa de juros nominal 2
- 2.1.2 Inflação 2
- 2.1.3 Taxa de juros real 2
- 2.2 BC e política monetária 4
- 2.3 Indicadores macroeconômicos 6
- 3 Renda fixa 7
- 3.1 Tipos de indexação 8
- 3.1.1 Prefixado 8
- 3.1.2 Pós-fixado 8
- 3.1.3 Indexado à inflação 8
- 3.2 Mercado secundário 8
- 3.3 Marcação a mercado e na curva 9
- 3.4 Taxa livre de risco 9
- 3.5 Tipos de títulos 10
- 3.5.1 Títulos do Tesouro Direto 10
- 3.5.2 Títulos Bancários 10
- 3.5.3 Títulos Privados 11
- 3.6 Pagamento de cupom 12
- 4 Renda variável 13
- 4.1 Ações 13
- 4.1.1 Overview geral 13
- 4.1.2 Entendendo a empresa: contabilidade 14
- 4.1.3 Indicadores e múltiplos 14
- 4.2 Outras estruturas 15
- 4.2.1 FIIs 15
- 4.2.2 BDRs 16
- 5 Derivativos e contratos 16
- 5.0.1 Opções 16

1

## Page 3

## 1 Considerações

## 2 Macroeconomia

## 2.1 Taxa de juros e inflação

## 2.1.1 Taxa de juros nominal

Também conhecido como taxa de juros nominal, é a taxa aplicada sobre uma d´ıvida ou empréstimo. Geralmente está impl´ıcito que se trata de uma taxa composta. Por exemplo, se você contrai uma d´ıvida de 1000 R\$ com taxa de 8% a.a. (ao ano), por 3 anos, você pagará, 3 anos depois, $1000 * 1,08^3 \approx 1000 * 1,26 = 1260 \text{ R}$

A principal taxa de juros do Brasil é a taxa Selic, que é definida pelo Banco Central (BC) e é utilizada por todo o Brasil como referência.

Outra taxa muito importante é o CDI, que costuma ser 0,1% a.a. menor que a taxa Selic e é utilizada por bancos nas suas operações (veremos depois o porquê da importância dessa taxa).

Por exemplo, você pode investir o seu dinheiro no Tesouro Direto (TD). Isso é basicamente emprestar o dinheiro para o governo, que oferece alguns t´ıtulos com a remuneração da taxa Selic em troca de você emprestar o seu dinheiro.

## 2.1.2 Inflação

Popularmente, a inflação é conhecida como o aumento de preços e, assim, podemos pensar na inflação como a desvalorização do nosso dinheiro.

Para medir quanto o nosso dinheiro desvalorizou, pense, por exemplo, que você comprava uma certa quantidade de um produto com 100 R\$. Agora, com uma inflação de 10%, você consegue comprar menos desse produto. E qual é a quantidade que você consegue comprar agora em função da anterior? Agora, com 100 R\$, você consegue comprar apenas 100 R\$ / 110 R\$ da quantidade anterior. Isto é, de modo geral, novo valor do seu dinheiro $1/(1+infla\zeta\tilde{a}o$ no per´ıodo) do original.

A principal medida de inflação usada no Brasil é o IPCA, que é medido pelo IBGE. O BC tem como mandato o controle da inflação e ele define a taxa Selic para controlar o aumento de preços. E qual é a relação entre a taxa Selic e o IPCA? Não há uma relação exata, apenas teorias que tentam explicar como a taxa de juros interfere na inflação. Na subseção de macroeconomia, iremos entrar em mais detalhes sobre essa relação, que é muito importante.

Por fim, note que a inflação se refere a diferença de n´ıvel. Então, uma inflação caindo não quer dizer que os preços estão caindo. Na realidade, quer dizer que os preços estão aumentando a uma taxa menor. Isso também quer dizer que, após um per´ıodo muito inflacionário, um estrago já foi feito, mesmo que a inflação posterior esteja eventualmente controlada.

## 2.1.3 Taxa de juros real

Taxa de juros real nada mais é que a taxa de juros nominal descontada pela inflação. Isso é um conceito fundamental e é utilizado recorrentemente ao avaliar opções de investimento, pois representa o ganho verdadeiro dos investimentos.

2

## Page 4

Por exemplo, digamos que você um t´ıtulo que te remunera 40% a.a., o que pode parecer bem rentável, afinal você quase dobra o seu dinheiro em 2 anos. Mas, se a inflação no per´ıodo for de 50% a.a., você efetivamente perdeu poder de compra.

A taxa de juros real de um investimento se dá por

$$
j u r o s \text {real} = (1 + j u r o s \text {nominal}) / (1 + I P C A) - 1
$$

Veja que

## juros real $\neq$ juros nominal - IPCA

A conta acima geralmente é feita como aproximação, mas tecnicamente está errada. Geralmente fazemos a conta do ganho real utilizando taxas anualizadas, mas podemos pensar dessa forma no rendimento acumulado de um investimento:

$$
1 + j u r o s \text {real} = (1 + j u r o s \text {nominal}) / (1 + I P C A)
$$

$$
(1 + j u r o s r e a l) ^ {n} = (1 + j u r o s n o m i n a l) ^ {n} / (1 + I P C A) ^ {n}
$$

$$
1 + \text {rentabilidade real} = (1 + \text {rentabilidade nominal}) / (1 + \text {IPCA acumulado})
$$

$$
\text {rentabilidade real} = (1 + \text {rentabilidade nominal}) / (1 + I P C A \text {acumulado}) - 1
$$

![Chart block](doc:f8b0216/tier:standard/page:4/block:11)

Figure 1: Rentabilidade acumulada da inflação (IPCA) e da taxa básica de juros (taxa Selic) ao longo dos anos.

No gráfico acima, observe que a inflação tem um efeito significativo na rentabilidade:

$$
(1 + \text {rentabilidade nominal}) = 1 + 8834, 87\% \approx 89, 34
$$

$$
(1 + I P C A \text {acumulado}) = 1 + 735, 96\% \approx 8, 35
$$

$$
\text {rentabilidade real} = (1 + \text {rentabilidade nominal}) / (1 + I P C A \text {acumulado}) - 1
$$

$$
rentabilidade real \approx 89, 34 / 8, 35 - 1 = 969\%
$$

3

## Page 5

## 2.2 BC e pol´ıtica monetária

Vimos acima que, no Brasil, os principais indicadores de juros são a taxa Selic e o CDI e o principal de inflação é o IPCA.

Para controlar a inflação, o BC usa a pol´ıtica monetária, que consiste em um conjunto de ações que visam afetar o custo do dinheiro (taxas de juros) e a quantidade de dinheiro (condições de liquidez) na economia. E o principal instrumento da pol´ıtica monetária é a taxa Selic.

Tipicamente Bancos Centrais aumentam os juros quando a inflação está alta ou acelerando para tentar conter esse avanço. Esse aumento de juros também acaba desacelerando a economia.

Quando a inflação volta a dar sinais de desaceleração ou encontra-se em patamares confortáveis, eles tendem a diminuir os juros, o que acaba promovendo a atividade econômica.

E qual é o racional por trás dessa teoria econômica que é amplamente aceita? Existem várias canais de transmissão que fazem com que a taxa Selic influencie a inflação e a atividade econômica (tenha em mente que, por questão de oferta e demanda, um ambiente com consumo e atividade econômica mais fortes promove um ambiente mais inflacionário. O contrário também vale: um consumo menor e desaquecimento da economia promovem um ambiente menos inflacionário):

• Canal do investimento e consumo: lembre que a taxa Selic é referência para todas as outras taxas da economia. Quando ela aumenta - e, consequentemente, os juros reais aumentam -, o rendimento dos investimentos de renda fixa, como CDBs e poupança, aumentam.

Do lado das pessoas, isso desestimula o consumo, afinal vale mais a pena poupar o seu dinheiro, o que controla o aumento de preços do mercado. Por exemplo, se a poupança está rendendo 1% a.a., de repente não vale a pena investir esse dinheiro. Agora, se a poupança está rendendo 10% a.a., talvez o consumidor decida investir em vez de gastar.

Do lado das empresas, investir no negócio ou criar novos empreendimentos fica menos atrativo. Isso desestimula a criação de novos empregos e o aumento dos salários, o que contribui para o controle dos preços.

![Image block](doc:f8b0216/tier:standard/page:5/block:10)

Figure 2:

• Canal do crédito: quando os juros estão altos, o crédito fica mais caro. Do lado das pessoas, tanto d´ıvidas novas quanto algumas d´ıvidas atuais ficam mais dif´ıceis de pagar. Esse cenário desestimula o consumo e, de modo mais geral, elas possuem menos poder de compra, promovendo o controle de gastos das fam´ılias. Por questão de oferta e demanda, é natural que isso controle o aumento de preços do mercado.

4

## Page 6

Do lado das empresas, similarmente, há maior dificuldade de pagar as suas contas, afinal elas são endividadas, podendo até levar a falências, o que diminui as contratações e promove demissão de funcionários. Nesse cenário, as pessoas possuem menos renda e sentem necessidade de poupar mais/controlar os gastos, tanto por mais pessoas desempregadas quanto por salários menores devido à maior competitividade pelos empregos.

![Image block](doc:f8b0216/tier:standard/page:6/block:2)

Figure 3:

• Canal do câmbio: o capital estrangeiro olha de perto a taxa de juros no Brasil, em especial a taxa de juros real. Quando os juros aumentam, há um grande fluxo estrangeiro que busca aplicar nesses juros reais. Com esse maior interesse por converter dólar em real, o real valoriza, ou seja, o câmbio cai, o que diminui o preço dos produtos importados.

![Image block](doc:f8b0216/tier:standard/page:6/block:5)

Figure 4:

• Canal das expectativas: existe um fenômeno que é importante de entender, que é a expectativa das fam´ılias e das empresas e como eles reagem a essas expectativas. Por exemplo, imagine que você está vendo os preços aumentarem e está com receio da inflação. Uma reação natural é você acelerar a compra de produtos por medo do seu dinheiro estar desvalorizando rápido demais. Essa demanda adicional contribui para o aumento de preços. Em outras palavras, o medo da inflação contribui para o aumento da própria inflação.

Por outro lado, se você entende que a pol´ıtica monetária irá controlar a inflação, você está menos preocupado em estocar a sua prateleira.

Nesse contexto, o aumento da taxa Selic também serve para ancorar as expectativas das empresas e das pessoas.

5

## Page 7

![Image block](doc:f8b0216/tier:standard/page:7/block:1)

Figure 5:

• Canal da riqueza: outro fator relevante é que o valor dos ativos diminuem em um ambiente de juros altos. Se as pessoas entendem que possuem menos riqueza, é natural que elas estejam mais receosas e poupem mais, o que desincentiva a inflação descontrolada.

Por exemplo, imagine que você adquiriu uma casa e você consegue alugar ela por 2000 R\$ ou que você investiu em um t´ıtulo de renda fixa com taxa contratada de 6% a.a.

Se agora a taxa Selic está em 14% a.a., esses ativos que você possui parecem menos atrativos e, se você quisesse se livrar deles, outra pessoa aceitaria por um preço bem menor.

![Image block](doc:f8b0216/tier:standard/page:7/block:6)

Figure 6:

Em resumo, há vários mecanismos de transmissão da pol´ıtica monetária. De modo geral, o aumento dos juros tendem a diminuir a inflação e a diminuição dos juros tende a aquecer a economia e a dar mais espaço para a inflação.

## 2.3 Indicadores macroeconômicos

O mercado e o BC acompanham de perto variáveis macroeconômicas para avaliar as condições da economia e tentar entender como será o andamento da pol´ıtica monetária.

De maneira geral, as variáveis se influenciam. Por exemplo, juros baixos promovem o consumo, que traz pressões inflacionárias e assim por diante...

As duas mais importantes são os juros e a inflação, mas há outras relevantes:

• PIB (Produto Interno Bruto): é uma variável que tenta medir, em único indicador, o total de riqueza produzida pela economia em um intervalo de tempo. E um ´ indicador importante e usado para avaliar se a economia está saudável e crescendo ou entrando em recessão.

6

## Page 8

• Poupança: é uma variável que mede o n´ıvel de poupança das fam´ılias. Por exemplo, um n´ıvel alto de poupança pode indicar que a pol´ıtica monetária surtirá menos efeito na inflação.

• Consumo: é uma variável que compõe uma fração relevante do PIB. Por exemplo, o consumo representa cerca de 70% do PIB americano. Um alto consumo pode indicar pressões inflacionárias, enquanto um baixo consumo pode indicar desaceleração econômica.

• Desemprego: junto com a inflação, faz parte das variáveis que mais surtem efeito no bem-estar social. Por exemplo, um alto desemprego pode indicar que uma recessão forte está chegando.

## 3 Renda fixa

Quando investimos em renda fixa, estamos adquirindo um t´ıtulo, emitido por algum agente que busca captar dinheiro, por um certo valor. Em troca do capital dado por você ao adquirir o t´ıtulo, o agente te remunera a uma taxa, que pode ser flutuante ou não, previamente combinada. No vencimento do t´ıtulo, o agente (devedor) devolve o principal e todos os juros acumulados a você (credor). Esse processo pode ser simbolizado pela figura abaixo.

![Image block](doc:f8b0216/tier:standard/page:8/block:6)

Figure 7: Exemplo dos fluxos envolvidos em um t´ıtulo de renda fixa cuja taxa é a Selic.

Esse t´ıtulo representa a obrigação do devedor pagar o principal e os juros no vencimento e, por isso, possui um valor justo. Dizemos que esse tipo de t´ıtulo possui taxa contratada - diferente de, por exemplo, ações -.

O interessante dessa titularização do empréstimo é que os t´ıtulos podem ser adquiridos e depois negociados com terceiros, sem necessidade da presença do emissor durante a negociação. Isso tem implicações importantes, que veremos mais adiante.

Como também veremos depois, o pagamento dos juros ao credor podem ser feitos em diferentes momentos, em vez de sua totalidade no vencimento.

Além disso, esses t´ıtulos são tributados, exceto por alguns casos de isenção, seguindo a tabela abaixo

7

## Page 9

![Image block](doc:f8b0216/tier:standard/page:9/block:1)

Figure 8: Tabela regressiva de IR da renda fixa.

## 3.1 Tipos de indexação

De modo geral, existem 3 tipos de taxas - prefixado, pós-fixado e indexado à inflação - e os t´ıtulos emitidos costumam ter taxas que são alguma combinação desses 3 tipos.

## 3.1.1 Prefixado

E o tipo de indexação mais simples: a taxa contratada é não flutuante. Por exemplo, 12% ´ a.a.

## 3.1.2 Pós-fixado

A taxa contratada é indexada a uma taxa flutuante. Nesse caso, costumam ser indexadas à taxa Selic ou ao CDI. Por exemplo, 102% do CDI.

## 3.1.3 Indexado à inflação

A taxa contratada é indexada a uma taxa flutuante. Nesse caso, costumam indexadas ao IPCA - e, normalmente, com uma taxa prefixada -. Por exemplo, IPCA + 6% a.a.

## 3.2 Mercado secundário

Como vimos mais acima, esses empréstimos são titularizados e, assim, podem ser negociados com terceiros sem a necessidade da presença do emissor durante a negociação. Dizemos que esses t´ıtulos são negociados no mercado secundário e, por isso, há uma precificação desse t´ıtulo no mercado. Veja que, dependendo do preço que o t´ıtulo foi adquirido, a sua remuneração final pode ser diferente da taxa do t´ıtulo.

Há diferentes motivos pelos quais um t´ıtulo pode ser negociado ou abaixo ou acima do preço que foi emitido, como uma dúvida dos investidores que o devedor vai pagar ou necessidade de um credor vender o t´ıtulo antecipadamente.

8

## Page 10

## 3.3 Marcação a mercado e na curva

Como vimos na subseção Mercado secundário, os t´ıtulos podem ser negociados no mercado a um certo preço e isso modifica a rentabilidade real do investidor dependendo do preço que foi adquirido.

Existem duas formas de determinar o preço do seu t´ıtulo. A marcação a mercado dita que o valor do seu t´ıtulo é o preço pelo qual o t´ıtulo está sendo negociado naquele momento. Os agentes de mercado calculam o valor justo do t´ıtulo e esse cálculo depende de alguns fatores como a probabilidade do devedor pagar e outras expectativas dos agentes de mercado.

Conhecer esse fenômeno é importante se você acha que pode querer vender o t´ıtulo antes do vencimento. Vale lembrar que o credor recebe o valor contratado no vencimento, que independe de oscilações no preço durante o tempo de vida do t´ıtulo.

Então, se você possui desejo de segurar o t´ıtulo até o vencimento, pode-se usar a marcação na curva: é um formato que precifica o valor do t´ıtulo com base no principal, nos juros contratados e no tempo desde a emissão - como se o t´ıtulo estivesse rendendo a uma pequena taxa todos dias de modo que, no vencimento, coincida com a taxa contratada

Por fim, o detalhe mais importante da marcação a mercado: o principal fator usado para avaliar o preço de um t´ıtulo no mercado são os juros atuais da economia e o fator prefixado desse t´ıtulo. Por exemplo, imagine que você adquiriu um t´ıtulo em um momento da economia que fez com que o emissor aceitasse te pagar a uma taxa de 8% a.a. e, agora, uma alta dos juros fez com que esse mesmo emissor agora aceitasse emitir d´ıvida, no mesmo vencimento, a 10% a.a.

Lembra que a sua remuneração real depende do valor que você adquiriu o t´ıtulo? O seu t´ıtulo a 8% a.a. agora é menos atrativo e, por isso, há uma correção no preço dele - nesse caso, queda no valor - para que ele remunere de forma equivalente ao t´ıtulo de 10% a.a.

Como foi mencionado acima, essa marcação a mercado agressiva acontece mais proeminentemente nos t´ıtulos que possuem maior taxa prefixada, ou seja, t´ıtulos pós-fixados não sentem essa flutuação.

Além disso, vale lembrar que, independentemente das flutuações de preço no t´ıtulo, você receberá a taxa contratada no vencimento. Então, sua paciência em aguentar oscilações no preço é fundamental (veremos que essa paz de esp´ırito é ainda mais importante em renda variável).

## 3.4 Taxa livre de risco

Um dos conceitos mais fundamentais para se entender ao entrar ou no mercado financeiro ou no mundo dos investimentos é a taxa livre de risco.

Tecnicamente, a taxa livre de risco é o juros atrelado ao t´ıtulos públicos americanos. Isso porque são considerados os t´ıtulos mais seguros do mundo. Mas, considera-se que a probabilidade do Tesouro Nacional dar calote na d´ıvida também é muito pequena - para todos os efeitos, é zero -. No caso do Brasil, então, consideramos no dia a dia que a taxa livre de risco é a taxa Selic.

Qual é a importância dessa taxa livre de risco? Todas as outras taxas do mercado passam a ser precificadas com base nela. Em outras palavras, é a menor remuneração aceita ao investir.

9

## Page 11

## 3.5 Tipos de t´ıtulos

## 3.5.1 T´ıtulos do Tesouro Direto

Existem vários tipos de t´ıtulos que o Tesouro Nacional, por meio do Tesouro Direto, disponibiliza para o público, mas os principais são Tesouro Prefixado, Tesouro Selic e Tesouro IPCA+.

• Tesouro Prefixado é a versão mais simples. E apenas um t´ıtulo com uma taxa ´ contratada não flutuante. No vencimento, esse t´ıtulo valerá 1000 R\$.

<table><tr><td colspan="2">Título</td><td>Rentabilidade anual</td><td>Investimento mínimo</td><td>Preço Unitário</td><td>Vencimento</td></tr><tr><td>TESOURO PREFIXADO 2028</td><td>?</td><td>14,51%</td><td>R$ 6,83</td><td>R$ 683,77</td><td>01/01/2028</td></tr></table>

Figure 9: Exemplo de Tesouro Prefixado.

• O Tesouro Selic é a versão pós-fixada. A remuneração dele é a própria taxa Selic, adicionado de uma taxa prefixada bem pequena que pode ser ou positiva ou negativa. Quando a taxa é positiva, dizemos que o t´ıtulo está negociando com deságio, e, quando for negativa, com ágio.

| TESOURO SELIC 2028 | ? | SELIC + 0,0530% | R$ 161,44 | R$ 16.144,77 | 01/03/2028 |
| --- | --- | --- | --- | --- | --- |

Figure 10: Exemplo de Tesouro Selic.

• O Tesouro IPCA+ é a versão indexada à inflação. Esse t´ıtulo possui uma taxa prefixada e é corrigido pela inflação. A remuneração dele é dado por (1 + IPCA)<sup>n</sup> ∗ (1 + juros)<sup>n</sup>- que é diferente de e melhor que (1 + IPCA + juros)<sup>n</sup>-.

| TESOURO IPCA+2029 | ? | IPCA + 7,60% | R$ 32,84 | R$ 3.284,26 | 15/05/2029 |
| --- | --- | --- | --- | --- | --- |

Figure 11: Exemplo de Tesouro IPCA+.

Lembre que esses t´ıtulos estão sujeitos à marcação a mercado. Então, você pode resgatar antecipadamente e ficar no preju´ızo ou ganhar mais do que a taxa contratada - depende do preço que você adquiriu o t´ıtulo. Mas, se você segurar até o vencimento, receberá a taxa contratada.

## 3.5.2 T´ıtulos Bancários

Os principais são CDBs, LCIs e LCAs. Tratam-se de t´ıtulos emitidos por bancos, que usam o dinheiro captado para financiar as suas atividades, e recebem classificação especial devido a uma caracter´ıstica importante: eles são cobertos pelo Fundo Garantidor de Crédito (FGC).

10

## Page 12

O FGC é uma instituição fundada por organização dos próprios bancos e trata-se de uma instituição que guarda os recursos necessários para devolver o dinheiro aos credores caso um banco falhe em honrar os seus compromissos com eles.

Detalhes importantes: o FGC cobre no máximo 1.000.000 R\$ por CPF, sendo no máximo 250 mil R\$ por instituição. Além disso, o FGC cobre o principal e a rentabilidade do t´ıtulo e, caso a garantia seja exercida, o valor é renovado após 2 anos.

• CDB (Certificado de Depósito Bancário): geralmente são pós-fixados. Em especial, há CDBs com liquidez diária

• LCI (Letra de Crédito Imobiliário): há setores que são de interesse do Governo e recebem incentivos, como o setor imobiliário. Os LCIs são t´ıtulos isentos de imposto, cuja captação é especificamente usada para financiar o mercado imobiliário, isso quer dizer que os bancos podem captar o seu dinheiro a uma taxa menor e financiar o mercado imobiliário também a uma taxa menor.

• LCA (Letra de crédito do Agronegócio): similar ao LCI, só que se refere ao agronegócio.

Na prática, é mais raro negociar t´ıtulos bancários no mercado secundário, o que quer dizer que faz mais sentido precificar o seu t´ıtulo na curva e seu dinheiro provavelmente estaria preso por mais tempo, enquanto os t´ıtulos públicos são ultra-l´ıquidos (liquidez se refere a capacidade de um ativo ser liquidado sem alterar o seu valor). Mas, possuem uma camada de proteção adicional devido à garantia do FGC.

## 3.5.3 T´ıtulos Privados

Nesse tipo, os mais comuns são as debêntures: são t´ıtulos emitidos por empresas privadas.

Os t´ıtulos privados são os mais arriscados dentre os 3 tipos: eles não possuem a garantia do FGC nem a segurança dos t´ıtulos públicos. Mas, costumam oferecer as maiores rentabilidades.

Esse tipo de t´ıtulo já exige uma compreensão maior do mundo de investimentos e é necessário um estudo mais aprofundado da empresa que está emitido o t´ıtulo.

![Chart block](doc:f8b0216/tier:standard/page:12/block:11)

Figure 12: Exemplo de desempenho de uma debênture da Petrobrás (PETR16), da taxa livre de risco (taxa Selic) e da bolsa brasileira (Ibovespa).

11

## Page 13

## 3.6 Pagamento de cupom

Na introdução da seção de renda fixa, vimos a imagem abaixo, que representa o fluxo de pagamento de um t´ıtulo

![Image block](doc:f8b0216/tier:standard/page:13/block:3)

Figure 13: Exemplo dos fluxos envolvidos em um t´ıtulo de renda fixa.

Chamamos esse tipo de fluxo de pagamento simples. Mas, esses fluxos podem ter um formato mais assim:

![Image block](doc:f8b0216/tier:standard/page:13/block:6)

Figure 14: Exemplo dos fluxos envolvidos em um t´ıtulo de renda fixa com cupom.

Isto é, o t´ıtulo pode realizar pagamento de juros ao longo da sua maturação. Chamamos esses pagamentos de cupons e, no fim, faz-se o pagamento do principal adicionado do último cupom.

O interessante desse tipo de t´ıtulo de renda fixa é que a antecipação dos pagamentos diminui o risco do investimento, afinal você não precisa mais receber tudo apenas no vencimento. Além disso, esses pagamentos podem servir de remuneração adicional para os investidores e, em alguns casos, até ser suficiente para você viver de renda.

Por outro lado, perde-se parte dos efeitos do juros compostos, pois, após pagar o cupom, os novos juros passam a incidir apenas sobre o principal de novo.

Esse efeito pode ser parcialmente compensado caso você use os cupons para comprar mais desse t´ıtulo. Mas, o efeito não é totalmente compensado pois os juros pagam imposto.

Então, caso não haja necessidade de você usar os cupons para algum fim, talvez seja melhor comprar os t´ıtulos de pagamento simples.

12

## Page 14

## 4 Renda variável

Quando dizemos renda variável, basicamente queremos dizer ações, mas há outros valores mobiliários negociados na bolsa de valores além de ações, como cotas de fundos de investimento.

## 4.1 Ações

![Chart block](doc:f8b0216/tier:standard/page:14/block:4)

Figure 15: Rentabilidade, nos últimos 20 anos, das ações do Banco do Brasil (BBAS3) em comparação com a Selic e a inflação.

## 4.1.1 Overview geral

Quando uma empresa abre capital, ações dessa empresa passam a ser negociadas na bolsa de valores. Ações são valores mobiliários e uma ação representa a menor fração na participação de uma empresa.

Então, ao comprar uma ação, você estará se tornando um sócio dessa empresa e terá direito aos lucros. Igualmente, você estará adquirindo uma fração da d´ıvida dessa empresa.

Se a empresa quebrar, você não precisará desembolsar o seu dinheiro para quitar a d´ıvida anterior dela, isto é, o valor do seu preju´ızo está limitado ao valor investido ao comprar as ações e o retorno é, teoricamente, ilimitado (nesse caso, dizemos que há um tipo de assimetria). Há vários instrumentos financeiros que permitem você ter um preju´ızo com valor maior do que o valor investido, mas não é o caso das ações.

Em alguns momentos, essa empresa pode distribuir os lucros para os sócios. Nesse caso, chamamos os valores distribu´ıdos de proventos. Eles podem ser ou dividendos ou Juros sobre Capital Próprio (JCP). No Brasil, dividendos são isentos de imposto e JCP são tributados em 15% (pode parecer que dividendos são melhores, mas há benef´ıcios tributários em utilizar o JCP e, no final, optar por JCP é uma decisão melhor, mas há limite em quanto que as empresas podem distribuir de JCP).

Para avaliar se a ação é boa - ou melhor, se a empresa é uma boa escolha para você se tornar sócio -, existem inúmeros métodos. Aqui iremos abordar métodos menos especulativos, que são mais consistentes no longo prazo e, na minha visão, melhores do que estratégias especulativas ou gráficas, como Day Trade (recomendo não tentar estratégias especulativas, afinal a estat´ıstica está contra você).

13

## Page 15

## 4.1.2 Entendendo a empresa: contabilidade

Quando queremos estudar e descrever como funciona uma empresa, utilizamos uma linguagem que chamamos de contabilidade..

Temos 3 estruturas que fazem uso dessa linguagem, que chamamos de documentos contábeis:

• DRE (demonstração do resultado do exerc´ıcio): é o documento que tenta descrever a operação da empresa.

![Image block](doc:f8b0216/tier:standard/page:15/block:5)

Figure 16: Estrutura da DRE.

• BP (balanço patrimonial): simplificando, é o documento que descreve o que a empresa tem (ativos) e o que ela deve (passivos). A diferença entre os dois resulta no patrimônio.

• DFC (demonstração do fluxo de caixa): é o documento que resume todas as entradas e sa´ıdas da empresa.

## 4.1.3 Indicadores e múltiplos

Aqui entramos em uma análise mais técnica - mas necessária - de ações. Antes de entrar em estratégias de escolher ações, precisamos entender o que chamamos de indicadores.

Indicadores são ferramentas de medição, de qualidade ou de preço de uma ação, para avaliar objetivamente uma empresa. Elas geralmente são dadas por uma razão entre duas medidas e são usadas por investidores que querem avaliar os fundamentos de uma empresa. Dizemos que esses investidores são fundamentalistas e são investidores de longo prazo.

Primeiro, vamos ver alguns indicadores de preço:

• P/L: é a razão entre o preço da ação e o lucro por ação. Se multiplicarmos o numerador e o denominador pelo número de ações dispon´ıveis, o indicador se mantém e agora temos a razão entre o valor (de mercado) da empresa e o lucro da empresa. E o indicador mais essencial para avaliar o quão caro ou barato está uma ação. Note ´ que o número de ações emitidos por uma companhia é arbitrário, então o preço da ação, por si só, não é um bom indicador de preço.

14

## Page 16

• P/VP: é a razão entre o preço da ação e o valor patrimônio por ação. Se multiplicarmos o numerador e o denominador pelo número de ações dispon´ıveis, o indicador se mantém e agora temos a razão entre o valor (de mercado) da empresa e o patrimônio da empresa.

Também é um indicador importante de preço e oscila menos que o P/L, mas é menos confiável para avaliar o quão caro ou barato está uma ação.

Um P/VP abaixo de 1, ou seja, a empresa valendo menos que o seu patrimônio, pode indicar que a ação está barata, afinal basta vender os ativos e quitar as d´ıvidas empresa para imediatamente lucrar.

Por exemplo, se você comprar uma ação a um P/VP de 0,9, é como se você tivesse pagando 90 centavos para cada 1 real que a empresa tem - um desconto de 10% -. Há vários motivos pelos quais uma empresa pode estar sendo negociado abaixo do seu VP. Uma delas é a expectativa dos agentes de que a empresa irá ter vários preju´ızos no futuro.

Agora, vamos ver alguns indicadores de qualidade:

• Margem l´ıquida: é a razão entre o lucro l´ıquido e a receita l´ıquida e é uma medida de eficiência operacional.

Uma margem alta pode indicar, por exemplo, que a empresa está em um bom setor e possui capacidade de repassar preço. Valores abaixo de 10% são indesejáveis e podem indicar que não é um bom investimento.

• ROE: é a razão entre o lucro l´ıquido e patrimônio l´ıquido. é um dos indicadores mais olhados para avaliar a qualidade da empresa e mede o quanto a empresa consegue rentabilizar o seu patrimônio

Valores abaixo de 15% costumam ser ruins, mas é necessário analisar cada setor separadamente.

• D\`ıvida l´ıquida/EBITDA: uma medida importante de endividamento da empresa. Empresas com valores maiores que 3 merecem cuidado adicional. Nesse caso, talvez não sejam bons negócios ou a empresa está passando por um momento dif´ıcil.

## 4.2 Outras estruturas

## 4.2.1 FIIs

FII, ou fundo de investimento imobiliário, é um tipo fundo de investimento cujas cotas são negociados em bolsa.

Como o nome sugere, o FII busca investir em ativos imobiliários, isto é, galpões, shoppings, d´ıvidas imobiliárias...

Por regulação, os FIIs tem que distribuir 95% dos seus lucros, que advêm dos aluguéis desses ativos imobiliários, de venda de imóveis e de distribuições periódicas de d´ıvidas imobiliárias.

As cotas de FII são menos voláteis do que as ações e são investimentos frequentemente buscados por quem busca viver de dividendos.

15

## Page 17

## 4.2.2 BDRs

As ações possuem uma versão equivalente lá fora: stocks. Criou-se, então, um instrumento para que investidores no Brasil pudessem adquirir ações estrangeiras sem ter acesso ao mercado americano. Chamamos esse instrumento de BDR (brasilian depositary receipt).

Na atualidade, é um instrumento menos utilizado, pois o acesso à bolsa americana foi bastante facilitado.

## 5 Derivativos e contratos

Esses instrumentos financeiros adquirem um grau de complexidade adicional: eles têm o preço deles derivados do preço de um ativo, de uma taxa ou de um ´ındice de mercado.

Existem inúmeros tipo de derivativos, como derivativos de ativos f´ısicos, como café, e derivativos de ativos financeiros, como moedas, mas aqui veremos apenas um tipo.

## 5.0.1 Opções

As opções são o direito de comprar ou de vender um ativo por um preço fixo em uma data previamente combinada.

Existe a call: a opção de comprar um ativo a um certo preço. Note que você pode tanto comprar (você é o agente com um direito) uma call quanto vendê-la (você é o agente com uma obrigação).

E existe a put: o direito de vender. Similarmente, você pode estar tanto na ponta compradora (você é o agente com um direito) quanto na vendedora (você é o agente com uma obrigação).

16
