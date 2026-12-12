---
slug: ita-finance-2026-introducao-macroeconomia-material-teorico
source: materials/raw/40_TREINAMENTO_ITA-Finance-2026_Introducao-Macroeconomia-Material-Teorico.pdf
pages: 22
extracted_pages: 1-22
extracted_with: pdftotext -layout (text layer), outside build.js
quality: unchecked
---

## Page 1

Aula 0 — Macroeconomia e Mat. Financeira                                                             ITA Finance


Fundamentals of Finance
Macroeconomia, SFN e o Valor do Dinheiro no Tempo
Material introdutório sobre Macroeconomia, Veículos de Investimento e Matemática Financeira para os Membros da
ITA Finance.



    Objetivo desta aula
    Antes de calcular o valor de uma empresa (Valuation) ou analisar um balanço, é necessário entender as
    “regras do jogo”. Este documento cobre:
    • O ambiente: Como o sistema financeiro, a inflação e os juros interagem.
    • A ferramenta: Matemática financeira rigorosa para comparar dinheiro em diferentes tempos.
    • A decisão: Métricas para avaliar se um investimento vale a pena (VPL, TIR).

    Mindset para compreender o Assunto

    Finanças não é sobre decorar as teclas da Calculadora HP-12C ou as fórmulas do Excel. É sobre entender
    arbitragem, custo de oportunidade e risco. As fórmulas que veremos são, em sua maioria, séries
    geométricas convergentes provindas de aplicações simples de Juros Compostos. Foque na intuição
    econômica por trás da álgebra.



Sumário

1    O "Sistema Operacional"da Economia: SFN e Macro                                                             3
     1.1   A Arquitetura do Sistema Financeiro Nacional (SFN) . . . . . . . . . . . . . . . . . . . . .          3
     1.2   Inflação: A Doença Crônica . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .        3
           1.2.1   Os Principais Índices de Inflação: IPCA vs. IGP-M . . . . . . . . . . . . . . . . . .         3
     1.3   Política Monetária: O Mecanismo de Transmissão . . . . . . . . . . . . . . . . . . . . . . .          4
           1.3.1   A Curva de Juros (ETTJ) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .       4
     1.4   Política Fiscal . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .   5
           1.4.1   Política Fiscal Expansionista . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .     5
           1.4.2   Política Fiscal Contracionista . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .    5
     1.5   Produto Interno Bruto (PIB): Medindo o Tamanho da Economia . . . . . . . . . . . . . . .              6
           1.5.1   PIB Nominal vs. PIB Real . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .        7
           1.5.2   Hiato do Produto e Ciclo Econômico . . . . . . . . . . . . . . . . . . . . . . . . .          8
           1.5.3   PIB e Mercado Financeiro . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .        8

2 A Matéria-Prima do Mercado: Veículos de Investimento                                                           9
     2.1   A Dicotomia Clássica: Renda Fixa vs. Renda Variável . . . . . . . . . . . . . . . . . . . .           9
     2.2   O Mundo da Renda Fixa: Títulos Públicos e Privados . . . . . . . . . . . . . . . . . . . . .          9



                                                         1

## Page 2

Aula 0 — Macroeconomia e Mat. Financeira                                                          ITA Finance


          2.2.1   Títulos Públicos Federais (A Taxa Livre de Risco) . . . . . . . . . . . . . . . . . .        9
          2.2.2   Títulos de Emissão Bancária . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .     10
          2.2.3   Títulos de Emissão Corporativa (Crédito Privado / Debt) . . . . . . . . . . . . . . .       10
          2.2.4   Securitização: CRI, CRA e FIDC . . . . . . . . . . . . . . . . . . . . . . . . . . .        10
    2.3   O Mundo da Renda Variável e Derivativos . . . . . . . . . . . . . . . . . . . . . . . . . . .       11
          2.3.1   Ações (Mercado de Capitais / Equity) . . . . . . . . . . . . . . . . . . . . . . . . .      11
          2.3.2   BDRs (Brazilian Depositary Receipts) . . . . . . . . . . . . . . . . . . . . . . . . .      11
          2.3.3   Derivativos . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .   11
    2.4   A Indústria de Fundos de Investimento . . . . . . . . . . . . . . . . . . . . . . . . . . . . .     12
          2.4.1   Principais Classes de Fundos . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .    12
    2.5   Veículos Estruturados e Alternativos . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .    12

3   Matemática Financeira: O Valor do Dinheiro no Tempo                                                       14
    3.1   Juros: O Preço do Tempo . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .     14
    3.2   Regimes de Capitalização . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .    14
          3.2.1   Juros Simples (Crescimento Linear) . . . . . . . . . . . . . . . . . . . . . . . . . .      14
          3.2.2   Juros Compostos (Crescimento Exponencial) . . . . . . . . . . . . . . . . . . . . .         14
    3.3   Taxa Nominal vs. Taxa Real (Equação de Fisher) . . . . . . . . . . . . . . . . . . . . . . .        14
    3.4   Séries Uniformes (Anuidades) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .      15
    3.5   Perpetuidades e o Modelo de Gordon . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .      15
          3.5.1   Perpetuidade Simples . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .    15
          3.5.2   Perpetuidade com Crescimento (Gordon Growth Model) . . . . . . . . . . . . . . .            15
    3.6   A Formação da Taxa de Desconto: De onde vem o "k"? . . . . . . . . . . . . . . . . . . . .          16
    3.7   Métricas de Análise de Investimentos . . . . . . . . . . . . . . . . . . . . . . . . . . . . .      17
          3.7.1   VPL (Valor Presente Líquido) / NPV . . . . . . . . . . . . . . . . . . . . . . . . .        17
          3.7.2   TIR (Taxa Interna de Retorno) / IRR . . . . . . . . . . . . . . . . . . . . . . . . . .     17
    3.8   Duration: Sensibilidade a Juros . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .   17
          3.8.1   A Matemática da Sensibilidade (Modified Duration) . . . . . . . . . . . . . . . . .         18
          3.8.2   Duration de uma Perpetuidade (Exemplo Prático) . . . . . . . . . . . . . . . . . . .        18
          3.8.3   Duration e a Marcação a Mercado na Renda Fixa . . . . . . . . . . . . . . . . . . .         19
          3.8.4   A "Duration"do Equity: Value vs. Growth . . . . . . . . . . . . . . . . . . . . . . .       19
    3.9   Do Banco Central ao Preço da Ação . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .       20

4   Exercícios Propostos                                                                                      21

5   Gabarito Comentado                                                                                        22


                                                       2

## Page 3

Aula 0 — Macroeconomia e Mat. Financeira                                                       ITA Finance


1 O "Sistema Operacional"da Economia: SFN e Macro
Antes de aprendermos a ganhar dinheiro (investimentos), precisamos entender as regras do jogo (o sistema).
O mercado financeiro não existe no vácuo; ele é um subconjunto da economia real, afetado diretamente por
decisões políticas e choques externos.

1.1 A Arquitetura do Sistema Financeiro Nacional (SFN)

Imagine o SFN como uma estrutura hierárquica de três camadas. Não decore os nomes, entenda a função de
cada camada: Normatizar (Legislativo), Supervisionar (Executivo/Judiciário) e Operar (Povo).

1. Órgãos Normativos (Quem define a meta): O órgão máximo é o CMN (Conselho Monetário Nacional).
   • Composição: Ministro da Fazenda, Ministro do Planejamento e Presidente do Banco Central.
   • Função Crítica: O CMN não executa nada. Ele apenas diz: "A meta de inflação para o ano que vem é
     3%". Ele define o alvo.
2. Entidades Supervisoras (Quem corre atrás da meta):
   • BACEN (Banco Central do Brasil): É o guardião da moeda. Se o CMN diz que a meta é 3%, o BACEN
     usa seus instrumentos (juros, depósito compulsório dos bancos, reservas) para fazer a inflação convergir
     para 3%. Ele fiscaliza os bancos.
   • CVM (Comissão de Valores Mobiliários): É a "polícia"do mercado de capitais (Bolsa, Fundos). Sua
     missão não é garantir que você ganhe dinheiro, mas garantir Disclosure (transparência) e Equidade
     dentro do mercado.
