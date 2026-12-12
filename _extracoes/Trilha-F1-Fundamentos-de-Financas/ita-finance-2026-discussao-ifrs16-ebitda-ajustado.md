---
slug: ita-finance-2026-discussao-ifrs16-ebitda-ajustado
source: materials/raw/22_TREINAMENTO_ITA-Finance-2026_Discussao-IFRS16-EBITDA-Ajustado.pdf
pages: 32
extracted_pages: 1-32
extracted_with: pdftotext -layout (text layer), outside build.js
quality: unchecked
---

## Page 1

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                                 ITA Finance


Leases, IFRS 16 e EBITDA ajustado
Dos fundamentos de dívida e valor presente ao impacto em múltiplos e DCF




    Propósito e posicionamento
    Este documento é um material de criação de conhecimento: parte da hipótese de que o leitor já viu o
    básico sobre os três demonstrativos financeiros (DRE, BP, DFC) e quer entender, com rigor, três blocos
    encadeados que organizam tudo que se discute sobre leases na prática:
    • os fundamentos conceituais que tornam um lease economicamente equivalente a uma dívida (contrato,
      fluxos prometidos, valor presente e taxa de desconto);
    • a contabilidade dos leases sob IFRS 16 e ASC 842, com a mecânica completa de ROU e lease liability
      e sua manifestação em DRE, BP e DFC; e
    • os efeitos em valuation: por que EBITDA, múltiplos (EV/EBITDA) e DCF mudam, e como reconciliar
      séries históricas e empresas em regimes contábeis distintos.
    A abordagem é deliberadamente model-first: cada conceito é traduzido em tabelas (schedules), mapea-
    mentos para DRE/BP/DFC e checagens de reconciliação com divulgações públicas.

    Premissa de leitura
    Assume-se que o leitor já entende o que cada um dos três demonstrativos representa e a distinção com-
    petência vs. caixa. Não se assume familiaridade com matemática financeira, contabilidade de leases ou
    métricas de valuation: tudo é construído do zero, com exemplos numéricos.

    Critério de qualidade (o que caracteriza “entendimento correto”)
    O leitor deve, ao final do material, ser capaz de:
    • explicar, sem fórmulas decoradas, por que um lease é equivalente a uma dívida;
    • reproduzir o schedule de um lease (juros, principal, saldo, depreciação do ROU);
    • identificar nas demonstrações da Renner onde está cada peça (Dep𝑅𝑂𝑈 , juros, ROU, 𝐿);
    • construir o EBITDA sob IFRS 16, o EBITDA ajustado e o EBITDA ex-IFRS 16;
    • discutir o efeito sobre múltiplos (EV/EBITDA) e sobre DCF, e o que muda entre IFRS e US GAAP.



Sumário

1    Fundamentos: o que é um contrato de dívida (e por que isso importa para lease)                            4
     1.1   A natureza de um contrato de dívida . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .     4
     1.2   Por que um aluguel de longo prazo é uma dívida (e um aluguel mensal não é) . . . . . . . .          4
     1.3   Valor presente: a ponte entre “dinheiro hoje” e “dinheiro no futuro” . . . . . . . . . . . . .      4
           1.3.1    A intuição econômica . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .   4
           1.3.2    Aplicando a uma sequência de pagamentos (anuidade) . . . . . . . . . . . . . . . .         5
     1.4   O que é a taxa de desconto em um lease . . . . . . . . . . . . . . . . . . . . . . . . . . . .      5
     1.5   Equivalência operacional: empréstimo + compra à vista vs. lease . . . . . . . . . . . . . . .       6


                                                         1

## Page 2

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                                  ITA Finance


2   Por que o IFRS 16 surgiu e o que ele resolveu                                                                7
    2.1   O problema antes do IFRS 16: a “dívida invisível” . . . . . . . . . . . . . . . . . . . . . .          7
    2.2   O caso clássico: duas empresas idênticas, balanços diferentes . . . . . . . . . . . . . . . . .        7
    2.3   A solução do IFRS 16: um único modelo . . . . . . . . . . . . . . . . . . . . . . . . . . .            7

3   IFRS 16: reconhecimento inicial e dinâmica subsequente                                                       8
    3.1   Reconhecimento inicial (data-base) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .       8
          3.1.1   Por que ROU e L começam iguais (mas evoluem diferente) . . . . . . . . . . . . . .             8
    3.2   Dinâmica subsequente: o motor do modelo . . . . . . . . . . . . . . . . . . . . . . . . . .            9
    3.3   Walking question completa — lease de $10.000/ano por 5 anos a 8% . . . . . . . . . . . . .             9
          3.3.1   Schedule completo do passivo e do ROU . . . . . . . . . . . . . . . . . . . . . . .            9
          3.3.2   Impactos no IS, DFC e BS no Ano 1 . . . . . . . . . . . . . . . . . . . . . . . . . .         10

4   IFRS 16 na prática: Renner (1T25–3T25)                                                                      10
    4.1   DRE (extrato) — evidência de Dep𝑅𝑂𝑈 e juros de leasing . . . . . . . . . . . . . . . . . . .          11
    4.2   Balanço (extrato) — evidência de ROU em ativos e 𝐿 em passivos CP/LP . . . . . . . . . .              12
    4.3   Mecânica aplicada ao modelo: o que precisa fechar . . . . . . . . . . . . . . . . . . . . . .         12
          4.3.1   (i) Decomposição do pagamento contratual . . . . . . . . . . . . . . . . . . . . . .          12
          4.3.2   (ii) Schedule do lease liability (𝐿 𝑡 ) — o que precisa bater . . . . . . . . . . . . . . .   13
          4.3.3   (iii) Schedule do ROU (𝑅𝑂𝑈𝑡 ) — o que precisa bater . . . . . . . . . . . . . . . . .         13

5   EBITDA sob IFRS 16: por que ele muda e como tratar                                                          14
    5.1   O que o EBITDA representa (e o que ele não representa) . . . . . . . . . . . . . . . . . . .          14
    5.2   O efeito mecânico do IFRS 16 sobre o EBITDA . . . . . . . . . . . . . . . . . . . . . . . .           14
    5.3   Exemplo numérico: duas empresas idênticas com estruturas diferentes . . . . . . . . . . . .           15
    5.4   Convenção de sinais (para evitar erro de planilha) . . . . . . . . . . . . . . . . . . . . . . .      15
    5.5   Passo 1: EBITDA sob IFRS 16 (como está no reporte) . . . . . . . . . . . . . . . . . . . .            15
          5.5.1   Exemplo (Renner, 3Q25) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .        15
    5.6   Passo 2: EBITDA ajustado (itens específicos não recorrentes) . . . . . . . . . . . . . . . . .        16
          5.6.1   Exemplo (Renner, 3Q25): ajustes aplicados . . . . . . . . . . . . . . . . . . . . . .         16
    5.7   Passo 3: remover a influência do IFRS 16 no EBITDA (“EBITDA ex-IFRS 16”) . . . . . . .                17
          5.7.1   Motivação (por que isso é relevante) . . . . . . . . . . . . . . . . . . . . . . . . . .      17
          5.7.2   Definição operacional do ajuste . . . . . . . . . . . . . . . . . . . . . . . . . . . .       17
          5.7.3   Exemplo (Renner, 3Q25 vs. 2Q25) — cálculo linha a linha . . . . . . . . . . . . . .           17
    5.8   EBITDA ex-IFRS 16 (aplicação do ajuste) e leitura . . . . . . . . . . . . . . . . . . . . . .         19
          5.8.1   Exemplo (Renner, 3Q25) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .        19


                                                        2

## Page 3

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                                ITA Finance


    5.9   Resumo (receita de planilha, passo a passo) . . . . . . . . . . . . . . . . . . . . . . . . . .     20

6   Impacto do IFRS 16 em valuation: múltiplos e DCF                                                          21
    6.1   Contextualização: o que é valuation por múltiplos e por DCF . . . . . . . . . . . . . . . . .       21
          6.1.1   Valuation por múltiplos (relativo) . . . . . . . . . . . . . . . . . . . . . . . . . . .    21
          6.1.2   Valuation por DCF (intrínseco) . . . . . . . . . . . . . . . . . . . . . . . . . . . . .    21
    6.2   Impacto em múltiplos: o problema da consistência . . . . . . . . . . . . . . . . . . . . . .        22
          6.2.1   Implicação para comparação entre empresas . . . . . . . . . . . . . . . . . . . . . .       22
    6.3   Impacto em DCF: o caminho mais limpo . . . . . . . . . . . . . . . . . . . . . . . . . . . .        23
          6.3.1   Duas formas equivalentes de tratar leases em DCF . . . . . . . . . . . . . . . . . .        23
          6.3.2   Exemplo numérico: as duas convenções aplicadas . . . . . . . . . . . . . . . . . . .        24
    6.4   O caso especial: Terminal Value e leases . . . . . . . . . . . . . . . . . . . . . . . . . . . .    24
    6.5   Como o leverage ratio muda com IFRS 16 . . . . . . . . . . . . . . . . . . . . . . . . . . .        24

7   US GAAP (ASC 842) versus IFRS 16: diferenças que afetam o modelo                                          26
    7.1   Por que as diferenças importam (ponto de vista de reconciliação) . . . . . . . . . . . . . . .      26
    7.2   ASC 842: o que é igual ao IFRS 16 (balanço e schedule) . . . . . . . . . . . . . . . . . . .        26
    7.3   ASC 842: a diferença central — P&L para operating leases . . . . . . . . . . . . . . . . . .        26
          7.3.1   IFRS 16 (referência): depreciação + juros . . . . . . . . . . . . . . . . . . . . . . .     26
          7.3.2   ASC 842 (operating lease): despesa única no operacional . . . . . . . . . . . . . . .       27
          7.3.3   ASC 842 (finance lease): depreciação + juros (mais próximo de IFRS 16) . . . . . .          27
    7.4   Comparação prática: mesmo lease, três tratamentos . . . . . . . . . . . . . . . . . . . . . .       28
    7.5   Implicação para comparações cross-jurisdição . . . . . . . . . . . . . . . . . . . . . . . . .      28

