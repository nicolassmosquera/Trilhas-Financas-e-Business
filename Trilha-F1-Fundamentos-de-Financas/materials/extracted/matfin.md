---
slug: matfin
source: materials/raw/21_TREINAMENTO_ITA-Finance-2026_Matematica-Financeira-Basica.pdf
pages: 14
extracted_pages: 1-14
extracted_with: MinerU 4.2.3 local (tier standard), outside build.js
quality: good
---

## Page 1

## Introdução à Matemática Financeira Básica

Como precificar o valor do dinheiro no tempo? E a partir disso, como nós metrificar o valor gerado por um projeto?

Finance

## Page 2

## O Valor do Dinheiro no Tempo

## Por quê?

❖ O axioma central das finanças é que R\$ 100 hoje valem matematicamente e economicamente mais do que R\$ 100 no futuro. O dinheiro possui valor no tempo devido a três vetores de desconto que penalizam fluxos futuros: inflação, custo de oportunidade e risco.

Fatores a Serem Considerados

| Inflação | A erosão natural do poder de compra da moeda. |
| --- | --- |
| Custo de | O rendimento garantido que o investidor abdica ao não alocar o capital na taxa livre de |
| Oportunidade | risco (Risk-Free). |
| Risco (Incerteza) | A probabilidade de o fluxo futuro não se materializar (Risco de Crédito/Calote). |

Finance

## Page 3

## Regimes de Capitalização

**O que são?**

❖ A forma como os juros se acumulam define a trajetória de crescimento do capital.

## Os dois regimes principais

**Juros Simples**

A taxa incide estritamente sobre o principal investido inicialmente. Não há juros sobre juros. FV = PV . (1 + i . n)

**Juros Compostos**

## Excel Argumentos

❖ **rate (taxa)**: A taxa de juro por período.

**nper**: O número total de períodos de pagamento (prazo).

**pmt (pgto)**: O valor do pagamento constante feito em cada período.

**FV:** Valor futuro após a realização do último pagamento.

❖ **PV:** Valor presente. É o montante inicial no começo dos fluxos de pagamento.

❖ **type**: Indica quando os pagamentos ocorrem (0 = final do período, 1 = início do período).

TA Finance

## Page 4

<!-- transcribed from page image -->

## Taxa Nominal vs. Taxa Real

**O que é?** Taxa de juros real é o indicador que representa o verdadeiro ganho em um investimento, pois subtrai do rendimento os impactos da inflação. O investidor pode analisar o potencial de um ativo ao olhar a taxa nominal informada na contratação e a projeção de inflação para o período.

**Equação de Fisher:** (1 + i_nominal) = (1 + i_real) . (1 + i_inflação)

A relação correta é multiplicativa, pois a inflação corrói o principal e também os juros. Isolando o i_real: i_real = [(1 + i_nominal) / (1 + i_inflação)] − 1

**Exemplo Numérico.** Suponha que a Poupança renda 6% a.a. e a inflação seja 5% a.a.:
- Cálculo de padaria: 6% − 5% = 1% de ganho real.
- Cálculo real: i_real = (1,06/1,05) − 1 = 0,00952 = **0,95% a.a.**

Se a inflação for maior que o rendimento nominal, temos Juro Real Negativo (destruição de riqueza), mesmo que o saldo bancário nominal aumente.

## Page 5

## Trazendo Fluxos de Caixa a Valor Presente

**O que é Descontar um Fluxo de Caixa a Valor Presente?**

❖ Descontar um fluxo de caixa a Valor Presente (PV) é a operação matemática exata e inversa da capitalização.

Enquanto capitalizar projeta o dinheiro para o futuro adicionando o prêmio do tempo, descontar traz o dinheiro para o presente expurgando a taxa de juros (o custo de oportunidade e o risco) embutida naquele período.

$PV\_n = FC\_n / [(1 + i) \wedge n]$

Esquema de um Fluxo de Caixa de Investimento

![Image block](doc:848f01e/tier:standard/page:5/block:7)

**O que é o PV na prática?**

❖ O Valor Presente é exatamente a quantidade de capital que você precisaria ter no bolso hoje, investida à taxa de atratividade i, para empatar e gerar aquele mesmo montante FV no futuro. Ele representa o "preço justo" ou "valor intrínseco" de um fluxo de caixa futuro.