3. Operadores: Bancos, Corretoras, B3 e Investidores.

1.2 Inflação: A Doença Crônica

Engenheiros costumam pensar em valores absolutos. Em economia, valores nominais são ilusórios. A única
coisa que importa é o Poder de Compra.
A inflação é o aumento generalizado e persistente dos preços. Mas por que ela ocorre?

• Inflação de Demanda: "Muita moeda caçando pouco produto". Se a economia cresce rápido demais e
  a indústria não consegue produzir, os preços sobem. O remédio clássico é subir os juros para esfriar o
  consumo.
• Inflação de Custos (Oferta): Ocorre quando insumos básicos encarecem (ex: choque do petróleo, quebra
  de safra, dólar alto). É a pior inflação, pois gera "Estagflação"(inflação alta com economia parada).
• Inflação Inercial (O problema do Brasil): É a inflação causada pela memória inflacionária. Contratos de
  aluguel, salários e serviços são indexados à inflação passada. Se a inflação foi 10% ano passado, tudo sobe
  10% hoje automaticamente, perpetuando o ciclo.

1.2.1 Os Principais Índices de Inflação: IPCA vs. IGP-M

Por que temos índices diferentes? Porque "inflação"depende do que você consome.




                                                     3

## Page 4

Aula 0 — Macroeconomia e Mat. Financeira                                                        ITA Finance


  Diferença Estrutural

  IPCA (IBGE): Mede o custo de vida das famílias (comida, transporte, educação). É o índice oficial das
  Metas de Inflação. Afeta diretamente seu poder de compra no supermercado.
  IGP-M (FGV): Composto majoritariamente por preços de Atacado (60% IPA). O atacado é dolarizado
  (soja, milho, minério).
  Conclusão: Se o Dólar explode, o IGP-M explode muito mais rápido que o IPCA. Por isso aluguéis
  (indexados ao IGP-M) sofrem tanto em crises cambiais.


1.3 Política Monetária: O Mecanismo de Transmissão

Aqui reside a maior dúvida dos iniciantes: "Como o Banco Central subir a Selic faz a inflação cair?". Isso
não é mágica, é um processo mecânico chamado Mecanismo de Transmissão da Política Monetária.
A Taxa Selic é a taxa básica de juros da economia (o custo do dinheiro para o governo). Quando o COPOM
(Comitê de Política Monetária) sobe a Selic, ele aciona três freios principais na economia:

1. Canal do Crédito (Freio nas Famílias): Selic alta aumenta o custo de captação dos bancos. Eles repassam
   isso para o consumidor. O financiamento do carro, da casa e o cartão de crédito ficam mais caros.
   ⇒ Menos crédito → Menos consumo → Preços caem (Lei da Oferta e Demanda).
2. Canal da Poupança/Investimento (Custo de Oportunidade): Imagine que uma empresa tem um projeto
   para abrir uma nova fábrica que renderá 15% ao ano (TIR).
   • Cenário A (Selic 2%): O empresário tira o dinheiro do banco e abre a fábrica. Gera emprego e PIB.
   • Cenário B (Selic 14%): O empresário pensa: "Por que vou arriscar abrir uma fábrica para ganhar 15% se
     posso ganhar 14% no Tesouro sem risco nenhum?". Ele cancela o projeto.
   ⇒ Selic alta desincentiva o investimento produtivo (Capex) e esfria o PIB.
3. Canal do Câmbio (Ajuda Externa): O Brasil paga juros altos. Investidores estrangeiros trazem Dólares
   para investir na Renda Fixa brasileira (Carry Trade).
   ⇒ Entrada de Dólares → Dólar cai → Produtos importados ficam mais baratos → Inflação cai.

  O Trade-off do Banco Central
  Não existe almoço grátis. Para controlar a inflação subindo os juros, o Banco Central aceita desacelerar o
  crescimento econômico e aumentar o desemprego no curto prazo. É um remédio amargo para curar a
  doença da inflação.

1.3.1 A Curva de Juros (ETTJ)

A Selic é a taxa para um dia. Mas o mercado negocia dinheiro para 2027, 2030, 2050. O gráfico que conecta
as taxas de hoje com as expectativas futuras é a Estrutura a Termo da Taxa de Juros (ETTJ).

                       Taxa (%)

                                                           Curva Normal



                                                             Invertida


                                                                         Tempo (Anos)


                                                      4

## Page 5

Aula 0 — Macroeconomia e Mat. Financeira                                                        ITA Finance


Por que a curva normalmente é ascendente (Juro Longo > Juro Curto)?

1. Prêmio de Liquidez: Emprestar dinheiro por 10 anos priva você de liquidez por mais tempo. Você exige
   um prêmio por isso.
2. Incerteza/Risco Fiscal: Em 10 anos, o governo pode mudar, a inflação pode voltar, o país pode quebrar. O
   risco aumenta com o tempo.

  Prêmio de Risco Fiscal: O Motor do Juro Longo Brasileiro
  Em países emergentes como o Brasil, o principal determinante da inclinação da curva é a política fiscal.
  Se o governo apresenta déficits sucessivos e a relação Dívida/PIB cresce, a probabilidade de um futuro
  "calote branco"(monetização da dívida gerando inflação) aumenta. O investidor racional exige uma taxa
  consideravelmente maior para financiar o governo no longo prazo. Isso "empina"a curva (fenômeno
  conhecido como Steepening).

  A Curva Invertida e Recessões
  E quando a curva inverte (Juro Curto > Juro Longo)? Historicamente, este é o maior preditor de recessões
  da economia. A curva inverte quando o mercado projeta que o Banco Central será forçado a cortar os
  juros no futuro para salvar uma economia que está sendo asfixiada e entrando em colapso devido aos juros
  curtos excessivamente altos do presente.

  Insight de Valuation
  Quando fazemos o Valuation de uma empresa, não usamos a Selic atual. Usamos a taxa livre de risco
  de longo prazo (ex: NTN-B 2035 ou T-Bond 10y), pois o fluxo de caixa da empresa é perpétuo. Olhar
  apenas para a Selic de hoje é um erro grosseiro ("Miopia").


1.4 Política Fiscal

Política fiscal é o conjunto de decisões do governo relacionadas à arrecadação de impostos, realização de
gastos públicos e gestão do orçamento, utilizado como instrumento para influenciar a atividade econômica,
promover estabilidade, estimular o crescimento, reduzir desigualdades e controlar variáveis como inflação e
nível de emprego, podendo assumir caráter expansionista ou contracionista conforme o momento do ciclo
econômico.

1.4.1 Política Fiscal Expansionista

Uma política fiscal expansionista é uma estratégia do governo para estimular a atividade econômica.

• Instrumentos: Aumento dos gastos públicos e/ou redução de impostos.
• Objetivos: Elevar a demanda agregada, impulsionar o crescimento e reduzir o desemprego em momentos
  de desaceleração ou recessão.
• Consequências: Geralmente implica maior déficit público no curto prazo, na expectativa de que o aumento
  da renda e da atividade econômica compense parcialmente esse efeito ao longo do tempo (risco fiscal).

1.4.2 Política Fiscal Contracionista

Uma política fiscal contracionista é uma estratégia adotada pelo governo para desacelerar a economia.

• Instrumentos: Redução dos gastos públicos e/ou aumento de impostos.
• Objetivos: Conter pressões inflacionárias, reduzir déficits elevados ou estabilizar a dívida pública.
• Consequências: Ao diminuir a demanda agregada, essa política tende a frear o crescimento no curto prazo,


                                                      5

## Page 6

Aula 0 — Macroeconomia e Mat. Financeira                                                     ITA Finance


  mas busca restabelecer o equilíbrio macroeconômico e a sustentabilidade fiscal no médio e longo prazo.

1.5 Produto Interno Bruto (PIB): Medindo o Tamanho da Economia