8   R&D no US GAAP: reconhecimento, capitalização e reconciliação em modelo                                   29
    8.1   Visão geral: regra geral e exceções . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .   29
    8.2   Passo a passo operacional para reconciliar R&D (US GAAP) . . . . . . . . . . . . . . . . .          29
          8.2.1   Passo 1: localizar o P&L footprint do R&D . . . . . . . . . . . . . . . . . . . . . .       29
          8.2.2   Passo 2: verificar se há capitalização de desenvolvimento (principalmente software) .       29
          8.2.3   Passo 3: construir uma ponte contábil (despesa vs. capitalização) . . . . . . . . . . .     29
          8.2.4   Passo 4: inserir no modelo com controles contra distorção . . . . . . . . . . . . . .       30

9   Resumo executivo e checklist de implementação                                                             31
    9.1   Os dez insights centrais deste material . . . . . . . . . . . . . . . . . . . . . . . . . . . . .   31
    9.2   Checklist mínimo para implementação em modelo . . . . . . . . . . . . . . . . . . . . . . .         31




                                                       3

## Page 4

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                             ITA Finance


1 Fundamentos: o que é um contrato de dívida (e por que isso importa para
  lease)

1.1 A natureza de um contrato de dívida

Antes de discutir leases, é necessário fixar o que é, em essência, um contrato de dívida. Um contrato de
dívida não é apenas “pegar dinheiro emprestado”; é uma estrutura jurídica e econômica com quatro elementos
sempre presentes:

1. Recebimento imediato de um recurso econômico (caixa, no caso de empréstimos; uso de um ativo, no
   caso de leases) por parte do tomador;
2. Promessa contratual de pagamentos futuros em valores e datas pré-definidos, geralmente não cancelá-
   veis sem penalidade;
3. Custo embutido — a diferença entre o valor recebido hoje e o total a ser pago no futuro compensa o
   credor por (i) custo de oportunidade do tempo, (ii) risco de não receber e (iii) inflação esperada;
4. Reconhecimento patrimonial: do lado do tomador, aparece um passivo (obrigação de pagar); do lado
   do credor, aparece um ativo (direito de receber).

  Generalização útil para o resto do material
  Qualquer arranjo com essas quatro características é, economicamente, uma dívida — mesmo que o con-
  trato jurídico se chame de outra coisa (aluguel, lease, contrato de serviço de longo prazo, etc.). Esta é
  exatamente a tese central do IFRS 16: leases operacionais de longo prazo eram, na substância econômica,
  dívidas; a contabilidade pré-2019 apenas os tratava como se não fossem.


1.2 Por que um aluguel de longo prazo é uma dívida (e um aluguel mensal não é)

A pergunta natural é: “se eu alugo um imóvel, isso é dívida?”. A resposta depende crucialmente do horizonte
do compromisso e da cancelabilidade do contrato.

• Aluguel mensal cancelável: você pode encerrar o contrato com 30 dias de aviso. Não há compromisso
  plurianual. Economicamente, é uma despesa periódica. Não é dívida.
• Lease de 5–10 anos não cancelável: você está contratualmente obrigado a pagar a sequência de prestações,
  independentemente de continuar usando o ativo. Economicamente, isso é uma dívida: você recebeu hoje
  o direito de uso de um ativo e prometeu pagamentos fixos no futuro.

  Esta é a intuição fundamental para o restante do material
  Quando uma empresa assina um lease de 10 anos a $100/ano, ela não tem “uma despesa anual de $100”.
  Ela tem, no momento da assinatura, uma obrigação contratual de pagar $1.000 ao longo de 10 anos,
  em troca de receber hoje o direito de usar um ativo por 10 anos. Isso é estruturalmente idêntico a tomar
  um empréstimo bancário e usar o caixa para comprar o ativo — a diferença é puramente jurídica.


1.3 Valor presente: a ponte entre “dinheiro hoje” e “dinheiro no futuro”

Tendo estabelecido que um lease de longo prazo é, em substância, uma dívida, surge o segundo conceito
fundamental: como medir, em valor de hoje, uma sequência de pagamentos futuros?

1.3.1 A intuição econômica

$10.000 daqui a um ano não valem $10.000 hoje. Três razões se acumulam:

                                                     4

## Page 5

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                               ITA Finance


1. Custo de oportunidade: se eu tivesse o dinheiro hoje, poderia investi-lo a alguma taxa 𝑟 e ter 10.000 ·
   (1 + 𝑟) daqui a um ano.
2. Inflação: $10.000 daqui a um ano comprarão menos bens do que $10.000 hoje.
3. Risco: a promessa de $10.000 futuros pode não se realizar (o pagador pode quebrar, o contrato pode ser
   renegociado).

A taxa 𝑟 que sintetiza esses três efeitos é a taxa de desconto. O valor presente (PV) de um pagamento futuro
𝐹 daqui a 𝑛 períodos é:
                                                           𝐹
                                                  𝑃𝑉 =
                                                        (1 + 𝑟) 𝑛

1.3.2 Aplicando a uma sequência de pagamentos (anuidade)

Em um lease, há uma sequência de pagamentos 𝑃1 , 𝑃2 , . . . , 𝑃 𝑁 . O valor presente total é a soma dos valores
presentes de cada um:
                                              ∑ 𝑁
                                                         𝑃𝑡
                                        𝑃𝑉 =
                                              𝑡=1
                                                    (1 + 𝑟) 𝑡

  Exemplo numérico — lease de $10.000/ano por 5 anos a 8%
  Calculando o PV de cada pagamento de $10.000 a uma taxa de desconto de 8%:

                               Ano     Pagamento      Cálculo do PV         PV

                                1           10.000    10.000/(1,08) 1     9.259
                                2           10.000    10.000/(1,08) 2     8.573
                                3           10.000    10.000/(1,08) 3     7.938
                                4           10.000    10.000/(1,08) 4     7.350
                                5           10.000    10.000/(1,08) 5     6.806

                              Total         50.000                       39.927

  Interpretação: pagamentos contratuais totalizando $50.000 ao longo de 5 anos valem, hoje, aproximada-
  mente $39.927.


1.4 O que é a taxa de desconto em um lease

A taxa 𝑟 usada no PV de um lease tem três interpretações equivalentes:

• Taxa implícita no contrato: a taxa que iguala o PV dos pagamentos ao valor justo do ativo arrendado. Em
  geral só é conhecida quando o lessor (proprietário) divulga.
• Taxa incremental de financiamento (incremental borrowing rate, IBR): a taxa que o lessee (locatário)
  pagaria, hoje, para tomar um empréstimo de prazo e garantia semelhantes ao lease. É o padrão usado na
  prática.
• Custo de oportunidade: o retorno que o dono do ativo abriria mão ao alugar em vez de vender e investir
  os recursos.




                                                      5

## Page 6

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                           ITA Finance


  Por que a escolha da taxa importa
 A mesma sequência de pagamentos pode gerar PVs muito diferentes dependendo de 𝑟:
  • Pagamentos de $10.000/ano por 5 anos a 6% ⇒ PV ≈ $42.124
  • Pagamentos de $10.000/ano por 5 anos a 8% ⇒ PV ≈ $39.927
  • Pagamentos de $10.000/ano por 5 anos a 10% ⇒ PV ≈ $37.908
  Empresas com maior custo de capital reconhecem menos passivo de lease (e menor ROU) para exata-
  mente o mesmo contrato. Essa não é uma escolha de planilha: é uma escolha econômica que reflete o
  risco da empresa.


1.5 Equivalência operacional: empréstimo + compra à vista vs. lease

Para fixar o ponto, considere duas formas de obter o uso de um equipamento de $40.000 por 5 anos:
Estrutura A — empréstimo bancário + compra à vista
A empresa toma $40.000 emprestados a 8% e compra o equipamento. Decide quitar com pagamentos fixos
de $10.000/ano por 5 anos. A tabela de amortização do empréstimo:


                 Ano    Saldo Inicial   Juros (8%)        Pagto    Principal   Saldo Final

                  1           40.000          3.200       10.000      6.800        33.200
                  2           33.200          2.656       10.000      7.344        25.856
                  3           25.856          2.068       10.000      7.932        17.924
                  4           17.924          1.434       10.000      8.566         9.358
                  5            9.358            749       10.000      9.251          107∗

∗ Saldo residual reflete que $40.000 a 8% não é exatamente o PV de $10k/ano por 5 anos.


Estrutura B — lease (sem caixa adiantado)
A empresa assina um lease de 5 anos por $10.000/ano. O dono do equipamento mantém a propriedade. O
schedule contábil sob IFRS 16 (passivo inicial = PV exato = $39.927):


                      Ano   𝐿 Inicial   Juros (8%)        Pagto    Principal   𝐿 Final

                       1      39.927          3.194       10.000      6.806    33.121
                       2      33.121          2.650       10.000      7.350    25.771
                       3      25.771          2.062       10.000      7.938    17.833
                       4      17.833          1.427       10.000      8.573     9.259
                       5       9.259            741       10.000      9.259         0


  O ponto fundamental
 As duas estruturas geram tabelas de amortização praticamente idênticas. Em ambas, a empresa recebe
 hoje um benefício econômico de cerca de $40.000 (caixa ou uso do equipamento) e se compromete a
 pagar $50.000 ao longo de 5 anos. A diferença de $10.000 entre o total pago e o valor recebido é o custo
 de financiamento — os juros. No empréstimo, esses juros são explícitos; no lease, são implícitos no
 pagamento, mas existem da mesma forma.
 Essa equivalência é a justificativa econômica para o IFRS 16 reconhecer leases como dívidas.


                                                      6

## Page 7

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                             ITA Finance


2 Por que o IFRS 16 surgiu e o que ele resolveu

2.1 O problema antes do IFRS 16: a “dívida invisível”

Até 2018 (a norma entrou em vigor em 1o de janeiro de 2019), a contabilidade de arrendamentos sob IFRS
distinguia dois tipos:

• Finance lease (arrendamento financeiro): arrendamentos que “transferiam substancialmente os riscos e
  benefícios da propriedade”. Esses eram capitalizados no balanço (gerando ativo e passivo).
• Operating lease (arrendamento operacional): todos os demais. Tratados como aluguel: despesa linear
  no IS (Opex), nada no BS, pagamentos no CFO.