**Conexão com o Valuation de um Negócio?**

❖ Fazer o Valuation de uma Companhia é nada mais do que **encontrar o Valor Intrínseco daquele negócio**, isto é, obter a **soma de todos os seus Fluxos de Caixa Livres projetados para o futuro**, trazidos a valor presente por uma taxa de risco.

A Finance

## Page 6

## Séries Uniformes (Anuidades)

**O que são?**

Séries uniformes são sequências de pagamentos ou recebimentos constantes, equiespaçados no tempo e submetidos à mesma taxa de juros. São a base matemática para cálculos de financiamentos e precificação de rendas fixas com cupom.

**Como calculamos o valor presente de um fluxo de pagamentos iguais?**

$$
P V = \frac {P M T}{(1 + i) ^ {1}} + \frac {P M T}{(1 + i) ^ {2}} + \dots + \frac {P M T}{(1 + i) ^ {n}}
$$

Isto é a nada mais do que a soma de uma PG:

❖ Primeiro termo: PMT / (1 + i)

❖ Razão $(q):1/(1+i)$

Esta fórmulinha é a base da Tabela Price usada em financiamentos imobiliários.

**No Excel**

**=PV(rate, nper, pmt, [fv], [type])**

TA Finance

## Page 7

## Perpetuidades e o Modelo de Gordon

**E se a série for infinita** $(n\to \infty)$ **?**

Empresas, teoricamente, têm vida indeterminada. Para avaliá-las (Valuation), assumimos que elas gerarão caixa para sempre.

❖ Na avaliação de empresas (Equities) ou imóveis, assume-se que o ativo não tem data de validade. Precisamos precificar fluxos que tendem ao infinito usando o conceito de limite em séries convergentes.

**Modelo de Gordon: Como calculamos o PV nesses casos?**

Projeta-se que o ativo pagará o mesmo valor para sempre.

**Perpetuidade Simples (Sem Crescimento)**

$$
P V = \frac {F l u x o}{i}
$$

Empresas tendem a crescer (devido à inflação e ganhos reais). Se o fluxo cresce a uma taxa constante g (growth):

**Perpetuidade com Crescimento (Gordon Growth Model)**

$$
P V = \frac {F l u x o _ {1}}{1 + i} + \frac {F l u x o _ {1} (1 + g)}{(1 + i) ^ {2}} + \dots
$$

$$
P V = \frac {F l u x o _ {1}}{i - g}
$$

TA Finance

## Page 8

## A Formação da Taxa de Desconto

## Custo de Capital

❖ No mercado, a taxa de juros usada para descontar um fluxo não é arbitrária. Ela é o **Custo de Capital (k)** e representa o **retorno exigido pelos investidores** para aceitar o risco daquele ativo específico.

Essa taxa não surge do nada. Ela é determinada pelo **ambiente macroeconômico** e **pelo risco do ativo**.

## Como é determinada o Custo de Capital (k)?

## k = Risk-free + Prêmio de Risco

Risk-free é a taxa livre de risco. Ela representa o retorno de um ativo considerado praticamente sem risco de crédito. No Brasil, utilizamos frequentemente NTN-Bs longas como proxy. Nos Estados Unidos, utiliza-se o Treasury Bond de 10 anos.

O Prêmio de Risco é a compensação exigida pelo investidor por abrir mão da segurança e assumir incerteza sobre fluxos futuros.

Finance

## Page 9

## A Remuneração de Risco pelo Mercado

## O Risco que o Mercado Remunera

❖ Um conceito fundamental de finanças (que baseia o modelo CAPM que estudaremos mais pra frente) é que o mercado não remunera o risco que pode ser diversificado (risco idiossincrático, como o CEO da empresa renunciar ou uma fábrica quebrar).

O prêmio de risco existe apenas para compensar o risco sistêmico (que afeta a economia como um todo, como crises globais ou choques de juros).

## Como isso se conecta com o Cenário Macro?

**O investidor só aceita correr risco se for remunerado acima do retorno seguro!**