Até agora falamos sobre inflação, juros e política monetária. No entanto, ainda não formalizamos a variável
mais importante da macroeconomia: o Produto Interno Bruto.
O PIB é a medida do valor total de bens e serviços finais produzidos dentro de um país em determinado
período de tempo.
A palavra final é fundamental. Não contamos insumos intermediários para evitar dupla contagem. Se o aço é
vendido para uma montadora e depois incorporado ao carro, apenas o valor do carro entra no PIB.
Matematicamente, o PIB pode ser medido pela ótica da demanda agregada:


                                          𝑌 = 𝐶 + 𝐼 + 𝐺 + 𝑁𝑋                                            (1)

Onde:

• 𝑌 representa o Produto Interno Bruto.
• 𝐶 é o Consumo das famílias.
• 𝐼 é o Investimento (Formação Bruta de Capital Fixo + variação de estoques).
• 𝐺 são os Gastos do Governo.
• 𝑁 𝑋 são as Exportações Líquidas, definidas como Exportações menos Importações.

Essa identidade não é uma teoria. É uma igualdade contábil. Tudo o que é produzido precisa ser consumido
por alguém — famílias, empresas, governo ou estrangeiros.

Consumo (𝐶)

O consumo representa os gastos das famílias em bens duráveis (carros, eletrodomésticos), bens não duráveis
(alimentos, roupas) e serviços (educação, transporte, saúde). Em economias como a brasileira e a americana,
o consumo representa cerca de 60% a 70% do PIB.
Observe a conexão com juros: quando o Banco Central eleva a Selic, o crédito encarece. Como grande
parte do consumo é financiada (parcelamentos, financiamentos imobiliários), o aumento dos juros reduz o
consumo. Menor consumo implica menor demanda agregada, o que reduz o PIB no curto prazo.

Investimento (𝐼)

Investimento em macroeconomia não significa aplicar dinheiro na bolsa. Significa aumentar a capacidade
produtiva da economia: construir fábricas, comprar máquinas, desenvolver tecnologia.
Formalmente, inclui:

• Formação Bruta de Capital Fixo
• Construção civil
• Variação de estoques

O investimento é o componente mais volátil do PIB e o mais sensível à taxa de juros.




                                                    6

## Page 7

Aula 0 — Macroeconomia e Mat. Financeira                                                          ITA Finance


  Por quê isso ocorre?
  Porque investir envolve comparar a Taxa Interna de Retorno de um projeto com o custo de capital.
  Se o custo de capital sobe (via aumento da taxa básica), muitos projetos deixam de ser viáveis.

Matematicamente, se um projeto tem fluxo esperado 𝐹𝐶𝑡 e custo de capital 𝑘, seu valor é:

                                                     𝑛
                                                    ∑︁    𝐹𝐶𝑡
                                               𝑉=
                                                    𝑡=1
                                                        (1 + 𝑘) 𝑡

Se 𝑘 aumenta, o denominador cresce, o valor presente diminui e o projeto pode ter valor presente líquido
negativo. Logo, juros altos reduzem investimento produtivo.
Obs.: Assuntos como Taxa Interna de Retorno, Valor Presente Líquido e Custo de Capital serão formalmente
melhor abordados no capítulo seguinte.

Gastos do Governo (𝐺)

São as despesas do setor público com bens e serviços. Não incluem transferências como Bolsa Família ou
aposentadorias, pois essas já entram no consumo quando gastas pelas famílias.
O governo pode utilizar política fiscal expansionista para estimular o PIB. No entanto, se o aumento de gastos
gerar aumento da dívida pública e risco fiscal, isso pode elevar a curva de juros longa (tal como visto na ETTJ),
aumentando o custo de capital da economia.
Perceba como tudo se conecta.

Exportações Líquidas (𝑁 𝑋)

Definimos como exportação líquida:


                                                 𝑁𝑋 = 𝑋 − 𝑀

Onde:

• 𝑋 são exportações
• 𝑀 são importações

Assim, conseguimos metrificar o impacto no PIB da Balança Comercial do país com o exterior. Sendo esta
extremamente sensível ao valor da moeda, ou seja, o câmbio.
Se o câmbio se desvaloriza, os produtos brasileiros ficam mais baratos no exterior. Isso tende a aumentar 𝑋 e
reduzir 𝑀, elevando 𝑁 𝑋 e contribuindo positivamente para o PIB.
Por outro lado, moeda fraca encarece importações e pode pressionar a inflação. Novamente, vemos o trade-off
macroeconômico.

1.5.1 PIB Nominal vs. PIB Real

O PIB pode crescer por dois motivos:
1) A economia produziu mais bens e serviços.
2) Os preços subiram.
Para separar essas duas coisas, utilizamos o conceito de PIB Real.


                                                       7

## Page 8

Aula 0 — Macroeconomia e Mat. Financeira                                                     ITA Finance



                                                     𝑃𝐼 𝐵 𝑁𝑜𝑚𝑖𝑛𝑎𝑙
                                     𝑃𝐼 𝐵 𝑅𝑒𝑎𝑙 =                                                        (2)
                                                   𝐼𝑛𝑑𝑖𝑐𝑒 𝑑𝑒 𝑃𝑟𝑒𝑐𝑜𝑠
O crescimento relevante para análise econômica é o crescimento real, pois representa aumento de produção e
renda, não apenas inflação.

1.5.2 Hiato do Produto e Ciclo Econômico

Existe um conceito central chamado Hiato do Produto, que representa a diferença entre o PIB efetivo e o PIB
potencial do país.
O PIB potencial é o nível máximo de produção que a economia consegue sustentar sem gerar pressão
inflacionária.

• Se o PIB efetivo está acima do potencial, temos hiato positivo. A economia está "aquecida". Isso tende a
  gerar inflação.
• Se o PIB efetivo está abaixo do potencial, temos hiato negativo. Há desemprego elevado e capacidade
  ociosa.

O Banco Central observa o hiato para decidir a política monetária. Se a economia está superaquecida, ele
sobe juros. Se está deprimida, ele reduz juros.

                 PIB
                                                                   PICO


                                    PICO
                                                                                 recessão

                                                 recessão
                                                                   recuperação
                   expansão




                                    depressão
                                                   VALE

                                                                                  Tempo


1.5.3 PIB e Mercado Financeiro

Por que o investidor precisa entender PIB? Porque crescimento econômico afeta diretamente o crescimento
de receitas das empresas. Se o PIB cresce 1%, dificilmente o lucro agregado das empresas crescerá 20% de
forma sustentável.
Além disso, o crescimento esperado influencia o componente 𝑔 do Modelo de Gordon (fique tranquilo, você
não precisa saber o que é isso ainda!) utilizado para precificar o valor das companhias na perpetuidade:

                                                       𝐹𝑙𝑢𝑥𝑜1
                                                𝑃𝑉 =
                                                        𝑖−𝑔

Se as expectativas de crescimento (𝑔) sobem, o valor presente aumenta. Se expectativas de recessão surgem,
𝑔 cai e o valor justo das empresas diminui. Portanto, o PIB não é apenas uma estatística macro: ele está
diretamente embutido no valuation.

                                                       8

## Page 9

Aula 0 — Macroeconomia e Mat. Financeira                                                        ITA Finance


2 A Matéria-Prima do Mercado: Veículos de Investimento
Antes de aplicar as ferramentas de matemática financeira para precificar ativos, precisamos conhecer os
instrumentos disponíveis. O mercado financeiro, em sua essência, é um grande "aplicativo de encontros"que
conecta dois perfis de pessoas ou empresas:

• Agentes Superavitários: Aqueles que gastam menos do que ganham e têm dinheiro sobrando. Eles querem
  multiplicar esse capital.
• Agentes Deficitários: Aqueles que precisam de dinheiro hoje para consumir ou investir (ex: uma empresa
  querendo construir uma fábrica, o governo querendo construir uma rodovia, ou uma família querendo
  comprar uma casa).

Os Veículos de Investimento são os contratos que formalizam essa transferência de dinheiro. No mercado
institucional (Investment Banking, Asset Management, Private Equity), dividimos fundamentalmente o mundo
em duas grandes prateleiras: Dívida (Renda Fixa) e Equity (Renda Variável).

2.1 A Dicotomia Clássica: Renda Fixa vs. Renda Variável