A classificação era baseada em testes (transferência de propriedade, opção de compra a preço atrativo, prazo
≥ 75% da vida útil, PV ≥ 90% do valor justo). Na prática, essas regras eram facilmente contornáveis:
estruturava-se o contrato logo abaixo dos limites e o arrendamento era classificado como operacional, mantendo-
se fora do balanço.

  O abuso sistemático: off-balance sheet financing
  Empresas com modelos de negócio intensivos em ativos físicos (varejistas com muitas lojas, companhias
  aéreas com aeronaves, redes hoteleiras, restaurantes) preferiam estruturar arrendamentos como operaci-
  onais para:
  • manter o balanço mais “leve” (sem o passivo da obrigação contratual);
  • exibir leverage ratio (Dívida/EBITDA) artificialmente baixo;
  • parecer mais saudáveis em comparação com concorrentes que possuíam ativos próprios.
  O IASB estimou, antes do IFRS 16, que as companhias listadas no mundo tinham aproximadamente US$
  3,3 trilhões em obrigações de operating leases não reconhecidos no balanço.


2.2 O caso clássico: duas empresas idênticas, balanços diferentes

  Mesma realidade econômica, dois balanços diferentes (pré-IFRS 16)
  Duas empresas operam o mesmo negócio. Ambas precisam de um equipamento de $1.000 para gerar
  receita durante 10 anos.
  Empresa A: Toma $1.000 emprestados a 8% e compra o equipamento.
  • BS: Ativo (PP&E) +$1.000; Passivo (Dívida) +$1.000.
  • Métrica Debt/Equity: sobe; ROA: cai (mais ativos no denominador).
  Empresa B: Assina lease operacional de $130/ano por 10 anos (PV ≈ $872 a 8%).
  • BS: nada aparece (off-balance sheet).
  • Métrica Debt/Equity: inalterada; ROA: artificialmente alto.
  As duas empresas têm a mesma obrigação econômica (usar um equipamento por 10 anos e pagar por
  isso) e o mesmo risco contratual (compromisso plurianual irrevogável). Mas a Empresa B parece “mais
  saudável” apenas por uma escolha de estruturação contratual.


2.3 A solução do IFRS 16: um único modelo

O IFRS 16 elimina a distinção operating/finance para o lessee: todo lease com prazo > 12 meses e valor não
trivial passa a ser capitalizado, reconhecendo no balanço:



                                                     7

## Page 8

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                             ITA Finance


• um ativo de direito de uso (Right-of-Use asset, ROU) no ativo não circulante; e
• um passivo de arrendamento (lease liability, 𝐿) no passivo, segregado em circulante e não circulante.

A norma traz, conceitualmente, o mesmo tratamento que antes se aplicava apenas aos finance leases: a subs-
tância econômica (dívida) passa a coincidir com a apresentação contábil.

  Motivação resumida do IFRS 16
  • Comparabilidade: empresas com leases agora aparecem com balanço comparável a empresas que
    possuem os ativos diretamente.
  • Transparência: o passivo plurianual deixa de estar enterrado em notas explicativas.
  • Eliminação de oportunismo: estruturar um contrato como “operating” deixa de ter consequência
    contábil favorável.
  • Alinhamento com a substância econômica: a contabilidade reflete que um lease de longo prazo é, de
    fato, uma dívida.


3 IFRS 16: reconhecimento inicial e dinâmica subsequente

3.1 Reconhecimento inicial (data-base)

Na data de início do lease, calcula-se o valor presente dos pagamentos elegíveis:

                                                    ∑
                                                    𝑁
                                                          𝑃𝑡lease
                                             𝐿0 =
                                                    𝑡=1
                                                        (1 + 𝑟) 𝜏𝑡

onde 𝑃𝑡lease é apenas a parcela atribuível ao componente lease (excluindo serviços e variáveis, quando sepa-
ráveis) e 𝑟 é a taxa de desconto apropriada.
O ativo de direito de uso nasce, em termos práticos de modelo, como:

                                            𝑅𝑂𝑈0 ≈ 𝐿 0 + 𝐴𝑑 𝑗 0

onde 𝐴𝑑𝑗 0 agrega incentivos, custos diretos iniciais, pagamentos antecipados e provisões (quando aplicável e
material). Normalmente, por simplicidade de modelo, considera-se nulo. Assim, na data-base, 𝑅𝑂𝑈0 ≈ 𝐿 0 .

3.1.1 Por que ROU e L começam iguais (mas evoluem diferente)

A intuição econômica é simples:

• O ROU representa o valor presente do benefício econômico de usar o ativo por 𝑁 anos.
• O lease liability representa o valor presente da obrigação de pagar por 𝑁 anos.

Como ambos descontam a mesma sequência de pagamentos pela mesma taxa, eles começam no mesmo valor.
Mas eles evoluem de formas diferentes:

• O ROU é depreciado linearmente (em geral) ao longo do prazo do lease. Cai em parcelas iguais a cada
  ano.
• O lease liability segue uma curva de amortização financeira (juros sobre saldo + principal). Cai pouco no
  início (muito juro), mais no fim (mais principal).




                                                       8

## Page 9

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                                    ITA Finance


  Por que 𝑅𝑂𝑈𝑡 ≠ 𝐿 𝑡 ao longo do contrato
  Essa diferença não é um erro contábil; é uma consequência matemática:
  • Depreciação linear de $40k em 5 anos: $8k/ano. Caem 8, 8, 8, 8, 8.
  • Amortização do liability com juros: o principal pago é $6,8 — 7,4 — 7,9 — 8,6 — 9,3.
  No início, o liability cai menos que o ROU (porque grande parte do pagamento vira juro). No final, o
  liability cai mais que o ROU. Ao final do contrato, ambos chegam a zero.


3.2 Dinâmica subsequente: o motor do modelo

A partir de 𝑡 = 1, o passivo segue a mecânica padrão de amortização:

         Juroslease
              𝑡     = 𝑟 · 𝐿 𝑡 −1     Principal𝑡 = 𝑃𝑡lease − Juroslease
                                                                 𝑡         𝐿 𝑡 = 𝐿 𝑡 −1 − Principal𝑡 ± Δ𝐿 𝑡

e o ROU é depreciado:
                                      𝑅𝑂𝑈𝑡 = 𝑅𝑂𝑈𝑡 −1 − Dep𝑡𝑅𝑂𝑈 ± Δ𝑅𝑂𝑈𝑡

Em casos usuais (sem impairment e sem particularidades de modificação), os termos de remeasurement Δ𝐿 𝑡
e Δ𝑅𝑂𝑈𝑡 são nulos. Eles aparecem quando há renovações, indexação de pagamentos, mudança de prazo ou
inclusão de novos contratos.

  Onde cada peça aparece nos demonstrativos (IFRS 16)

  • DRE: Dep𝑡𝑅𝑂𝑈 aparece dentro de Depreciação e amortização (acima do EBIT); Juroslease
                                                                                   𝑡     aparece em
    resultado financeiro (abaixo do EBIT).
  • BP: 𝑅𝑂𝑈𝑡 em ativos não circulantes; 𝐿 𝑡 em passivos, segregado em circulante (parcela a pagar nos
    próximos 12 meses) e não circulante.
  • DFC: o pagamento de caixa 𝑃𝑡lease é decomposto em principal (CFF) e juros (pode ir em CFO ou CFF,
    dependendo da política).


3.3 Walking question completa — lease de $10.000/ano por 5 anos a 8%

Para fixar o mecanismo, faremos o walk-through completo de um único lease, mostrando como os três de-
monstrativos se movimentam ao longo dos 5 anos. Premissa: tax rate 25%, lease assinado em t=0, primeiro
pagamento ao final de t=1.

3.3.1 Schedule completo do passivo e do ROU

             Ano         𝐿 𝑡 −1    Juros (8%)     Pagto       Principal      𝐿𝑡    Dep𝑅𝑂𝑈        𝑅𝑂𝑈𝑡

               0           —               —          —             —     39.927          —     39.927
               1      39.927            3.194    10.000          6.806    33.121       7.985    31.942
               2      33.121            2.650    10.000          7.350    25.771       7.985    23.956
               3      25.771            2.062    10.000          7.938    17.833       7.985    15.971
               4      17.833            1.427    10.000          8.573     9.259       7.985     7.985
               5       9.259              741    10.000          9.259         0       7.985          0

            Total                      10.073    50.000         39.927               39.927


Observações estruturais:


                                                          9

## Page 10

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                             ITA Finance


• Soma de juros pagos ao longo dos 5 anos ≈ $10.073, exatamente igual à diferença entre o total pago
  ($50.000) e o PV inicial ($39.927).
• Soma das depreciações do ROU = $39.927, igual ao valor inicial do ativo.
• Tanto 𝐿 quanto 𝑅𝑂𝑈 terminam em zero ao fim do contrato.

3.3.2 Impactos no IS, DFC e BS no Ano 1

Income Statement:
                                ΔIS1 = −Dep1𝑅𝑂𝑈 − Juroslease
                                                       1     + Tax saving

Numericamente: −(7.985) − (3.194) = −(11.179) pré-imposto; Δ𝑁 𝐼1 = −(11.179) × (1 − 0,25) = −(8.384).
DFC (método indireto):

• CFO: NI (−8.384) + Dep𝑅𝑂𝑈 (+7.985) = −(399).
• CFF: principal pago −(6.806).
• ΔCash total: −(7.205).

Conferência: o caixa que efetivamente saiu é $10.000 (pagamento) menos o tax saving sobre (7.985 + 3.194)
a 25% = $2.795 ⇒ $7.205 líquidos. Bate.
Balance Sheet (Δ vs. início do ano):

• Cash: −(7.205)
• ROU: −(7.985)
• Lease liability: −(6.806)
• Retained earnings: −(8.384)

Check: ΔAtivos = −(15.190) = ΔPassivos + ΔEquity = −(6.806) + −(8.384). Fecha.

  Insight: a despesa total no IS cai ao longo do contrato

 A despesa total reconhecida no IS no ano 𝑡 é Dep𝑡𝑅𝑂𝑈 + Juroslease
                                                             𝑡     . A depreciação é constante, mas o juro
 cai ao longo do tempo (porque o saldo devedor cai). Portanto:
  • Ano 1: 7.985 + 3.194 = 11.179
  • Ano 5: 7.985 + 741 = 8.726
 A despesa contábil é front-loaded: maior no início, menor no fim. Isso contrasta com o aluguel linear pré-
 IFRS 16 (que seria $10.000/ano constante). É uma diferença que aparece em análise vertical de margens
 e precisa ser entendida.