❖ Se a NTN-B longa paga IPCA + 6%, por que alguém investiria em ações esperando 6%? A resposta é simples: não investiria. Ele exigirá algo maior.

Se o Banco Central sobe os juros e a curva longa sobe, a Risk-Free aumenta. Mesmo que o risco da empresa não tenha mudado, 𝑘 aumenta. Se 𝑘 aumenta, o valor presente dos fluxos cai.

**Essa é a transmissão final da política monetária até o preço das ações.**

TA Finance

## Page 10

## Métricas para a Análise de Investimentos: TIR e VPL

**Como comparar se um investimento em maquinário, a compra de uma empresa ou um título de renda fixa é viável?**

Usamos a modelagem de fluxo de caixa livre e calculamos métricas que nos auxiliam a interpretar **a capacidade de geração de valor destes negócios**.

❖ **Taxa Interna de Retorno (TIR)** É a taxa intrínseca do projeto. Matematicamente, é a raiz da equação que zera o VPL:

$$
0 = - I _ {0} + \sum_ {t = 1} ^ {n} \frac {F C _ {t}}{(1 + T I R) ^ {t}}
$$

**Premissa de Reinvestimento:** A TIR assume que os fluxos intermédios são reinvestidos à própria TIR (muitas vezes irrealista). O VPL assume reinvestimento ao custo de capital (mercado).

No Excel: **=XIRR(values, dates)**

Fluxo de Caixa de Investimento

![Chart block](doc:848f01e/tier:standard/page:10/block:9)

**Valor Presente Líquido (VPL)** Soma de todos os fluxos futuros trazidos a valor presente descontados pela nossa **Taxa Mínima de Atratividade (Custo de Oportunidade k)**.

$$
\left| V P L = - I _ {0} \right| + \sum_ {t = 1} ^ {n} \frac {F C _ {t}}{(1 + k) ^ {t}}
$$

❖ **Regra:** Se 𝑉𝑃𝐿 > 0, o projeto cria valor.

❖ **Premissa de Reinvestimento:** O VPL assume reinvestimento ao custo de capital (mercado).

No Excel: **=XNPV(rate, values, dates)**

T Finance

## Page 11

## Duration: A Sensibilidade a Juros do Preço dos Ativos

## Por quê?

❖ Se eu tenho dois investimentos que pagam R\$ 1.000, mas um paga tudo em 1 ano e o outro paga em parcelas de 10 anos, qual sofre mais se a taxa de juros subir hoje?

❖ **Lembrete:** para medirmos o valor intrínseco de um investimento, precisamos olhar para o valor presente dos nossos fluxos de caixa descontados à nossa taxa de juros.

**Qual conclusão podemos tirar disso?**

❖ Ativos com fluxos de caixa mais distantes tendem a sofrer mais impactos no cálculo do seu valor presente devido a mudanças na taxa de desconto, pois “sofrerão os impactos da nova taxa de juros por mais tempo”.

**Como medimos esse impacto matematicamente?**

## Duration

Quando a taxa de juros varia, o preço de um ativo varia de forma não linear. A Duration é a grandeza que mede a sensibilidade do preço de um ativo a uma variação na taxa de desconto.

TA Finance

## Page 12

## Duration: A Formulação Matemática

❖ Dado o preço de um ativo (𝑃) como o valor presente de seus fluxos de caixa $(FCt)$ descontados a uma taxa 𝑦:

**O Preço de um Ativo**

$$
P (y) = \sum_ {t = 1} ^ {n} \frac {F C _ {t}}{(1 + y) ^ {t}}
$$

## Definindo o Conceito de Duration

❖ Para entender a Macaulay Duration (𝐷𝑚𝑎𝑐) de forma rigorosa e intuitiva, imagine-a como o Centro de Massa dos fluxos de caixa de um ativo no tempo.

A Macaulay Duration é a média ponderada dos prazos de recebimento, onde o "peso"de cada período 𝑡 é a proporção que o valor presente daquele fluxo

## Duration de Macauley

representa no preço total:

$$
D _ {m a c} = \sum_ {t = 1} ^ {n} t \cdot \left[ \frac {\frac {F C _ {t}}{(1 + y) ^ {t}}}{P (y)} \right]
$$