A diferença fundamental entre as duas classes não está apenas na oscilação do preço, mas na estrutura de
capital (ordem de preferência em caso de falência da empresa) e na natureza da sua relação com o emissor.

• Renda Fixa (Dívida/Crédito): Você atua como credor (quem empresta o dinheiro). Há uma promessa
  legal de pagamento do valor principal acrescido de juros em uma data futura. O risco principal aqui é
  o Risco de Crédito (a chance de levar um calote). Em caso de falência da empresa, os credores são os
  primeiros a receber o que sobrou da liquidação dos ativos.
• Renda Variável (Equity): Você atua como sócio. Você compra uma fração da empresa. Não há data de
  vencimento, promessa de retorno ou devolução do principal. Você tem direito ao fluxo de caixa residual
  (lucros/dividendos) apenas após o pagamento de todos os funcionários, fornecedores, impostos e credores.
  Por assumir o maior risco, o acionista exige a maior taxa de retorno.

2.2 O Mundo da Renda Fixa: Títulos Públicos e Privados

2.2.1 Títulos Públicos Federais (A Taxa Livre de Risco)

São instrumentos de dívida emitidos pelo Tesouro Nacional. Quando o governo arrecada menos impostos do
que gasta, ele emite esses títulos para financiar o déficit. Como o governo tem a máquina de imprimir dinheiro
e arrecadar impostos, considera-se que o risco de calote na própria moeda é praticamente nulo. Logo, eles
representam a taxa livre de risco (𝑟 𝑓 ) da economia.

• Tesouro Selic (LFT): Título pós-fixado. A rentabilidade acompanha a taxa Selic diária. Como o rendimento
  acompanha o juro do dia, seu preço de tela quase não sofre oscilações. É o "porto seguro"do mercado,
  usado para reserva de emergência e caixa de fundos.
• Tesouro Prefixado (LTN e NTN-F): O investidor sabe exatamente a taxa nominal anual no momento da
  compra (ex: 12% a.a.). Se você segurar até o vencimento, receberá exatamente essa taxa. Porém, antes
  do vencimento, ele sofre com a Marcação a Mercado (se os juros da economia sobem, o preço do seu
  título cai para se ajustar à nova realidade). A NTN-F é idêntica, mas paga os juros ao longo do caminho em
  cupons semestrais.
• Tesouro IPCA+ (NTN-B): Paga a variação da inflação (IPCA) acrescida de uma taxa de juros real prefixada
  (ex: IPCA + 6% a.a.). Protege o poder de compra do investidor no longo prazo. É a principal referência
  para o Custo de Capital de longo prazo em modelos de Valuation.


                                                      9

## Page 10

Aula 0 — Macroeconomia e Mat. Financeira                                                         ITA Finance


  O Risco da Renda "Fixa"e a Marcação a Mercado (MtM)
  A Renda Fixa só é fixa se o título for levado até o vencimento. Diariamente, os títulos são reprecificados a
  mercado pelas tesourarias com base na curva de juros do dia. Se você comprou um título que paga 10%
  a.a. e, no dia seguinte, o governo passa a oferecer 12% a.a. pelo mesmo risco, ninguém comprará o
  seu título antigo pelo preço que você pagou. O preço do seu título cai imediatamente para que, para o
  novo comprador, a rentabilidade seja equivalente aos 12%. Compreender a MtM é a base da gestão de
  tesourarias e fundos de renda fixa.

2.2.2 Títulos de Emissão Bancária

Aqui, você empresta dinheiro para um banco, que usará esse recurso para emprestar para terceiros a uma taxa
maior (o spread bancário). Para o investidor pessoa física, muitos desses títulos contam com a proteção do
FGC (Fundo Garantidor de Créditos), que devolve até R$ 250 mil por CPF em caso de quebra do banco.

• Poupança: O veículo mais básico do país. Rende historicamente muito pouco (70% da Selic quando a Selic
  está ≤ 8,5%, ou 0,5% a.m. + TR se a Selic for maior). Institucionalmente, é irrelevante para rentabilizar
  portfólios.
• CDB (Certificado de Depósito Bancário): Título padrão dos bancos. Pode ser prefixado, atrelado à
  inflação ou, o mais comum, pagar um percentual do CDI (ex: 110% do CDI).
• LCI e LCA: Letras de Crédito Imobiliário e do Agronegócio. O banco capta esse dinheiro e é obrigado pelo
  Banco Central a emprestá-lo especificamente para o setor imobiliário ou agrícola. O incentivo governamental
  é que elas são isentas de Imposto de Renda para pessoa física.
• Letra Financeira (LF): Instrumento de captação de longo prazo dos bancos. Possui prazo mínimo de 2
  anos, exige valores altíssimos de aporte e não tem cobertura do FGC. É amplamente operada por fundos
  institucionais que avaliam o risco de quebra daquele banco específico.

2.2.3 Títulos de Emissão Corporativa (Crédito Privado / Debt)

Por que uma grande empresa (como a Vale ou a Petrobras) pediria dinheiro emprestado no mercado e não em
um banco? Porque o banco cobra caro. Acessar os investidores diretamente via mercado de capitais corta o
intermediário (o banco) e barateia a dívida da empresa. É o pão de cada dia das áreas de Debt Capital Markets
(DCM) dos Bancos de Investimento.

• Debêntures: Títulos de dívida de médio/longo prazo emitidos por empresas (Sociedades Anônimas).
  Podem ter garantias reais (a fábrica da empresa fica como garantia) ou não. As chamadas Debêntures
  Incentivadas (Lei 12.431) são usadas para financiar obras de infraestrutura (rodovias, energia, saneamento)
  e, para atrair dinheiro, são isentas de IR para pessoas físicas.
• Notas Comerciais (Commercial Papers): Instrumentos de dívida de curto prazo (geralmente até 360
  dias), emitidos pelas empresas para resolver problemas rápidos de fluxo de caixa ou capital de giro, sem as
  burocracias pesadas de uma emissão de debênture.

2.2.4 Securitização: CRI, CRA e FIDC

Securitizar é o ato de transformar fluxos de pagamentos futuros, pulverizados e ilíquidos (que não podem ser
negociados em bolsa) em valores mobiliários negociáveis (títulos).
Imagine uma construtora que vendeu 100 apartamentos na planta. Os compradores vão pagar em 10 anos. A
construtora tem um "contas a receber"enorme, mas precisa de dinheiro vivo hoje para subir o prédio. Ela cede
esses recebíveis para uma "Securitizadora", que "empacota"essas dívidas e emite um título no mercado. Os
investidores compram o título (dando o dinheiro à vista para a construtora) e passam a receber as parcelas


                                                      10

## Page 11

Aula 0 — Macroeconomia e Mat. Financeira                                                      ITA Finance


mensais dos donos dos apartamentos.

• CRI e CRA: Certificados de Recebíveis Imobiliários e do Agronegócio. Utilizam a mesma lógica do exemplo
  acima, empacotando aluguéis, financiamentos de imóveis ou vendas de safras futuras e financiamentos de
  tratores. Também são isentos de IR para pessoa física.
• FIDC (Fundo de Investimento em Direitos Creditórios): É um fundo (muito usado por Assets)
  especializado em comprar recebíveis. Uma rede de varejo que vende no crediário pode "vender"todos os
  seus boletos futuros para um FIDC em troca de dinheiro hoje (com deságio).

  Estrutura de Capital: As Cotas de um FIDC
  Para proteger os investidores, os FIDCs fatiam o risco usando o conceito de Subordinação:
  • Cotas Seniores: Os primeiros a receber quando os boletos são pagos. Têm baixíssimo risco e
    rentabilidade menor.
  • Cotas Mezanino: Risco e retorno intermediários.
  • Cotas Subordinadas: É o "colchão". Se houver calote (alguém não pagar o crediário), a cota
    subordinada absorve o prejuízo primeiro. Em compensação, se todo mundo pagar, eles ficam com todo
    o lucro excedente da operação. Normalmente, o próprio dono da loja que originou a dívida é obrigado a
    comprar a cota subordinada para garantir que ele tenha incentivo em fazer boas análises de crédito de
    seus clientes ("Skin in the game").