4 IFRS 16 na prática: Renner (1T25–3T25)
A seguir, vamos identificar nos demonstrativos da Lojas Renner cada peça do mecanismo do IFRS 16. Apresentam-
se apenas as linhas necessárias.




                                                    10

## Page 11

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                             ITA Finance


4.1 DRE (extrato) — evidência de Dep 𝑅𝑂𝑈 e juros de leasing

       Income Statement (Renner) — R$ milhões                              1Q25      2Q25      3Q25

       Gross Operating Revenues                                            3.587     4.790     4.027
       Net Operating Revenues                                              3.258     4.168     3.563
       Costs of Sales and Services                                       (1.236)    (1.564)   (1.377)
       Gross Profit                                                        2.021     2.604     2.186
       Operating Expenses                                                (1.748)    (2.046)   (1.907)
         Selling                                                           (757)     (861)     (803)
         General and Administrative                                        (364)     (414)     (373)
         Depreciation and Amortization                                     (305)     (324)     (307)
           IFRS-16 (Right-of-Use)                                          (129)     (141)     (130)
           Fixed assets                                                    (107)     (113)     (104)
           Intangibles                                                      (70)       (70)      (73)
       Other Operating Income                                              (145)     (191)     (161)
         Financial Services Expenses                                       (135)     (145)     (147)
         Result on Sales, Write-off or of Impairment of Fixed Assets          (4)       (1)       (3)
         Stock Option Plan                                                    (4)       (9)       (5)
         Employee Profit Sharing Program                                    (23)       (46)      (33)
         Other income and expenses                                            20          9       27
       Losses on Receivables, Net                                          (177)     (256)     (263)
       Income before financial results                                       273       558       279
       Financial Result                                                     (18)       (46)      (19)
         Financial revenue                                                    48        28        47
         Financial expenses                                                 (73)       (62)      (58)
           Interest on loans                                                (10)          –        –
           Interest on leasing                                              (63)       (62)      (58)
           Variation in exchange                                               1       (14)      (10)
           Other                                                               6          3        2
       Income before Income and Social Contribution Taxes                    255       512       260
       Income and Social Contribution Taxes                                 (33)     (108)        20
       Net Income                                                            221       404       279


 Leitura model-first do extrato de DRE
 O extrato torna explícito o que o módulo de leases precisa produzir para reconciliar com o reportado:
 • Dep𝑅𝑂𝑈 é observado diretamente em IFRS-16 (Right-of-Use) dentro de D&A: (129), (141), (130).
 • Juroslease é observado em Interest on leasing no resultado financeiro: (63), (62), (58).
 • D&A total é decomposto em três blocos (ROU, fixed assets, intangibles), o que permite separar D&A
   por natureza no modelo.
 Note que, no 3Q25, a Renner reconheceu $130mm de Dep𝑅𝑂𝑈 e $58mm de juros de leasing. Esses dois
 itens, somados, representam o custo contábil dos leases no trimestre: $188mm.




                                                     11

## Page 12

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                                ITA Finance


4.2 Balanço (extrato) — evidência de ROU em ativos e 𝐿 em passivos CP/LP

                   Balance Sheet (Renner) — R$ milhões                1Q25      2Q25     3Q25

                   Total Assets                                     18.458     18.735   18.349
                     Current assets (subtotal)                      10.556     10.995   10.617
                       Cash and short-term investments                1.631     1.790    1.634
                       Trade accounts receivable                      5.979     6.496    6.061
                       Inventories                                    2.225     1.958    2.123
                       Other current assets                             721      751      799
                     Non-current assets (subtotal)                    7.901     7.741    7.731
                       Property and Equipment                         2.824     2.789    2.816
                       Right of use                                   2.177     2.078    2.058
                       Intangible                                     1.568     1.577    1.559
                       Other non-current assets                       1.332     1.297    1.298
                   Total Liabilities                                  8.192     8.435    8.206
                     Current liabilities (subtotal)                   6.323     6.313    6.036
                       Lease liabilities (current)                      788      797      745
                       Other current liabilities                      5.535     5.516    5.291
                     Non-current liabilities (subtotal)               1.869     2.122    2.170
                       Lease liabilities (non-current)                1.779     1.714    1.750
                       Other non-current liabilities                      90     408      420
                   Shareholders’ Equity (residual)                  10.266     10.300   10.143


  Observação de modelagem (BP)
  No BS, o ativo Right of use (2.177 → 2.058) e o passivo de lease total (2.567 → 2.495) evoluem por
  mecânicas distintas: o passivo segue amortização por juros e principal; o ROU segue depreciação e even-
  tuais ajustes (aditivos, modificações, impairment). Não é esperado que 𝑅𝑂𝑈𝑡 e 𝐿 𝑡 sejam numericamente
  iguais em uma data — e, de fato, no 3Q25 a Renner reporta ROU = 2.058 e 𝐿 = 2.495, uma diferença
  de $437mm que reflete (i) a curva diferente de amortização entre os dois itens e (ii) os efeitos de novos
  contratos firmados ao longo do tempo.


4.3 Mecânica aplicada ao modelo: o que precisa fechar

Nesta etapa, o objetivo não é “explicar a norma”, mas declarar o que precisa existir em planilha para reproduzir
as linhas acima.

4.3.1 (i) Decomposição do pagamento contratual

A implementação exige decompor o pagamento contratual total:

                                         𝑃𝑡total = 𝑃𝑡lease + 𝑃𝑡serv + 𝑃𝑡var

• 𝑃𝑡lease é o insumo do PV e do schedule do passivo.
• 𝑃𝑡serv (condomínio, IPTU, manutenção contratada com o lessor) permanece em Opex.
• 𝑃𝑡var (aluguel percentual sobre vendas, comum em shoppings) é reconhecido quando incorrido, em Opex.


                                                        12

## Page 13

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                             ITA Finance


Quando o disclosure não separa explicitamente serviços/variáveis, o modelo deve tratar essa parcela como
hipótese e mantê-la visível (sensibilidade).

4.3.2 (ii) Schedule do lease liability (𝐿 𝑡 ) — o que precisa bater

Com 𝑃𝑡lease e 𝑟, o schedule fornece:

• Juroslease
       𝑡     — deve reconciliar com Interest on leasing (Renner: 63/62/58 no trimestre).
• 𝐿 𝑡 — deve reconciliar com Lease liabilities no BP (current + non-current).
• Split CP/LP — deve ser derivado por principal a pagar em 12 meses (e não por pagamento total, que inclui
  juros).

4.3.3 (iii) Schedule do ROU (𝑅𝑂𝑈𝑡 ) — o que precisa bater

O schedule do ROU precisa gerar:

• Dep𝑡𝑅𝑂𝑈 — deve reconciliar com a linha IFRS-16 (Right-of-Use) em D&A (Renner: 129/141/130).
• 𝑅𝑂𝑈𝑡 — deve reconciliar com Right of use no ativo (2.177/2.078/2.058).

  Check estrutural do passivo
  O passivo deve obedecer, por construção:

                                       𝐿 𝑡 = 𝐿 𝑡 −1 + Juroslease
                                                           𝑡     − 𝑃𝑡lease ± Δ𝐿 𝑡

  Logo, se Juroslease concilia com o reportado e 𝐿 𝑡 concilia com o BP, a variável que resta identificada é
  𝑃𝑡lease (pagamento efetivo do componente lease no trimestre), ajustada por Δ𝐿 𝑡 (remeasurements, normal-
  mente nulo).




                                                          13

## Page 14

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                            ITA Finance


5 EBITDA sob IFRS 16: por que ele muda e como tratar

5.1 O que o EBITDA representa (e o que ele não representa)

EBITDA (Earnings Before Interest, Taxes, Depreciation and Amortization) é uma medida de desempenho
operacional construída para isolar o resultado da operação de:

• depreciação e amortização (alocação contábil de investimentos passados em ativos);
• resultado financeiro (efeitos de estrutura de capital, juros e itens financeiros); e
• impostos.

Em termos de modelagem, o EBITDA é útil como:

• um indicador de resultado operacional com menor sensibilidade à idade dos ativos e à estrutura de capital;
  e
• base para métricas como margem EBITDA e múltiplos que exigem padronização.

Contudo, EBITDA não é proxy de caixa, pois ignora:

• capital de giro, capex, impostos pagos e outros componentes do fluxo de caixa;
• efeitos de políticas contábeis (especialmente IFRS 16), que podem elevar o EBITDA mecanicamente.

5.2 O efeito mecânico do IFRS 16 sobre o EBITDA

Antes de 2019 (sob a antiga IAS 17), o aluguel pago em operating leases aparecia como despesa operacional
linear — uma única linha em SG&A, no mesmo bloco que salários e marketing. Como estava “acima” de
D&A e financeiro, essa despesa reduzia o EBITDA.
Com IFRS 16, esse aluguel some dessa linha e é redistribuído para dois lugares:

• parte vira depreciação do ROU, que entra em D&A — abaixo do EBITDA;
• parte vira juros de lease, no resultado financeiro — também abaixo do EBITDA.

  O ponto central
  O caixa pago pelo lease não mudou. A empresa continua desembolsando exatamente o mesmo valor
  todo ano. O que mudou foi onde esse custo aparece no Income Statement. Como EBITDA é, por
  definição, o resultado antes de D&A e financeiro, e o custo do lease foi todo deslocado para esses dois
  blocos, o EBITDA sobe mecanicamente sem que tenha havido qualquer melhora operacional.




                                                       14

## Page 15

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                           ITA Finance


5.3 Exemplo numérico: duas empresas idênticas com estruturas diferentes

  Empresa A (proprietária) vs. Empresa B (locatária, IFRS 16)
  Duas empresas operam o mesmo negócio. Vamos comparar suas DREs simplificadas.
  Empresa A: comprou as lojas por $500. Deprecia em 25 anos: $20/ano de D&A. Não paga aluguel.
  Empresa B: aluga as lojas. Sob IFRS 16, capitalizou o lease com PV ≈ $500. Dep𝑅𝑂𝑈 = $20/ano; juros
  de lease ≈ $35/ano no início.

              Item                        Empresa A (Própria)     Empresa B (Lease IFRS 16)

              Revenue                                     1.000                          1.000
              COGS                                        (600)                          (600)
              Gross Profit                                  400                            400
              SG&A (ex. rent / D&A)                       (200)                          (200)
              Aluguel (pré-IFRS)                              0            — (foi capitalizado)
              D&A                                          (20)                            (20)
              EBIT                                          180                            180
              Interest expense (lease)                        0                            (35)
              EBT                                           180                            145

              EBITDA = EBIT + D&A                           200                            200

  No estado estacionário (steady state), as duas empresas reportam o mesmo EBITDA: $200.
  Atenção: se a Empresa B operasse sob a regra antiga (IAS 17, aluguel em Opex), o aluguel de $50/ano
  (caixa real do pagamento) entraria em SG&A, derrubando o EBITDA para $150.
  Conclusão: o IFRS 16 elevou o EBITDA da Empresa B de $150 para $200 sem que qualquer realidade
  econômica tenha mudado. É uma elevação puramente contábil.