❖ Quanto mais "pesados"(maiores) e mais distantes no futuro forem os fluxos, mais o centro de massa se desloca para a direita. Ativos de Growth têm seu centro de massa muito no futuro, logo, possuem alta duration.

TA Finance

## Page 13

## Duration: A Formulação Matemática

Para descobrir o impacto direto no preço do ativo quando o Banco Central altera os juros, precisamos derivar a função preço em relação à taxa 𝑦:

$$
\left| \frac {d P}{d y} = - \sum_ {t = 1} ^ {n} \frac {t \cdot F C _ {t}}{(1 + y) ^ {t + 1}} = - \frac {1}{1 + y} \sum_ {t = 1} ^ {n} \frac {t \cdot F C _ {t}}{(1 + y) ^ {t}} \right|
$$

❖ Dividindo ambos os lados pelo Preço $(P)$ para obtermos a variação percentual do ativo:

**A Matemática da Sensibilidade aos Juros**

$$
\frac {1}{P} \frac {d P}{d y} = - \frac {1}{1 + y} \underbrace {\sum_ {t = 1} ^ {n} t \cdot \left[ \frac {\frac {F C _ {t}}{(1 + y) ^ {t}}}{P} \right]} _ {D _ {m a c}}
$$

文 Definimos então a **Modified Duration (**𝐷𝑚𝑜𝑑), que é a medida prática da alavancagem de juros:

$$
D _ {m o d} = \frac {D _ {m a c}}{1 + y} \implies \frac {\Delta P}{P} \approx - D _ {m o d} \cdot \Delta y
$$

Isso prova matematicamente o risco: **um aumento na taxa (Δ**𝑦 **> 0) gera uma queda percentual no preço diretamente proporcional à Duration do ativo**.

A Finance

## Page 14

## Duration: As Conclusões Que Podemos Tirar

**O Aumento na Taxa de Juros** tende a causar uma redução no valor intrínseco dos ativos, pois aumenta a Taxa de Desconto a qual os fluxos são descontados;

❖ **A Redução dos Juros**, por sua vez, ocasiona o efeito contrário: uma redução na Taxa de Desconto, e consequentemente um maior Valor Presente.

|  | Na Renda Fixa, a Duration é o motor matemático por trás da Marcação a Mercado (MtM). Como vimos, o preço de um |
| --- | --- |
| Marcação à Mercado | título é inversamente proporcional à taxa de juros exigida pelo mercado, e a intensidade dessa variação é ditada pela Duration. ❖Título Zero Cupom (Ex: LTN / Tesouro Prefixado): Como não há pagamento de juros intermediários, o único fluxo de caixa ocorre no vencimento. O centro de massa está exatamente no final. Logo, a Macaulay Duration é igual ao prazo do título (𝐷𝑚𝑎𝑐 = 𝑛). É o ativo de Renda Fixa mais volátil possível para aquele prazo. |
|  | ❖Título com Cupom (Ex: NTN-F / Prefixado com Juros Semestrais): Os pagamentos semestrais de cupons "puxam"o centro de massa para a esquerda (mais perto do presente). Logo, a Duration é estritamente menor que o prazo de vencimento (𝐷𝑚𝑎𝑐 &lt; 𝑛). Embora ações não tenham vencimento fixo, o conceito de Duration se aplica perfeitamente à Renda Variável. Se modelarmos uma ação como uma perpetuidade de fluxos de caixa, a inclinação de crescimento (𝑔) e a distribuição dos |
| Sensibilidade do Equity aos Juros | fluxos no tempo definem a sensibilidade da empresa aos juros. ❖Empresas de Valor (Value Stocks): São empresas maduras, como bancos, elétricas e saneamento. Elas não crescem muito, mas geram caixa e pagam altos dividendos hoje. Os fluxos de caixa são pesados no curto prazo. Seu centro de massa está mais próximo do presente. Possuem Baixa Duration. Sofrem menos quando os juros sobem. ❖Empresas de Crescimento (Growth Stocks): São empresas de tecnologia, startups, etc. Elas queimam caixa hoje e prometem lucros no futuro distante. Seu centro de massa está espremido lá na frente. Possuem Alta Duration. |

Finance