2.3 O Mundo da Renda Variável e Derivativos

2.3.1 Ações (Mercado de Capitais / Equity)

Uma ação representa a menor fração do capital social de uma S.A. No ambiente de Equity Capital Markets
(ECM), empresas fazem o seu IPO (Oferta Pública Inicial) para captar bilhões e expandir agressivamente. No
Brasil, existem dois tipos principais:

• Ações Ordinárias (ON - final 3): Dão direito a Voto nas assembleias da empresa. É a ação de quem quer
  ser de fato dono e influenciar o negócio.
• Ações Preferenciais (PN - final 4): Não dão direito a voto, mas dão Preferência na hora de receber os
  lucros (Dividendos) e, caso a empresa quebre, são ressarcidos antes dos acionistas ordinários.

2.3.2 BDRs (Brazilian Depositary Receipts)

Se você quer ser sócio da Apple, Google ou Disney, não precisa abrir conta no exterior e mandar dólares.
Você compra um BDR na bolsa brasileira (B3). O BDR é um "recibo"emitido por um grande banco no Brasil
que possui as ações originais compradas lá nos EUA guardadas em um cofre (custódia). O preço do BDR
oscila com base em duas coisas: a cotação da ação lá fora e a cotação do Dólar aqui dentro.

2.3.3 Derivativos

São contratos cujo preço "deriva"do comportamento de outro ativo (o ativo subjacente: dólar, juros, milho,
Ibovespa). Servem para duas coisas: Especulação (apostar direcionalmente com muita alavancagem) ou
Hedging (proteção).

• Mercado Futuro: Compromisso inadiável de comprar ou vender algo no futuro por um preço travado hoje.
  Ex: Um agricultor trava o preço do seu milho para daqui a 6 meses para se proteger da queda dos preços.
• Opções (Calls e Puts): Como o nome diz, dão o direito (mas não a obrigação) de comprar (Call) ou vender
  (Put) algo por um preço predeterminado. O investidor paga um "prêmio"(como se fosse um seguro de carro)


                                                    11

## Page 12

Aula 0 — Macroeconomia e Mat. Financeira                                                      ITA Finance


  para ter essa opção.
• Swaps: Troca de indexadores. Ex: Uma empresa aérea que ganha em Reais (vendendo passagens), mas tem
  dívidas em Dólares (arrendamento de aviões), pode fazer um Swap com um banco para trocar a variação do
  Dólar pelo CDI, protegendo seu balanço e travando seu custo.

2.4 A Indústria de Fundos de Investimento

Gerir dezenas de títulos, analisar balanços de empresas e calcular curva de juros consome tempo e exige
expertise de alto nível. Para isso existem os Fundos de Investimento. Pense em um fundo como um
Condomínio de Prédio:

• Os moradores são os Cotistas (investidores que colocam dinheiro).
• O dinheiro de todo mundo é somado para comprar um conjunto de ativos (A Carteira do Fundo).
• O Administrador é o síndico: cuida da parte chata, burocrática, jurídica e contábil.
• O Gestor (A Asset Management) é o cérebro: é a equipe de analistas (onde muitos alunos do ITA vão
  trabalhar) que decide o que o fundo vai comprar e vender todo dia.

Para pagar esses profissionais, o fundo cobra a Taxa de Administração (um percentual fixo anual sobre todo
o dinheiro) e a Taxa de Performance (um prêmio, geralmente de 20%, sobre tudo o que o fundo render acima
de um indicador de referência, como o CDI ou Ibovespa).

2.4.1 Principais Classes de Fundos

1. Fundos de Renda Fixa: Compram TPFs e crédito privado. Foco em estabilidade.
2. Fundos de Ações (FIA): Devem investir no mínimo 67% da carteira em ações. O trabalho do gestor (Stock
   Picking) é comprar empresas boas e vender empresas ruins.
3. Fundos Multimercado (FIM): São os "Hedge Funds"brasileiros. Têm mandato livre. Podem comprar
   ações, vender dólar futuro, operar juros, comprar ouro. São altamente dependentes da habilidade dos
   gestores em ler o cenário macroeconômico.
4. ETFs (Exchange Traded Funds): Fundos de "gestão passiva". Em vez de pagar um gestor caro para tentar
   bater o mercado, o ETF usa robôs para simplesmente copiar a composição de um índice (como o Ibovespa
   ou o S&P 500) e cobra uma taxa baixíssima. São negociados diretamente na bolsa como se fossem ações.

2.5 Veículos Estruturados e Alternativos

• Fundos Imobiliários (FII): O cotista se torna dono de uma fração de grandes propriedades (Shoppings,
  Galpões Logísticos, Lajes Corporativas) ou de recebíveis imobiliários (CRIs). A mágica dos FIIs no Brasil
  é que eles são obrigados por lei a distribuir 95% do lucro em caixa semestralmente (na prática, o mercado
  paga mensalmente), e esses "aluguéis"são isentos de IR para a pessoa física.
• FIAGRO: Segue a mesma legislação e lógica do FII, mas focado no agronegócio. Compram terras agrícolas
  ou, mais comumente, financiam os produtores rurais através da compra de CRAs.
• FIP (Fundo de Investimento em Participações): O veículo primário das grandes firmas de Private Equity
  e Venture Capital. É um fundo de capital fechado que capta dinheiro de multimilionários e fundos de pensão
  para comprar o controle de empresas que não estão na bolsa de valores. O objetivo é reestruturar a empresa
  durante 5 a 10 anos e depois vendê-la com um lucro massivo (seja abrindo capital num IPO ou vendendo
  para um concorrente estratégico).
• COE (Certificado de Operações Estruturadas): Muito oferecido em corretoras para o varejo. É um
  "pacote"emitido por um banco que combina Renda Fixa com Derivativos. Costuma prometer "ganhos de
  bolsa com capital protegido". Alerta Institucional: Muitas vezes embutem taxas ocultas altíssimas a favor


                                                    12

## Page 13

Aula 0 — Macroeconomia e Mat. Financeira                                                      ITA Finance


  do banco emissor, limitando o potencial de lucro do investidor.
• Criptoativos e Tokenização (RWA): Ativos baseados em blockchain (como Bitcoin, que atua como reserva
  de valor digital, e Ethereum, voltado para contratos inteligentes). No mercado institucional, a grande
  revolução não está na especulação da moeda, mas no RWA (Real World Assets) - Tokenização de Ativos.
  A ideia é transformar direitos tradicionais (como um CRI, uma debênture ou a matrícula de um imóvel) em
  tokens digitais, reduzindo drasticamente o custo jurídico e burocrático de emissão e liquidação, removendo
  cartórios e bancos do meio do caminho.




                                                    13

## Page 14

Aula 0 — Macroeconomia e Mat. Financeira                                                      ITA Finance


3 Matemática Financeira: O Valor do Dinheiro no Tempo
Em Engenharia, 1kg de aço hoje é igual a 1kg de aço amanhã (desconsiderando oxidação). Em Finanças, R$
100 hoje ≠ R$ 100 amanhã. Dinheiro tem uma dimensão temporal. O elo que conecta o presente ao futuro é
a Taxa de Juros.

3.1 Juros: O Preço do Tempo

Existem três motivos para o dinheiro valer mais hoje:

1. Preferência Temporal: O ser humano prefere consumir agora a consumir depois. Para adiar o consumo,
   ele exige compensação.
2. Inflação: O dinheiro perde valor.
3. Risco: A promessa de pagamento futuro pode não ser cumprida.

3.2 Regimes de Capitalização

3.2.1 Juros Simples (Crescimento Linear)

O juro incide apenas sobre o capital inicial (𝑃𝑉). Não há "juros sobre juros".

                                                 𝐹𝑉 = 𝑃𝑉 × (1 + 𝑖 · 𝑛)                                   (3)

*Onde: FV = Valor Futuro, PV = Valor Presente, i = taxa, n = tempo.*
Uso Prático: Desconto de duplicatas (bancos) e pro-rata de juros em períodos muito curtos. Raramente usado
em Valuation.