5.4 Convenção de sinais (para evitar erro de planilha)

Neste documento, números em parênteses na DRE representam despesas (valores negativos). Assim:

• ao somar de volta uma despesa (add-back), o cálculo deve subtrair um número negativo;
• ao ajustar EBITDA por um item negativo (ex.: write-off), o ajuste aumenta o EBITDA.

5.5 Passo 1: EBITDA sob IFRS 16 (como está no reporte)

A forma mais operacional (e reproduzível) é calcular EBITDA a partir de:

• Income before financial results (equivalente ao EBIT, linha operacional antes do resultado financeiro); e
• Depreciation and Amortization (total).

                         𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 = (Income before financial results) − (D&A)

onde a subtração do D&A ocorre porque o D&A está em sinal negativo na DRE.

5.5.1 Exemplo (Renner, 3Q25)

Do extrato:

• Income before financial results = 279


                                                     15

## Page 16

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                                ITA Finance


• D&A = (307)

Logo:
                                   𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 = 279 − (−307) = 586


                              Cálculo — Renner 3Q25 (R$ milhões)           Valor

                              Income before financial results                279
                              (–) Depreciation and Amortization            (307)
                              = EBITDA (IFRS-16)                             586


  Observação de modelagem
  Este método amarra EBITDA ao layout do reporte: qualquer mudança de classificação entre “Opera-
  ting” e “Financial” aparece automaticamente no EBITDA calculado. Em bases trimestrais, isso evita
  dependência de definições alternativas.


5.6 Passo 2: EBITDA ajustado (itens específicos não recorrentes)

Uma etapa distinta é o Adjusted EBITDA, em que itens específicos são adicionados de volta para aproximar
um resultado recorrente. Aqui é importante entender o que não é recorrente para cada companhia (analise
bem o IS!). No caso da Renner, os ajustes incluem apenas:

• write-off / impairment de ativo fixo (linha operacional específica); e
• stock option plan (SBC).

5.6.1 Exemplo (Renner, 3Q25): ajustes aplicados

No extrato do Income Statement (3Q25), dentro de Other Operating Income:

• Result on Sales, Write-off or of Impairment of Fixed Assets = (3)
• Stock Option Plan = (5)

Total de ajustes (add-back) = 8.
                 𝑎𝑑 𝑗
        𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 = 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 − (write-off) − (stock options) = 586 − (−3) − (−5) = 594


                          Ajustes — Renner 3Q25 (R$ milhões)                   Valor

                          EBITDA (IFRS-16)                                         586
                          Add-back: write-off / impairment de fixed assets          3
                          Add-back: stock option plan                               5
                          = Adjusted EBITDA (IFRS-16)                              594


  Disciplina mínima de ajuste
  Os ajustes devem ser: (i) explicitamente listados, (ii) consistentes ao longo do tempo, e (iii) conciliáveis
  com o reporte. Em modelagem, recomenda-se manter uma tabela com: linha do reporte, sinal original e
  racional do ajuste.



                                                      16

## Page 17

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                            ITA Finance


5.7 Passo 3: remover a influência do IFRS 16 no EBITDA (“EBITDA ex-IFRS 16”)

5.7.1 Motivação (por que isso é relevante)

Sob IFRS 16, o custo do lease migra do Opex (que reduz EBITDA) para:

• depreciação do ROU (que é adicionada de volta no EBITDA); e
• juros de lease no resultado financeiro (fora do EBITDA).

Em negócios com ocupação material, isso eleva o EBITDA mecanicamente. Para comparabilidade (séries
longas, benchmarks, múltiplos), é comum reconstruir um EBITDA em base rent-included (ex-IFRS 16): isto
é, um EBITDA que volta a refletir o custo de ocupação do componente lease dentro do resultado operacional.

  A lógica econômica do ajuste “ex-IFRS 16”
  A pergunta a se fazer é simples: quem decide se um espaço operacional é alugado ou próprio? A
  resposta é a gestão, como decisão de alocação de capital, não como decisão operacional. Em ambos os
  casos (alugar ou comprar), a empresa precisa de espaço para operar e está pagando por isso.
  Tratar aluguel como custo operacional (fora do EBITDA) e depreciação de PP&E próprio como custo
  não-operacional (dentro do EBITDA) cria uma assimetria que distorce comparações entre:
  • empresas que alugam vs. empresas que possuem (no mesmo setor);
  • séries históricas antes e depois de 2019 (mudança de norma);
  • empresas sob IFRS vs. empresas sob US GAAP com operating leases.
  Por isso, fundos de PE (como Advent), bancos de investimento e analistas sell-side rotineiramente calcu-
  lam um EBITDA ex-IFRS 16 para fins de valuation e comparação.

5.7.2 Definição operacional do ajuste

O ajuste IFRS-16 Balance é definido como:

                           𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙 𝑡 = Δ𝐿 𝑡 − Δ𝑅𝑂𝑈𝑡 + Juros𝑙𝑒𝑎𝑠𝑒
                                                                𝑡     + Dep𝑡𝑅𝑂𝑈

onde:

• Δ𝐿 𝑡 = variação do lease liability total (current + non-current) entre 𝑡 e 𝑡 − 1;
• Δ𝑅𝑂𝑈𝑡 = variação do ROU no ativo entre 𝑡 e 𝑡 − 1;
• Juros𝑙𝑒𝑎𝑠𝑒
       𝑡     = Interest on leasing na DRE (resultado financeiro);
• Dep𝑡𝑅𝑂𝑈 = parcela de D&A atribuída ao IFRS 16 (Right-of-Use) na DRE.

  Interpretação (model-first)
  Este termo funciona como um ajuste de reclassificação para “recolocar” o custo econômico do lease no
  bloco operacional, aproximando uma base rent-included. Na prática, ele captura (i) as despesas reconhe-
  cidas em DRE (juros e depreciação do ROU) e (ii) uma ponte via variações de BP (Δ𝐿 e Δ𝑅𝑂𝑈) para
  refletir o comportamento do estoque de leases no período.

5.7.3 Exemplo (Renner, 3Q25 vs. 2Q25) — cálculo linha a linha

Do BP (2Q25 e 3Q25):

• Lease liabilities (current): 2Q25 = 797; 3Q25 = 745
• Lease liabilities (non-current): 2Q25 = 1.714; 3Q25 = 1.750



                                                       17

## Page 18

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                         ITA Finance


• Right of use (ativo): 2Q25 = 2.078; 3Q25 = 2.058

Logo:

     𝐿 2𝑄25 = 797 + 1.714 = 2.511     𝐿 3𝑄25 = 745 + 1.750 = 2.495         Δ𝐿 = 2.495 − 2.511 = −16

                                    Δ𝑅𝑂𝑈 = 2.058 − 2.078 = −20

Da DRE (3Q25):
                                Juros𝑙𝑒𝑎𝑠𝑒
                                     3𝑄25 = −58
                                                             𝑅𝑂𝑈
                                                          Dep3𝑄25 = −130

Aplicando a fórmula:

                 𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙 3𝑄25 = (−16) − (−20) + (−58) + (−130) = 4 − 188 = −184


                       IFRS-16 Balance — Renner 3Q25 (R$ milhões)            Valor

                       Δ𝐿 (lease liability total: 3Q25–2Q25)                  (16)
                       −Δ𝑅𝑂𝑈 (menos variação do ROU)                            20
                       Interest on leasing (DRE)                              (58)
                       D&A de ROU (DRE)                                      (130)
                       = IFRS-16 Balance                                     (184)




                                                     18

## Page 19

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                            ITA Finance


 Intuição para não depender de fórmulas (o que o ajuste está tentando capturar)
 Se a construção algébrica do IFRS-16 Balance parecer pouco natural, é útil ler o ajuste como uma ponte
 prática entre (i) o que mudou no balanço e (ii) o que foi reconhecido no resultado por conta do IFRS
 16.
 A lógica é a seguinte:
 • ROU é um ativo. Quando o saldo de 𝑅𝑂𝑈 aumenta de um período para o outro, isso indica, na
   prática, adição/renovação de leases (ou remeasurement) — isto é, maior “base de direito de uso” que
   será consumida ao longo do tempo. Esse movimento está associado a custo econômico de ocupação
   que, sob IFRS 16, aparece como depreciação do ROU e juros do lease. Para reconstruir uma leitura
   rent-included, o modelo precisa reconhecer esse custo.
 • Lease liability é um passivo. Quando o saldo de 𝐿 aumenta, isso significa que a empresa assumiu
   mais obrigação futura (mais pagamentos contratados a pagar adiante). Parte do “custo de ocupação”
   foi postergada no tempo via aumento da obrigação, o que tende a inflar o EBITDA IFRS 16 (pois o
   componente principal não passa pela DRE).
 • Por isso, o ajuste usa variações de BP como sinal: ele considera a variação do passivo (Δ𝐿) e subtrai a
   variação do ativo (Δ𝑅𝑂𝑈), sempre medindo 𝐿 como soma de circulante + não circulante.
 • Por fim, para completar a ponte com o resultado, o ajuste inclui as duas parcelas que o IFRS 16 expli-
   citou na DRE: Interest on leasing e D&A de ROU.
 Assim, em vez de “decorar” a expressão, pode-se pensar no procedimento:
 1. calcule Δ𝐿 usando o liability total (curto + longo prazo);
 2. calcule Δ𝑅𝑂𝑈 no ativo;
 3. faça Δ𝐿 − Δ𝑅𝑂𝑈 (ponte entre obrigação e base de direito de uso);
 4. some o Interest on leasing do período;
 5. some a D&A de ROU do período.
 O resultado desse bloco é um ajuste único (IFRS-16 Balance) que permite transformar o 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16
 em uma métrica mais comparável ao longo do tempo e mais próxima de uma visão com custo de ocupação
 “dentro” da operação.