3.2.2 Juros Compostos (Crescimento Exponencial)

O juro incide sobre o montante acumulado. É o padrão do mercado financeiro e da natureza (crescimento
populacional, bactérias, dívida).
                                        𝐹𝑉 = 𝑃𝑉 × (1 + 𝑖) 𝑛                                       (4)

3.3 Taxa Nominal vs. Taxa Real (Equação de Fisher)

Taxa de juros real é o indicador que representa o verdadeiro ganho em um investimento, pois subtrai do
rendimento os impactos da inflação. Dessa forma, o investidor pode analisar o potencial de um ativo ao olhar
a taxa nominal informada na contratação e a projeção de inflação para o período.
A relação correta é multiplicativa, pois a inflação corrói o principal E os juros.


                                   (1 + 𝑖 𝑛𝑜𝑚𝑖𝑛𝑎𝑙 ) = (1 + 𝑟 𝑟 𝑒𝑎𝑙 ) × (1 + 𝜋𝑖𝑛 𝑓 𝑙𝑎𝑐𝑎𝑜 )                (5)

Isolando a taxa real (𝑟 𝑟 𝑒𝑎𝑙 ):
                                                           1 + 𝑖 𝑛𝑜𝑚𝑖𝑛𝑎𝑙
                                              𝑟 𝑟 𝑒𝑎𝑙 =                   −1                             (6)
                                                          1 + 𝜋𝑖𝑛 𝑓 𝑙𝑎𝑐𝑎𝑜




                                                             14

## Page 15

Aula 0 — Macroeconomia e Mat. Financeira                                                        ITA Finance


  Exemplo Numérico: A Ilusão da Poupança
  Suponha que a Poupança renda 6% a.a. (𝑖 𝑛𝑜𝑚𝑖𝑛𝑎𝑙 ) e a inflação seja 5% a.a. (𝜋).
  Cálculo de padaria: 6% − 5% = 1% de ganho real.
  Cálculo Engenheiro (Fisher):

                                              1, 06
                                  𝑟 𝑟 𝑒𝑎𝑙 =         − 1 = 1, 0095 − 1 = 0, 95%
                                              1, 05

  O ganho real é menor do que a subtração simples sugere. Se a inflação for maior que o rendimento nominal,
  temos Juro Real Negativo (destruição de riqueza), mesmo que o saldo bancário nominal aumente.


3.4 Séries Uniformes (Anuidades)

Como calculamos o valor presente de um fluxo de pagamentos iguais (ex: parcela de um financiamento,
aluguel, cupom de um título)? Estamos lidando com uma soma:

                                           𝑃𝑀𝑇         𝑃𝑀𝑇               𝑃𝑀𝑇
                                  𝑃𝑉 =            1
                                                    +         2
                                                                + ... +
                                          (1 + 𝑖)     (1 + 𝑖)           (1 + 𝑖) 𝑛

Isso é a soma de uma Progressão Geométrica (P.G.).

• Primeiro termo (𝑎 1 ): 𝑃1+𝑖
                           𝑀𝑇

• Razão (𝑞): 1+𝑖
              1


Esta fórmula é a base da **Tabela Price** usada em financiamentos imobiliários.

3.5 Perpetuidades e o Modelo de Gordon

E se a série for infinita (𝑛 → ∞)? Empresas, teoricamente, têm vida indeterminada. Para avaliá-las (Valuation),
assumimos que elas gerarão caixa para sempre.

3.5.1 Perpetuidade Simples

Se 𝑛 → ∞, o termo (1 + 𝑖) −𝑛 tende a zero (desde que 𝑖 > 0). A fórmula da anuidade colapsa para:

                                                          𝐹𝑙𝑢𝑥𝑜
                                                   𝑃𝑉 =                                                      (7)
                                                            𝑖
Pois teremos uma soma de PG infinita de razão 0 > 𝑞 > 1.

Exemplo: Quanto vale um imóvel que paga R$ 10.000 de aluguel por ano para sempre, se o custo de
oportunidade (juro) for 10%? 𝑃𝑉 = 10.000/0, 10 = 𝑅$100.000.

3.5.2 Perpetuidade com Crescimento (Gordon Growth Model)

Empresas tendem a crescer (devido à inflação e ganhos reais). Se o fluxo cresce a uma taxa constante 𝑔
(growth):
                                       𝐹𝑙𝑢𝑥𝑜 1 𝐹𝑙𝑢𝑥𝑜1 (1 + 𝑔)
                                𝑃𝑉 =           +                + ...
                                         1+𝑖        (1 + 𝑖) 2
Essa é uma P.G. infinita com razão 𝑞 = 1+𝑔
                                       1+𝑖 . Para a série convergir, precisamos que 𝑞 < 1, ou seja, 𝑖 > 𝑔.




                                                        15

## Page 16

Aula 0 — Macroeconomia e Mat. Financeira                                                         ITA Finance


  Fórmula de Gordon
                                                       𝐹𝑙𝑢𝑥𝑜 1
                                                𝑃𝑉 =                                                      (8)
                                                        𝑖−𝑔

  Sensibilidade (O Perigo da Taxa de Juros)
  Observe o denominador (𝑖 − 𝑔). Se 𝑖 (taxa de desconto/risco) sobe um pouco, o denominador aumenta
  e o 𝑃𝑉 despenca. É por isso que ações de tecnologia (que têm muito valor no futuro distante) caem
  drasticamente quando o Banco Central sobe os juros. A matemática da perpetuidade é implacável.


3.6 A Formação da Taxa de Desconto: De onde vem o "k"?

Quando descontamos fluxos de caixa para o presente, utilizamos uma taxa chamada 𝑘 (custo de capital). Essa
taxa não surge do nada. Ela é determinada pelo ambiente macroeconômico e pelo risco do ativo.
A estrutura mais simples para entender essa taxa é:


                                          𝑘 = 𝑟 𝑓 + Prêmio de Risco                                         (9)

Onde:
𝑟 𝑓 é a taxa livre de risco. Ela representa o retorno de um ativo considerado praticamente sem risco de crédito.
No Brasil, utilizamos frequentemente NTN-Bs longas como proxy. Nos Estados Unidos, utiliza-se o Treasury
Bond de 10 anos.
O Prêmio de Risco é a compensação exigida pelo investidor por abrir mão da segurança e assumir incerteza
sobre fluxos futuros.

  Insight: O Risco que o Mercado Remunera
  Um conceito fundamental de finanças (que baseia o modelo CAPM que estudaremos mais pra frente) é
  que o mercado não remunera o risco que pode ser diversificado (risco idiossincrático, como o CEO
  da empresa renunciar ou uma fábrica quebrar). O prêmio de risco existe apenas para compensar o risco
  sistêmico (que afeta a economia como um todo, como crises globais ou choques de juros).

Intuitivamente, a equação de 𝑘 diz o seguinte: o investidor só aceita correr risco se for remunerado acima do
retorno seguro. Se a NTN-B longa paga IPCA + 6%, por que alguém investiria em ações esperando 6%? A
resposta é simples: não investiria. Ele exigirá algo maior.
Observe como isso conecta macro a valuation. Se o Banco Central sobe os juros e a curva longa sobe, 𝑟 𝑓
aumenta. Mesmo que o risco da empresa não tenha mudado, 𝑘 aumenta. Se 𝑘 aumenta, o valor presente dos
fluxos cai.
Essa é a transmissão final da política monetária até o preço das ações.




                                                       16

## Page 17

Aula 0 — Macroeconomia e Mat. Financeira                                                      ITA Finance


3.7 Métricas de Análise de Investimentos

                                                                          𝐹𝐶𝑛
                                                     𝐹𝐶4
                                   𝐹𝐶2
                            𝐹𝐶1             𝐹𝐶3




                                                               ...               Tempo (𝑡)
                     0        1      2       3        4                    𝑛




                −𝐼0 (Capex)


Para decidir se um projeto (ou empresa) é viável, projetamos o Fluxo de Caixa Livre e aplicamos as seguintes
métricas, agora usando a taxa 𝑘 definida anteriormente como régua:

3.7.1 VPL (Valor Presente Líquido) / NPV

Soma de todos os fluxos futuros trazidos a valor presente descontados pelo custo de oportunidade (𝑘), muitas
vezes denominado Taxa Mínima de Atratividade.
                                                           𝑛
                                                          ∑︁    𝐹𝐶𝑡
                                         𝑉 𝑃𝐿 = −𝐼0 +
                                                          𝑡=1
                                                              (1 + 𝑘) 𝑡

Regra: Se 𝑉 𝑃𝐿 > 0, o projeto cria valor.

3.7.2 TIR (Taxa Interna de Retorno) / IRR

É a taxa intrínseca do projeto. Matematicamente, é a raiz da equação que zera o VPL:
                                                      𝑛
                                                     ∑︁     𝐹𝐶𝑡
                                         0 = −𝐼0 +
                                                     𝑡=1
                                                         (1 + 𝑇 𝐼 𝑅) 𝑡


  O Duelo: VPL vs. TIR
  O VPL é superior à TIR tecnicamente. Por quê?
  • Premissa de Reinvestimento: A TIR assume que os fluxos intermédios são reinvestidos à própria TIR
    (muitas vezes irrealista). O VPL assume reinvestimento ao custo de capital (mercado).
  • Escala: Um projeto de TIR 100% que lucra R$ 10 é pior que um projeto de TIR 20% que lucra R$ 1
    milhão. O VPL captura a magnitude financeira.


3.8 Duration: Sensibilidade a Juros

Quando a taxa de juros varia, o preço de um ativo varia de forma não linear. A Duration mede a sensibilidade
do preço de um ativo a uma variação na taxa de desconto.
Para entender a Macaulay Duration (𝐷 𝑚𝑎𝑐 ) de forma rigorosa e intuitiva, imagine-a como o Centro de
Massa dos fluxos de caixa de um ativo no tempo.
Dado o preço de um ativo (𝑃) como o valor presente de seus fluxos de caixa (𝐹𝐶𝑡 ) descontados a uma taxa 𝑦


                                                      17

## Page 18

Aula 0 — Macroeconomia e Mat. Financeira                                                      ITA Finance


(Yield to Maturity):
                                                      𝑛
                                                     ∑︁     𝐹𝐶𝑡
                                            𝑃(𝑦) =                                                     (10)
                                                      𝑡=1
                                                          (1 + 𝑦) 𝑡

A Macaulay Duration é a média ponderada dos prazos de recebimento, onde o "peso"de cada período 𝑡 é a
proporção que o valor presente daquele fluxo representa no preço total:

                                                      𝑛
                                                                " 𝐹𝐶𝑡 #
                                                                 (1+𝑦) 𝑡
                                                     ∑︁
                                           𝐷 𝑚𝑎𝑐 =         𝑡·                                          (11)
                                                     𝑡=1
                                                                 𝑃(𝑦)


Quanto mais "pesados"(maiores) e mais distantes no futuro forem os fluxos, mais o centro de massa se desloca
para a direita. Ativos de Growth têm seu centro de massa muito no futuro, logo, possuem alta duration.

3.8.1 A Matemática da Sensibilidade (Modified Duration)

Para descobrir o impacto direto no preço do ativo quando o Banco Central altera os juros, precisamos derivar
a função preço em relação à taxa 𝑦:
                                      𝑛                         𝑛
                               𝑑𝑃    ∑︁   𝑡 · 𝐹𝐶𝑡          1 ∑︁ 𝑡 · 𝐹𝐶𝑡
                                  =−                 = −                                               (12)
                               𝑑𝑦    𝑡=1
                                         (1 + 𝑦) 𝑡+1     1 + 𝑦 𝑡=1 (1 + 𝑦) 𝑡


Dividindo ambos os lados pelo Preço (𝑃) para obtermos a variação percentual do ativo:

                                                     𝑛
                                                           " 𝐹𝐶𝑡 #
                                      1 𝑑𝑃      1 ∑︁        (1+𝑦) 𝑡
                                           =−           𝑡·                                             (13)
                                      𝑃 𝑑𝑦    1 + 𝑦 𝑡=1       𝑃
                                                    |      {z       }
                                                                  𝐷𝑚𝑎𝑐


Definimos então a Modified Duration (𝐷 𝑚𝑜𝑑 ), que é a medida prática da alavancagem de juros:

                                           𝐷 𝑚𝑎𝑐    Δ𝑃
                                 𝐷 𝑚𝑜𝑑 =         =⇒    ≈ −𝐷 𝑚𝑜𝑑 · Δ𝑦                                   (14)
                                           1+𝑦       𝑃

Isso prova matematicamente o risco: um aumento na taxa (Δ𝑦 > 0) gera uma queda percentual no preço
diretamente proporcional à Duration do ativo.

3.8.2 Duration de uma Perpetuidade (Exemplo Prático)

Para uma perpetuidade simples (𝐹𝐶𝑡 = 𝑃𝑀𝑇 constante para 𝑡 → ∞), sabemos que 𝑃 = 𝑃 𝑀𝑇
                                                                                  𝑦 . Derivando em
relação a 𝑦:
                                          𝑑𝑃       𝑃𝑀𝑇
                                              =− 2
                                           𝑑𝑦       𝑦
A variação percentual do preço é:
                                                       𝑃 𝑀𝑇
                                           1 𝑑𝑃 − 𝑦 2      1
                                                = 𝑃 𝑀𝑇 = −
                                           𝑃 𝑑𝑦     𝑦
                                                           𝑦

Como vimos que 𝐷 𝑚𝑜𝑑 = − 𝑃1 𝑑𝑑𝑦𝑃 , concluímos que para uma perpetuidade 𝐷 𝑚𝑜𝑑 = 1𝑦 . Lembrando que
𝐷 𝑚𝑎𝑐 = 𝐷 𝑚𝑜𝑑 · (1 + 𝑦), chegamos à fórmula exata da Macaulay Duration para a perpetuidade:

                                                            1+𝑦
                                               𝐷 𝑚𝑎𝑐 =                                                 (15)
                                                             𝑦


                                                      18

## Page 19

Aula 0 — Macroeconomia e Mat. Financeira                                                       ITA Finance


Se a taxa de desconto é 𝑦 = 10%:
                                                    1, 10
                                          𝐷 𝑚𝑎𝑐 =         = 11 anos
                                                    0, 10
                                    11
A Modified Duration será 𝐷 𝑚𝑜𝑑 = 1,10  = 10. Na prática: se a taxa subir 1 ponto percentual (Δ𝑦 = +1%), o
preço da perpetuidade sofrerá uma queda imediata de aproximadamente 10%. Ativos longos são violentamente
penalizados por altas de juros.

3.8.3 Duration e a Marcação a Mercado na Renda Fixa

Na Renda Fixa, a Duration é o motor matemático por trás da Marcação a Mercado (MtM). Como vimos, o
preço de um título é inversamente proporcional à taxa de juros exigida pelo mercado, e a intensidade dessa
variação é ditada pela Duration.
Para visualizar o "centro de massa"em títulos públicos, compare dois cenários:

1. Título Zero Cupom (Ex: LTN / Tesouro Prefixado): Como não há pagamento de juros intermediários, o
   único fluxo de caixa ocorre no vencimento. O centro de massa está exatamente no final. Logo, a Macaulay
   Duration é igual ao prazo do título (𝐷 𝑚𝑎𝑐 = 𝑛). Um título de 10 anos sem cupom tem duration de 10
   anos. É o ativo de Renda Fixa mais volátil possível para aquele prazo.
2. Título com Cupom (Ex: NTN-F / Prefixado com Juros Semestrais): Os pagamentos semestrais
   de cupons "puxam"o centro de massa para a esquerda (mais perto do presente). Logo, a Duration é
   estritamente menor que o prazo de vencimento (𝐷 𝑚𝑎𝑐 < 𝑛).

  A Dor da Marcação a Mercado
  Se uma mesa de operações compra uma LTN (Zero Cupom) de 10 anos com 𝑦 = 10% a.a., o 𝐷 𝑚𝑜𝑑 é
  aproximadamente 9, 09. Se no dia seguinte estourar uma crise fiscal e o mercado passar a exigir 12% a.a.
  (Δ𝑦 = +200 bps), o preço do título na tela da tesouraria cairá quase 18% em um único dia (−9, 09 × 0, 02).
  Embora seja "Renda Fixa", o risco de mercado no curto prazo é comparável ao mercado de ações.