5.8 EBITDA ex-IFRS 16 (aplicação do ajuste) e leitura

Com a convenção acima, define-se:

                          𝐸 𝐵𝐼𝑇 𝐷 𝐴ex-IFRS16 = 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 + 𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙


5.8.1 Exemplo (Renner, 3Q25)

Usando 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 = 586 e 𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙 = (184):

                                𝐸 𝐵𝐼𝑇 𝐷 𝐴ex-IFRS16 = 586 + (−184) = 402


                     EBITDA ex-IFRS 16 — Renner 3Q25 (R$ milhões)              Valor

                     EBITDA (IFRS-16)                                            586
                     (+/−) IFRS-16 Balance                                     (184)
                     = EBITDA ex-IFRS 16 (rent-included)                         402




                                                    19

## Page 20

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                        ITA Finance


 Magnitude da diferença na Renner
 A diferença entre $586 e $402 é de $184 — uma redução de 31% no EBITDA reportado. Equivalente-
 mente, o EBITDA IFRS 16 está 45% acima do EBITDA ex-IFRS 16. Em uma companhia com custo de
 ocupação relevante como a Renner, ignorar essa diferença em uma análise de múltiplos ou de margem
 operacional histórica gera distorções materiais.

 Extensão natural: ajustado e ex-IFRS 16 combinados
 Se a intenção for obter uma medida simultaneamente ajustada e rent-included:
                                       𝑎𝑑 𝑗               𝑎𝑑 𝑗
                           𝐸 𝐵𝐼𝑇 𝐷 𝐴ex-IFRS16 = 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 + 𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙

 No exemplo: 594 − 184 = 410. A diferença entre reportar 402 ou 410 é uma escolha de definição:
 “ex-IFRS 16” puro vs. “ex-IFRS 16 e ajustado”.


5.9 Resumo (receita de planilha, passo a passo)

 Receita de cálculo (com sinais do reporte)
 1. EBITDA (IFRS-16):

                        𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 = (Income before financial results) − (D&A)

 2. Adjusted EBITDA (IFRS-16):
                                𝑎𝑑 𝑗
                      𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 = 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 − (write-off) − (stock options)

    (subtrair porque as linhas estão negativas no reporte).
 3. IFRS-16 Balance:

                        𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙 = Δ𝐿 − Δ𝑅𝑂𝑈 + Interest on leasing + Dep𝑅𝑂𝑈

 4. EBITDA ex-IFRS 16:

                            𝐸 𝐵𝐼𝑇 𝐷 𝐴ex-IFRS16 = 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 + 𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙

 5. EBITDA ajustado ex-IFRS 16:
                                         𝑎𝑑 𝑗                 𝑎𝑑 𝑗
                            𝐸 𝐵𝐼𝑇 𝐷 𝐴ex-IFRS16 = 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 + 𝐼 𝐹 𝑅𝑆16_𝐵𝑎𝑙




                                                     20

## Page 21

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                               ITA Finance


6 Impacto do IFRS 16 em valuation: múltiplos e DCF

6.1 Contextualização: o que é valuation por múltiplos e por DCF

Antes de entrar nos efeitos do IFRS 16, é útil revisar os dois métodos centrais de valuation, ambos diretamente
afetados pelo tratamento de leases.

6.1.1 Valuation por múltiplos (relativo)

A ideia é simples: empresas comparáveis (mesmo setor, escala, perfil de risco) devem negociar a múltiplos
parecidos sobre alguma métrica fundamental. O múltiplo mais usado em IB e PE é o EV/EBITDA:

                                                       Enterprise Value
                                      EV/EBITDA =
                                                          EBITDA
onde:

 Enterprise Value (EV) = Market Cap + Net Debt + Minority Interest + Preferred − Non-operating assets

• Market Cap: valor de mercado das ações em circulação.
• Net Debt: dívida bruta menos caixa.
• Minority Interest, Preferred: outras reivindicações sobre os ativos da empresa.

A lógica do EV é responder à pergunta: “quanto vale a empresa inteira, independente de como ela foi
financiada?”. EBITDA é a métrica operacional escolhida para ficar no denominador justamente porque
pretende ser “estrutura de capital agnóstica”.

6.1.2 Valuation por DCF (intrínseco)

DCF (Discounted Cash Flow) calcula o valor presente dos fluxos de caixa futuros que a empresa gerará:

                                               ∑
                                               𝑁
                                                       𝐹𝐶𝐹𝑡             𝑇𝑉𝑁
                          Enterprise Value =                   𝑡
                                                                 +
                                               𝑡=1
                                                   (1 + 𝑊 𝐴𝐶𝐶)     (1 + 𝑊 𝐴𝐶𝐶) 𝑁

onde:

• 𝐹𝐶𝐹𝑡 é o Free Cash Flow (caixa que sobra para todos os provedores de capital);
• 𝑊 𝐴𝐶𝐶 é o Weighted Average Cost of Capital;
• 𝑇𝑉𝑁 é o Terminal Value (valor da empresa após o horizonte explícito de projeção).

O FCF típico (Free Cash Flow to the Firm ou FCFF) parte do EBITDA:

                     𝐹𝐶𝐹𝐹𝑡 = 𝐸 𝐵𝐼𝑇 𝐷 𝐴𝑡 · (1 − tax) + 𝐷&𝐴𝑡 · tax − Δ𝑊𝐶𝑡 − 𝐶𝑎 𝑝𝐸𝑥 𝑡

ou, equivalentemente:

                         𝐹𝐶𝐹𝐹𝑡 = 𝐸 𝐵𝐼𝑇𝑡 · (1 − tax) + 𝐷&𝐴𝑡 − Δ𝑊𝐶𝑡 − 𝐶𝑎 𝑝𝐸𝑥 𝑡




                                                      21

## Page 22

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                            ITA Finance


  Por que isso importa para leases
  Em ambos os métodos, leases entram em pontos críticos:
  • em múltiplos: o lease liability faz parte da “net debt”? E o EBITDA está inflado pelo IFRS 16?
  • em DCF: o EBITDA inicial está inflado? Os pagamentos do lease entram em qual linha do FCF?
 Tratar mal qualquer dessas duas perguntas gera valuation distorcido.


6.2 Impacto em múltiplos: o problema da consistência

Considere o seguinte cenário em uma empresa hipotética (valores em mm):


                           Item                                            Valor

                           Market Cap                                      1.000
                           Net Debt (dívida financeira menos caixa)         200
                           Lease Liability total (current + non-current)    500
                           EBITDA reportado (IFRS 16)                       200
                           EBITDA ex-IFRS 16 (rent-included)                145

Há três formas de calcular EV/EBITDA, e elas dão números muito diferentes:


              Versão        Numerador (EV)            Denominador (EBITDA)         Múltiplo

              A         1.000 + 200 + 500 = 1.700           200 (IFRS 16)            8,5×
              B            1.000 + 200 = 1.200              200 (IFRS 16)            6,0×
              C            1.000 + 200 = 1.200             145 (ex-IFRS 16)          8,3×


  Qual versão é correta?
 A resposta depende da consistência entre numerador e denominador.
  • Versão A é correta se você considera o lease liability como dívida (e portanto inclui no EV), e o
    EBITDA inclui de volta o benefício do lease (ou seja, está em base IFRS 16, sem o custo de ocupação).
    Aqui o múltiplo de $8,5× reflete que a empresa “vale o lease”.
  • Versão B é inconsistente e incorreta. Não há razão econômica para tirar o lease liability do EV
    mantendo o EBITDA IFRS 16 (que não tem o custo do lease). Esta versão subestima o múltiplo.
  • Versão C é correta se você não considera lease como dívida (tirou do EV) e consequentemente trouxe
    o custo do lease para dentro do EBITDA (usando ex-IFRS 16).
 Versões A e C são equivalentes economicamente (números próximos: 8,5× vs. 8,3×), apenas diferentes
 em apresentação. Versão B é o erro mais comum em análises descuidadas.

6.2.1 Implicação para comparação entre empresas

Imagine que você está comparando a Renner (lease-intensive) com um varejista hipotético que possui todas
as lojas próprias. Se ambos têm o mesmo EBITDA reportado e a mesma estrutura de capital ex-lease, mas
você usa EBITDA IFRS 16 para a Renner sem ajuste:

• EBITDA da Renner está inflado pelo IFRS 16 (custo do aluguel migrou para fora do EBITDA);
• múltiplo EV/EBITDA da Renner parece artificialmente baixo (denominador maior);

                                                    22

## Page 23

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                            ITA Finance


• conclusão errada: “a Renner está barata, vale comprar”.

A comparação correta exige trazer ambas para a mesma base: ou ex-IFRS 16 (rent-included) ou IFRS 16
com lease liability no EV. Usar a Versão B é a forma mais comum de chegar a recomendações de investimento
erradas em setores intensivos em ocupação.

6.3 Impacto em DCF: o caminho mais limpo

6.3.1 Duas formas equivalentes de tratar leases em DCF

Há duas convenções principais para integrar leases ao DCF, e ambas são corretas se aplicadas consistente-
mente:
Convenção 1 — Lease como dívida (“debt-like treatment”)

• EBITDA usado: IFRS 16 (sem o custo do lease no operacional).
• No FCF, NÃO subtrair pagamentos de lease (porque o EBITDA já está limpo).
• No bridge final 𝐸𝑉 → Equity Value: subtrair lease liability junto com a dívida.
• WACC: considerar custo de capital do lease (taxa implícita) na ponderação.

Convenção 2 — Lease como custo operacional (“rent-included”)

• EBITDA usado: ex-IFRS 16 (com custo do lease dentro).
• No FCF, NÃO subtrair pagamentos de lease novamente (já estão capturados pela ex-IFRS 16).
• No bridge final 𝐸𝑉 → Equity Value: NÃO subtrair lease liability (já refletido no EBITDA menor).
• WACC: considerar apenas dívida financeira tradicional.

  A regra de ouro: consistência ou nada
  A pior coisa que se pode fazer em um DCF é misturar as convenções. Exemplos de erros comuns:
  • Usar EBITDA IFRS 16 (inflado), subtrair pagamentos de lease no FCF e subtrair lease liability no
    bridge: dupla contagem, subestima Equity Value.
  • Usar EBITDA IFRS 16 (inflado), não subtrair pagamentos de lease no FCF e não subtrair lease liability:
    omissão completa, superestima Equity Value.
  Em PE houses (como Advent), a prática mais comum é a Convenção 2 (rent-included), porque ela trata
  aluguel como decisão operacional, não financeira.




                                                    23