3.8.4 A "Duration"do Equity: Value vs. Growth

Embora ações não tenham vencimento fixo, o conceito de Duration se aplica perfeitamente à Renda Variável.
Se modelarmos uma ação como uma perpetuidade de fluxos de caixa, a inclinação de crescimento (𝑔) e a
distribuição dos fluxos no tempo definem a sensibilidade da empresa aos juros.
Isso explica a divisão clássica do mercado de ações e a rotação de portfólios promovida pelas Assets:

• Empresas de Valor (Value Stocks): São empresas maduras, como bancos, elétricas e saneamento. Elas
  não crescem muito, mas geram caixa e pagam altos dividendos hoje. Os fluxos de caixa são pesados no
  curto prazo. Seu centro de massa está mais próximo do presente. Possuem Baixa Duration. Sofrem menos
  quando os juros sobem.
• Empresas de Crescimento (Growth Stocks): São empresas de tecnologia, *startups* de software (SaaS) ou
  e-commerce. Elas queimam caixa hoje (fluxos negativos) e prometem lucros gigantescos apenas no futuro
  distante (ano 10 para frente). Seu centro de massa está espremido muito lá na frente. Possuem Altíssima
  Duration.




                                                     19

## Page 20

Aula 0 — Macroeconomia e Mat. Financeira                                                    ITA Finance


  O Esmagamento do Setor Tech

 É por isso que as ações de tecnologia ("Growth") são as primeiras a colapsar quando o Banco Central
 (FED ou COPOM) inicia um ciclo de alta de juros (Aperto Monetário). Ao elevar a taxa 𝑦 (denominador),
 o desconto sobre os fluxos que estão no ano 10 ou 15 é exponencialmente mais punitivo do que o desconto
 sobre os dividendos que o banco pagará amanhã. A matemática da *Modified Duration* pune o futuro
 com muito mais força do que o presente.


3.9 Do Banco Central ao Preço da Ação

Agora podemos fechar o ciclo completo.
Quando o Banco Central sobe juros, naturalmente a taxa livre de risco sobe, por consequência a curva de
juros futuros tende a abrir. Com isso, o custo de capital (𝑘) sobe. O denominador do VPL aumenta e o valor
presente dos fluxos diminui.
Logo, o preço das ações cai.
Esse mecanismo ocorre mesmo que o lucro da empresa não tenha mudado. Finanças é, fundamentalmente, a
arte de descontar o futuro. E o desconto depende do ambiente macroeconômico.




                                                   20

## Page 21

Aula 0 — Macroeconomia e Mat. Financeira                                                   ITA Finance


4 Exercícios Propostos
Q1. Custo de Oportunidade, Alavancagem e Fricção Tributária. Um aluno do ITA deseja comprar um
    apartamento de R$ 500.000.
    • Opção A: Pagar à vista (descapitalizando-se).
    • Opção B: Financiar 100% a uma taxa efetiva de 9% a.a. e manter o dinheiro investido em uma NTN-B
      que paga IPCA + 6% a.a.
    Considerando uma inflação projetada de 4% a.a. e uma alíquota de Imposto de Renda (IR) de 15% sobre
    o lucro nominal da NTN-B, qual a decisão racional? Qual o spread (ganho/perda) anual em reais gerado
    pela arbitragem?
Q2. Equivalência de Taxas. Um banco oferece um investimento que paga 10% ao semestre. Qual a taxa
    anual equivalente em juros compostos? (Dica: não é 20%).
Q3. Perpetuidade e Sensibilidade. Uma empresa de energia paga dividendos constantes de R$ 10,00/ano
    (sem crescimento). A taxa livre de risco subiu de 10% para 12% devido a uma crise fiscal. Calcule a
    queda percentual no preço justo da ação usando o modelo de perpetuidade simples. Explique a relação
    entre juros e preço de ativos (Duration).
Q4. Política Monetária na Prática. O COPOM subiu a Selic de 2% para 13,75% em um ciclo rápido.
    Explique, utilizando os componentes do PIB (𝑌 = 𝐶 + 𝐼 + 𝐺 + 𝑁 𝑋), por que essa medida tende a
    desacelerar o crescimento econômico no curto prazo.
Q5. Matemática da Aposentadoria. Você quer se aposentar com uma renda perpétua mensal de R$ 10.000
    (valores de hoje). Suponha que, na aposentadoria, você consiga um investimento que pague Juro Real de
    4% a.a.
     (a) Qual o montante ("Number") necessário para gerar essa renda sem consumir o principal?
     (b) Se você tem 20 anos hoje e vai se aposentar aos 50, quanto precisa poupar por mês (começando do
         zero) se seus investimentos durante a acumulação renderem 6% a.a. (reais)?




                                                      21

## Page 22

Aula 0 — Macroeconomia e Mat. Financeira                                                     ITA Finance


5 Gabarito Comentado
R1. Arbitragem. Custo da dívida: 9% a.a. (Nominal). Retorno Bruto do Ativo: (1 + 0, 06) × (1 +
    0, 04) − 1 ≈ 10, 24% a.a. (Nominal). Lucro bruto sobre R$ 500k: 10, 24% × 500.000 = 𝑅$51.200.
    Descontando o IR de 15% sobre o lucro: 51.200 × (1 − 0, 15) = 𝑅$43.520. Retorno Líquido do Ativo:
    43.520/500.000 = 8, 70% a.a. Custo da Dívida em reais: 9% × 500.000 = 𝑅$45.000. Conclusão: O
    spread líquido é negativo (8, 70% < 9, 00%). A arbitragem sumiu devido à fricção tributária. A decisão
    racional é pagar à vista. Perda anual se financiar: 43.520 − 45.000 = −𝑅$1.480.
R2. Taxa Equivalente. (1 + 𝑖 𝑎𝑛𝑜 ) = (1 + 0, 10) 2 = 1, 21. Logo, 𝑖 𝑎𝑛𝑜 = 21%.
R3. Duration/Sensibilidade. Preço inicial (𝑃0 ): 10/0, 10 = 𝑅$100. Preço final (𝑃1 ): 10/0, 12 =
    𝑅$83, 33. Queda de 16, 67%. Conclusão: Aumentos na taxa de juros destroem valor presente de ativos,
    especialmente os de fluxo longo (como ações de crescimento ou títulos longos).
R4. PIB e Juros. O aumento da Selic encarece o crédito e aumenta o custo de oportunidade.
    • Consumo (C): Cai, pois financiar bens duráveis (carros, casas) fica caro.
    • Investimento (I): Cai drasticamente, pois projetos que tinham TIR de 10% agora têm VPL negativo
      (pois o custo de capital subiu para >13%).
    Como 𝐶 e 𝐼 compõem grande parte do PIB, a atividade desacelera.
R5. Aposentadoria. a) Montante necessário: Precisamos converter a taxa anual de 4% para mensal
    (𝑖 𝑚 = (1, 04) 1/12 − 1 ≈ 0, 327%). 𝑉 𝑃 = 𝑃𝑀𝑇/𝑖 → 𝑉 𝑃 = 10.000/0, 00327 ≈ 𝑅$3.058.000.
    b) Acumulação: Temos 𝑉 𝐹 = 3.058.000, 𝑛 = 30 × 12 = 360 meses, 𝑖 = 6% a.a (≈ 0, 486%
                                                  𝑉 𝐹 ×𝑖     3.058.000×0,00486
    a.m.). Usando a fórmula da série: 𝑃𝑀𝑇 = (1+𝑖)     𝑛 −1 ≈                    . Calculando o denominador:
                                                               (1,00486) 360 −1
     (1, 00486) 360 ≈ 5, 74. 𝑃𝑀𝑇 ≈ 𝑅$3.130, 00 mensais.




                                                    22