## Page 24

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                         ITA Finance


6.3.2 Exemplo numérico: as duas convenções aplicadas

 Empresa com EBITDA IFRS 16 = 200; pagamento de lease = 50; tax = 25%
 Premissas adicionais: D&A não-lease = $30, CapEx = $40, Δ𝑊𝐶 = 0, lease liability = $500, net debt
 financeira = $200, WACC simples = 10%, crescimento na perpetuidade 𝑔 = 2%.
 Convenção 1 (lease como dívida):
 • EBIT = 200 − 30 (D&A non-lease) − 20 (Dep𝑅𝑂𝑈 ) = 150
 • NOPAT = 150 × 0,75 = 112,5
 • FCF = 112,5 + 30 (D&A non-lease) + 20 (Dep𝑅𝑂𝑈 ) − 40 (CapEx) = 122,5
   Não subtrai pagamento de lease porque está implícito que lease será amortizado pela depreciação +
   juros no resultado financeiro.
 • Terminal Value = 122,5 × 1,02 / (0,10 − 0,02) = 1.562
 • EV ≈ 1.562 (premissa de perpetuidade simples sem fase explícita)
 • Equity Value = 1.562 − 200 (net debt) − 500 (lease liability) = 862
 Convenção 2 (rent-included):
 • EBITDA ex-IFRS 16 = 200 − 50 (pagamento total) + ajustes ≈ 145
 • EBIT ex = 145 − 30 (D&A non-lease) = 115
 • NOPAT = 115 × 0,75 = 86,25
 • FCF = 86,25 + 30 − 40 = 76,25
   Pagamento de lease já saiu como Opex via ex-IFRS 16, não subtrai de novo.
 • Terminal Value = 76,25 × 1,02 / (0,10 − 0,02) = 972
 • EV ≈ 972
 • Equity Value = 972 − 200 (apenas net debt financeira) = 772
 Os Equity Values (862 vs. 772) deveriam ser idênticos sob premissas consistentes. A diferença $90 aqui
 vem de simplificações dos exemplos (taxa única para tudo, simplificações no 𝑊 𝐴𝐶𝐶). Em um DCF real,
 com WACC bem ponderado, as duas convenções convergem dentro do erro de arredondamento.


6.4 O caso especial: Terminal Value e leases

Um ponto frequentemente mal tratado é o Terminal Value em empresas com lease pesado.

 Atenção ao perpetuar leases na perpetuidade
 Se você usa Convenção 1 (lease como dívida) e projeta um FCF que assume $0 de CapEx para lease
 (porque o lease vem da D&A do ROU), você precisa garantir que está perpetuando renovações de lease
 no Terminal Value. Caso contrário, no longo prazo, o ROU vai para zero e a empresa fica “sem espaço
 operacional”.
 Na prática: muitos modelos assumem que CapEx total no terminal value ≈ D&A total. Isso implicita-
 mente assume que o lease será renovado (gerando novo ROU ≈ ao depreciado). Isso é razoável, mas
 precisa ser explicitado.
 Sob Convenção 2 (rent-included), esse problema não existe: o pagamento de lease está dentro do EBITDA
 e permanece na perpetuidade naturalmente.


6.5 Como o leverage ratio muda com IFRS 16

Outro impacto direto: ratios de alavancagem (Dívida/EBITDA) ficam radicalmente diferentes antes e depois
da norma. Considere uma empresa de varejo:


                                                   24

## Page 25

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                         ITA Finance


              Métrica                               Pré-IFRS 16             Pós-IFRS 16

              Dívida financeira                               200                    200
              Lease liability capitalizado   0 (off-balance sheet)                   700
              Dívida total contábil                           200                    900
              EBITDA reportado                                150                    200
              Aluguel anual (caixa)                50 (em Opex)      50 (em D&A + juros)

              Leverage (Dívida/EBITDA)                       1,3×                   4,5×


 Implicação prática
 Empresas que antes pareciam ter leverage baixo passaram, da noite para o dia, a parecer altamente ala-
 vancadas. Isso forçou bancos comerciais e mercado de dívida a renegociar covenants (cláusulas de
 inadimplência baseadas em alavancagem) com cláusulas de “ajuste pré-IFRS 16” para não disparar ina-
 dimplências artificiais.
 Esse é também o motivo pelo qual analistas de crédito passaram a usar Net Debt / EBITDAR (EBITDA +
 Rent) ou Net Debt / EBITDA ex-IFRS 16 em vez do leverage tradicional. Em ambos os casos, o objetivo
 é a mesma comparabilidade que perseguimos no EBITDA ex-IFRS 16.




                                                   25

## Page 26

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                                        ITA Finance


Nuances entre empresas americanas [US GAAP (ASC 842)] versus empresas
no resto do mundo [IFRS 16] ,

7 US GAAP (ASC 842) versus IFRS 16: diferenças que afetam o modelo

7.1 Por que as diferenças importam (ponto de vista de reconciliação)

Embora IFRS 16 e ASC 842 tenham convergido na ideia central de trazer leases para o balanço, a ex-
periência prática em modelagem não é simétrica: a diferença principal não está em “ter ou não ter ROU e
lease liability”, mas em como o P&L é apresentado e, portanto, em como se reconcilia EBITDA, margem
operacional e custo de ocupação.
De forma simplificada:

• IFRS 16: um único modelo no P&L (depreciação do ROU em D&A + juros de lease no resultado finan-
  ceiro).
• ASC 842: dois modelos no P&L (operating lease com despesa única no operacional; finance lease com
  depreciação + juros).

  Consequência prática
  Sob ASC 842, é possível (e comum) observar 𝑅𝑂𝑈 e 𝐿 no BP, mas não observar uma linha explícita
  de “D&A de ROU” no D&A total, porque para operating leases o reconhecimento no P&L tende a
  permanecer como custo operacional agregado (incluído em Opex / COGS, conforme natureza).


7.2 ASC 842: o que é igual ao IFRS 16 (balanço e schedule)

No balanço, a arquitetura é conceitualmente similar:

• existe 𝑅𝑂𝑈𝑡 no ativo; e
• existe 𝐿 𝑡 no passivo (split em curto/longo prazo).

A construção do schedule do passivo, do ponto de vista econômico, também é a mesma:

           Juroslease
                𝑡     = 𝑟 · 𝐿 𝑡 −1 ,   Principal𝑡 = 𝑃𝑡lease − Juroslease
                                                                   𝑡     ,   𝐿 𝑡 = 𝐿 𝑡 −1 − Principal𝑡 ± Δ𝐿 𝑡

Portanto, em um modelo bem estruturado, a camada de cronograma do passivo não precisa mudar para
migrar entre IFRS 16 e ASC 842. O que muda é o mapeamento do P&L e, por consequência, EBITDA.

7.3 ASC 842: a diferença central — P&L para operating leases

7.3.1 IFRS 16 (referência): depreciação + juros

Sob IFRS 16, o custo do componente lease aparece, tipicamente, como:

• D&A: depreciação do ROU (Dep𝑅𝑂𝑈 );
• Financeiro: juros do lease (Juros𝑙𝑒𝑎𝑠𝑒 ).

Esse formato eleva o EBITDA (porque a depreciação entra em D&A e volta no EBITDA).




                                                            26

## Page 27

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                         ITA Finance


7.3.2 ASC 842 (operating lease): despesa única no operacional

Para operating leases, ASC 842 preserva, na DRE, a lógica econômica de um custo único de lease linear
(single lease cost) reconhecido no bloco operacional:

• não se observa, em geral, uma linha separada de depreciação do ROU afetando o D&A total;
• não se observa, em geral, juros de lease destacado no resultado financeiro;
• o custo aparece dentro de Opex (ou eventualmente COGS), de acordo com o uso do ativo (ocupação, logís-
  tica, etc.).

  Implicação direta para EBITDA sob US GAAP
  Para operating leases, o EBITDA sob ASC 842 tende a ser menor (ceteris paribus) do que o EBITDA
  sob IFRS 16, porque o custo do lease permanece dentro do Opex em vez de ser deslocado para D&A e
  financeiro. Consequentemente, a necessidade de calcular um “EBITDA ex-IFRS 16” deixa de ser uma
  reclassificação e passa a ser, em essência, uma padronização entre regimes (IFRS vs. US GAAP) e/ou
  entre empresas com diferentes políticas.

7.3.3 ASC 842 (finance lease): depreciação + juros (mais próximo de IFRS 16)

Para finance leases, ASC 842 se aproxima do padrão IFRS:

• há depreciação do ROU (D&A); e
• há juros do lease (tipicamente em financeiro).

Logo, a divergência relevante está concentrada em operating leases (que usualmente são maioria em varejo
e ocupação).




                                                     27

## Page 28

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                         ITA Finance


7.4 Comparação prática: mesmo lease, três tratamentos

  Lease de $10.000/ano, 5 anos, taxa 8%, PV = $39.927
  Comparando o impacto no Ano 1 sob três regimes diferentes (mesma realidade econômica):

    Item (Ano 1)               Pré-IFRS 16    IFRS 16 / US GAAP Finance      US GAAP Operating

    Rent Expense (Opex)             10.000                               0                  10.000
    Dep𝑅𝑂𝑈 (D&A)                          0                          7.985                       0
    Interest expense (lease)              0                          3.194                       0

    EBITDA impact                  −10.000                               0                 −10.000
    EBIT impact                    −10.000                         −7.985                  −10.000
    Total expense in IS            −10.000                        −11.179                  −10.000

    ROU asset (BS)                        0                         31.942                  31.942
    Lease liability (BS)                  0                         33.121                  33.121

  Observações:
  • Em BS, IFRS 16 e US GAAP (qualquer tipo) são idênticos.
  • Em EBITDA, IFRS 16 é o único que infla o resultado.
  • Pré-IFRS 16 e US GAAP Operating produzem o mesmo EBITDA (porque ambos mantêm aluguel
    como Opex).
  • No total da despesa anual no IS, IFRS 16 e US GAAP Finance reconhecem mais despesa no Ano 1
    ($11.179) do que o aluguel constante ($10.000), porque o juro é alto no início.


7.5 Implicação para comparações cross-jurisdição

Esse contraste tem implicações práticas importantes:

• Comparar uma rede de varejo brasileira (IFRS 16) com uma americana (US GAAP) usando EV/EBITDA
  sem ajuste é errado. O EBITDA brasileiro está inflado em relação ao americano.
• Ao construir um modelo de empresa americana com operating leases relevantes, é comum precisar desca-
  pitalizar mentalmente o lease para entender o EBITDA econômico, ou então recapitalizar via convenções
  como “adjusted debt + EBITDAR”.
• Em PE deals globais, comitês de investimento exigem base padronizada: ou tudo ex-IFRS 16/rent-included
  (mais comum), ou tudo com lease tratado como dívida e EBITDA IFRS 16-style.




                                                   28

## Page 29

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                          ITA Finance


8 R&D no US GAAP: reconhecimento, capitalização e reconciliação em mo-
  delo

8.1 Visão geral: regra geral e exceções

Sob US GAAP, a regra geral é que Research and Development (R&D) seja reconhecido como despesa
quando incorrido. Isso vale para pesquisa e desenvolvimento, inclusive prototipagem e atividades que ainda
não atenderam critérios de viabilidade de produto.
Na prática, o que altera o lucro reportado (e confunde modelos) são as exceções e áreas específicas em que
há capitalização, principalmente relacionadas a software (e, em menor grau, certos arranjos contratuais).

  Separar duas perguntas
  1. Classificação na DRE: o gasto aparece como “R&D” explícito ou diluído em outras linhas
     (COGS/SG&A)?
  2. Tratamento contábil: o gasto foi expensado ou capitalizado (criando ativo e amortização futura)?
  A reconciliação exige responder as duas, porque é comum ver “R&D” em linha separada, mas também é
  comum ver R&D diluído em Opex.


8.2 Passo a passo operacional para reconciliar R&D (US GAAP)

8.2.1 Passo 1: localizar o P&L footprint do R&D

1. Identificar se existe linha explícita de R&D expense na DRE.
2. Caso não exista, mapear em notas/MD&A a política de classificação: R&D pode estar dentro de SG&A,
   custo de receitas ou linha própria.
3. Definir, para o modelo, um agrupamento: R&D (expensed) como sublinha de Opex, mesmo que não seja
   reportado separadamente.

8.2.2 Passo 2: verificar se há capitalização de desenvolvimento (principalmente software)

Mesmo com a regra geral de despesa, US GAAP prevê capitalização em contextos específicos (o mais recor-
rente em modelos é software):

• Software para venda/licenciamento: parte dos custos pode ser capitalizada após certos marcos (por exem-
  plo, viabilidade tecnológica).
• Software de uso interno: parte dos custos pode ser capitalizada durante estágios de desenvolvimento de
  aplicação (e não em estágios preliminares).

Operacionalmente, isso aparece como:

• aumento de intangíveis/ativos de software no BP (ou em “outros ativos”);
• amortização futura passando em D&A (frequentemente em intangíveis);
• divulgação de “capitalized software costs” e amortização em notas (quando material).

8.2.3 Passo 3: construir uma ponte contábil (despesa vs. capitalização)

A forma mais robusta de modelar é separar, em três blocos:

• 𝑅&𝐷 𝑡𝑒𝑥 𝑝 : gasto reconhecido como despesa no P&L no período;
• 𝐷𝑒𝑣𝐶𝑎 𝑝𝑒𝑥 𝑡 : parcela capitalizada (por exemplo, software capitalizado);


                                                    29

## Page 30

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                             ITA Finance


• 𝐴𝑚𝑜𝑟𝑡 𝑡𝑑𝑒𝑣 : amortização contábil dos desenvolvimentos capitalizados.

Isso permite escrever, de forma limpa, a consistência:

𝑂 𝑝𝑒𝑥 𝑡 ⊃ 𝑅&𝐷 𝑡𝑒𝑥 𝑝      e     𝐷&𝐴𝑡 ⊃ 𝐴𝑚𝑜𝑟𝑡 𝑡𝑑𝑒𝑣          e   ΔIntangíveis𝑡𝑑𝑒𝑣 ≈ 𝐷𝑒𝑣𝐶𝑎 𝑝𝑒𝑥 𝑡 − 𝐴𝑚𝑜𝑟𝑡 𝑡𝑑𝑒𝑣

  Onde o “lucro realizado” costuma se confundir
  Quando a empresa capitaliza uma parcela relevante de desenvolvimento, o efeito imediato é:
  • menor despesa no período (maior EBIT/EBITDA, ceteris paribus), porque parte do gasto não passa
    pela DRE;
  • maior ativo (intangíveis/software) no BP, seguido de amortização futura.
  Ou seja, o lucro do período pode parecer melhor não por eficiência econômica, mas por timing contábil
  (despesa hoje vs. amortização amanhã).

8.2.4 Passo 4: inserir no modelo com controles contra distorção

Para evitar distorções, o modelo deve:

1. Manter 𝑅&𝐷 𝑡𝑒𝑥 𝑝 separado (mesmo que a DRE agregue) para permitir análise por driver.
2. Manter 𝐷𝑒𝑣𝐶𝑎 𝑝𝑒𝑥 𝑡 separado de capex físico (PP&E), pois ele afeta intangíveis e amortização, não depre-
   ciação.
3. Separar 𝐴𝑚𝑜𝑟𝑡 𝑡𝑑𝑒𝑣 de amortização de intangíveis de M&A quando possível (qualidade distinta).
4. Checar que a soma de (i) despesa expensada e (ii) capitalização representa o esforço econômico total de
   desenvolvimento:
                                   𝑅&𝐷 𝑡𝑒𝑐𝑜𝑛 ≈ 𝑅&𝐷 𝑡𝑒𝑥 𝑝 + 𝐷𝑒𝑣𝐶𝑎 𝑝𝑒𝑥 𝑡

  Resultado (o que deve ficar reconciliado)
  Uma reconciliação bem feita permite explicar, em termos de números:
  • quanto do esforço de desenvolvimento impactou o P&L no período (𝑅&𝐷 𝑒𝑥 𝑝 );
  • quanto foi postergado via ativo (𝐷𝑒𝑣𝐶𝑎 𝑝𝑒𝑥);
  • quanto retornou ao P&L via amortização (𝐴𝑚𝑜𝑟𝑡 𝑑𝑒𝑣 );
  • como isso alterou EBITDA/EBIT e margens de forma não necessariamente econômica.




                                                     30

## Page 31

 Leases, IFRS 16 e EBITDA ajustado — guia expandido                                            ITA Finance


 9 Resumo executivo e checklist de implementação

 9.1 Os dez insights centrais deste material

 1. Lease de longo prazo é, economicamente, uma dívida. A diferença com um empréstimo bancário é
    puramente jurídica: você recebe um benefício hoje (uso do ativo) e promete pagamentos futuros não
    canceláveis.
 2. Valor presente é a ferramenta para medir esse compromisso. O lease liability é o PV dos pagamentos
    contratuais futuros descontados pela taxa apropriada.
 3. Os juros do lease são reais, não artifício contábil. Eles representam o custo de oportunidade, o risco e
    a inflação embutidos no compromisso plurianual.
 4. IFRS 16 acabou com o off-balance sheet financing. Pré-2019, empresas escondiam dívidas de longo
    prazo estruturando contratos como “operating leases”. A norma trouxe tudo para o balanço.
 5. ROU e lease liability começam iguais mas evoluem diferente. ROU é depreciado linearmente; lease
    liability segue amortização financeira.
 6. O custo do lease no IS é front-loaded sob IFRS 16. Por causa do juro decrescente, a despesa total anual
    cai ao longo do contrato — diferente do aluguel linear pré-IFRS.
 7. IFRS 16 infla o EBITDA mecanicamente. Aluguel some do Opex e vira D&A + juros, ambos fora do
    EBITDA. Na Renner, o EBITDA reportado é 45% maior que o ex-IFRS 16.
 8. Múltiplos de valuation exigem consistência. EV deve incluir lease liability e EBITDA deve estar em
    base IFRS 16; ou EV exclui lease liability e EBITDA está em ex-IFRS 16. Misturar é o erro mais comum.
 9. DCF muda dependendo da convenção. Sob lease-as-debt, o EBITDA é IFRS 16 e o lease liability sai
    no bridge final. Sob rent-included, o EBITDA é ex-IFRS 16 e nada extra sai no bridge.
10. US GAAP é diferente para operating leases. O BS é parecido com IFRS, mas o IS mantém a despesa
    única linear para operating leases — o que evita a inflação artificial do EBITDA que ocorre sob IFRS 16.

 9.2 Checklist mínimo para implementação em modelo

   Antes de modelar leases, você precisa de:
   1. Saldo de Lease liability (current + non-current) em duas datas consecutivas.
   2. Saldo de Right of use no ativo em duas datas consecutivas.
   3. Interest on leasing no resultado financeiro do período.
   4. Linha de IFRS-16 (Right-of-Use) dentro do D&A do período.
   5. (Idealmente) maturidade dos pagamentos contratuais e taxa de desconto utilizada.
   Com esses cinco itens, é possível: (i) reconciliar o schedule do passivo, (ii) reconciliar o schedule do
   ROU, (iii) calcular o IFRS-16 Balance, (iv) calcular o EBITDA ex-IFRS 16 e (v) projetar leases para
   períodos futuros.




                                                      31

## Page 32

Leases, IFRS 16 e EBITDA ajustado — guia expandido                                           ITA Finance


 Importância prática
 Em empresas com leases relevantes (varejo, aviação, restaurantes, hotéis, saúde, logística), a diferença
 entre 𝐸 𝐵𝐼𝑇 𝐷 𝐴IFRS16 e 𝐸 𝐵𝐼𝑇 𝐷 𝐴ex-IFRS16 pode ser grande e persistente. Tratar essa diferença de forma
 explícita:
 • melhora comparabilidade histórica e entre empresas; e
 • evita que múltiplos baseados em EBITDA incorporem inflação mecânica decorrente apenas de mudança
   de norma e apresentação.
 Em uma análise de valuation de qualidade, calcular EBITDA ex-IFRS 16 não é opcional: é a base mínima
 para que comparações façam sentido econômico.




                                                   32
