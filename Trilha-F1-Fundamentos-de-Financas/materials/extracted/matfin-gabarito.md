---
slug: matfin-gabarito
source: materials/raw/21_TREINAMENTO_ITA-Finance-2026_Gabarito-Lista-Matematica-Financeira.xlsx
pages: 16
extracted_pages: all
extracted_with: openpyxl (one '## Page N' per sheet; cell = value, [= formula] when it is a formula)
quality: good
---

## Page 1

Sheet: **Capa**

B2: Gabarito — Lista de Exercícios
B5: Aula 0 — Macroeconomia, SFN e Matemática Financeira
B7: ITA Finance — Liga de Mercado Financeiro do ITA
B10: Convenções desta planilha
B12: Azul (fundo amarelo claro) | C12: Inputs / premissas — você pode alterar livremente para fazer análises de sensibilidade.
B13: Preto | C13: Fórmulas e cálculos derivados.
B14: Verde (fundo verde claro) | C14: Resposta final da questão.
B17: Premissa central
B18: Toda a memória de cálculo está construída via fórmulas referenciando inputs. Não há valores hardcoded nas respostas. Altere qualquer premissa em azul e os resultados se atualizam automaticamente — use isso para fazer análises de sensibilidade e fixar a intuição econômica.
B23: Índice
B24: Q1 | C24: Equivalência de Taxas e Convenções de Mercado
B25: Q2 | C25: Tesouro IPCA+ e Equação de Fisher
B26: Q3 | C26: Capitalização e Equivalência Periódica
B27: Q4 | C27: Financiamento de Veículo (Tabela Price)
B28: Q5 | C28: Planejamento de Aposentadoria (Acumulação + Perpetuidade)
B29: Q6 | C29: Modelo de Gordon e Sensibilidade a Juros
B30: Q7 | C30: VPL e TIR de um Projeto Industrial
B31: Q8 | C31: Consistência: Fluxos Nominais vs. Fluxos Reais
B32: Q9 | C32: Marcação a Mercado de uma LTN
B33: Q10 | C33: Duration de um Título com Cupom
B34: Q11 | C34: Duration de uma Perpetuidade Imobiliária
B35: Q12 | C35: Decisão Make or Buy (VPL Incremental Perpétuo)
B36: Q13 | C36: Transmissão da Política Monetária ao Preço de Ações
B37: Q14 | C37: Conflito VPL vs. TIR (Cross-Over Rate)
B38: Q15 | C38: Build-to-Suit vs. Compra Financiada

## Page 2

Sheet: **Q1**

A1: Q1 — Equivalência de Taxas e Convenções de Mercado
B3: Premissas
B4: CDI anual (i_aa) | C4: 0.1365
B5: Dias úteis por ano | C5: 252
B6: Dias úteis por mês | C6: 21
B7: % do CDI pago pelo CDB | C7: 1.05
B8: Alíquota IR sobre CDB (>720 dias) | C8: 0.175
B9: IPCA do período | C9: 0.042
B11: a) Taxa CDI diária e mensal
B12: Taxa diária (juros compostos): | C12: (1 + i_aa)^(1/du_aa) - 1 | D12: 0.000508 [=(1+C4)^(1/C5)-1]
B13: Taxa mensal (21 du, juros compostos): | C13: (1 + i_aa)^(du_mes/du_aa) - 1 | D13: 0.01072 [=(1+C4)^(C6/C5)-1]
B15: b) Rentabilidade efetiva anual do CDB
B16: Convenção de mercado: aplicar % sobre a taxa CDI a.a.
B17: Taxa CDB efetiva anual: | C17: i_cdb = (% CDI) × i_aa | D17: 0.143325 [=C7*C4]
B19: c) Rentabilidade líquida nominal e líquida real
B20: Taxa nominal líquida (após IR sobre o ganho): | C20: i_liq = i_cdb × (1 - IR) | D20: 0.118243 [=D17*(1-C8)]
B21: Taxa real líquida (Fisher): | C21: i_real = (1+i_liq)/(1+IPCA) - 1 | D21: 0.07317 [=(1+D20)/(1+C9)-1]
B23: Comentário: a 'tradução' de '% do CDI' para taxa efetiva é multiplicativa sobre a TAXA, não sobre o fator. Após IR e inflação, o CDB de 105% do CDI entrega ganho real bem inferior à taxa nominal anunciada — esta é a primeira lição: SEMPRE pense em taxa real líquida ao comparar produtos.

## Page 3

Sheet: **Q2**

A1: Q2 — Tesouro IPCA+ e Equação de Fisher
B3: Premissas
B4: Taxa real (NTN-B) | C4: 0.062
B5: IPCA esperado a.a. | C5: 0.045
B6: Alíquota IR (≥ 720 dias) | C6: 0.15
B8: a) Taxa nominal esperada (Fisher)
B9: (1 + i_nom) = (1 + i_real) × (1 + IPCA)
B10: Taxa nominal esperada: | C10: 0.10979 [=(1+C4)*(1+C5)-1]
B12: b) Taxa nominal líquida após IR
B13: IR incide sobre a rentabilidade NOMINAL
B14: Taxa nominal líquida: | C14: i_liq = i_nom × (1 - IR) | D14: 0.093322 [=C10*(1-C6)]
B16: c) Ganho real líquido
B17: i_real_liq = (1 + i_liq) / (1 + IPCA) - 1
B18: Taxa real líquida: | D18: 0.046241 [=(1+D14)/(1+C5)-1]
B20: Comentário: o título 'IPCA + 6,2%' entrega 6,2% real apenas em base BRUTA. Como o IR de 15% incide sobre a rentabilidade NOMINAL (que inclui a inflação), na prática há uma 'cobrança' indireta sobre a inflação do investidor. O ganho real efetivo cai para algo abaixo do prometido pela taxa do título. Em ambientes de inflação alta, essa 'fricção tributária' aumenta — argumento institucional para preferir LCI/LCA/CRI/CRA (isentos de IR) quando a alíquota do título tributado for desproporcional.

## Page 4

Sheet: **Q3**

A1: Q3 — Capitalização e Equivalência Periódica (CDB vs LCA)
B3: Premissas
B4: Banco A: CDB taxa semestral | C4: 0.058
B5: Banco A: IR sobre CDB (≤180 dias) | C5: 0.225
B6: Banco B: LCA taxa anual (isenta de IR) | C6: 0.119
B8: Passo 1 — Banco A: equivalência semestral → anual
B9: i_anual_bruta = (1 + i_semestral)^2 - 1
B10: CDB anual bruto: | D10: 0.119364 [=(1+C4)^2-1]
B11: CDB anual líquido (após IR): | C11: i_liq = i_bruta × (1 - IR) | D11: 0.092507 [=D10*(1-C5)]
B13: Passo 2 — Banco B: já é anual e isenta
B14: LCA anual líquida (= bruta, isenta de IR): | D14: 0.119 [=C6]
B16: Conclusão
B17: Diferença (CDB líquido - LCA líquida): | D17: -0.026493 [=D11-D14]
B18: Produto vencedor: | D18: LCA Banco B [=IF(D11>D14,"CDB Banco A","LCA Banco B")]
B20: Comentário: ao confrontar dois produtos com regimes de IR diferentes, é OBRIGATÓRIO comparar taxas líquidas após equalizar a periodicidade. Aqui, o CDB com taxa semestral 'parece grande' (5,8%/sem ⇒ 11,94% a.a. bruto), mas a alíquota cheia de IR de 22,5% derruba a rentabilidade líquida abaixo da LCA isenta. Essa é a vantagem fiscal estrutural dos títulos isentos.

## Page 5

Sheet: **Q4**

A1: Q4 — Financiamento de Veículo (Tabela Price)
B3: Premissas
B4: Valor do veículo (PV, R$) | C4: 120000
B5: Taxa mensal (i) | C5: 0.014
B6: Número de parcelas (n) | C6: 48
B7: Parcela onde se quita (k) | C7: 12
B9: a) Cálculo do PMT (Tabela Price)
B10: PMT = PV × [i × (1+i)^n] / [(1+i)^n - 1]
B11: PMT (analítico): | D11: 3450.200791 [=C4*(C5*(1+C5)^C6)/((1+C5)^C6-1)]
B12: PMT (verificação via PMT() do Excel): | D12: 3450.200791 [=-PMT(C5,C6,C4)]
B14: b) Total pago e juros totais
B15: Total pago: | D15: 165609.637991 [=D11*C6]
B16: Juros totais (Total pago - PV): | D16: 45609.637991 [=D15-C4]
B18: c) Saldo devedor após a 12ª parcela
B19: Saldo devedor = VP das (n-k) parcelas remanescentes à taxa i
B20: Parcelas remanescentes (n - k): | D20: 36 [=C6-C7]
B21: Saldo devedor (analítico — Anuidade): | D21: 97043.134735 [=D11*((1+C5)^D20-1)/(C5*(1+C5)^D20)]
B22: Saldo devedor (verificação via PV()): | D22: 97043.134735 [=-PV(C5,D20,D11)]
B24: Tabela Price — Amortização Mensal Detalhada
B25: Mês | C25: Saldo Inicial | D25: Juros do mês | E25: Amortização | F25: Saldo Final
B26: 1 | C26: 120000 [=C4] | D26: 1680 [=C26*C5] | E26: 1770.200791 [=D11-D26] | F26: 118229.799209 [=C26-E26]
B27: 2 | C27: 118229.799209 [=F26] | D27: 1655.217189 [=C27*C5] | E27: 1794.983603 [=D11-D27] | F27: 116434.815606 [=C27-E27]
B28: 3 | C28: 116434.815606 [=F27] | D28: 1630.087418 [=C28*C5] | E28: 1820.113373 [=D11-D28] | F28: 114614.702233 [=C28-E28]
B29: 4 | C29: 114614.702233 [=F28] | D29: 1604.605831 [=C29*C5] | E29: 1845.59496 [=D11-D29] | F29: 112769.107273 [=C29-E29]
B30: 5 | C30: 112769.107273 [=F29] | D30: 1578.767502 [=C30*C5] | E30: 1871.43329 [=D11-D30] | F30: 110897.673983 [=C30-E30]
B31: 6 | C31: 110897.673983 [=F30] | D31: 1552.567436 [=C31*C5] | E31: 1897.633356 [=D11-D31] | F31: 109000.040627 [=C31-E31]
B32: 7 | C32: 109000.040627 [=F31] | D32: 1526.000569 [=C32*C5] | E32: 1924.200223 [=D11-D32] | F32: 107075.840405 [=C32-E32]
B33: 8 | C33: 107075.840405 [=F32] | D33: 1499.061766 [=C33*C5] | E33: 1951.139026 [=D11-D33] | F33: 105124.701379 [=C33-E33]
B34: 9 | C34: 105124.701379 [=F33] | D34: 1471.745819 [=C34*C5] | E34: 1978.454972 [=D11-D34] | F34: 103146.246407 [=C34-E34]
B35: 10 | C35: 103146.246407 [=F34] | D35: 1444.04745 [=C35*C5] | E35: 2006.153342 [=D11-D35] | F35: 101140.093065 [=C35-E35]
B36: 11 | C36: 101140.093065 [=F35] | D36: 1415.961303 [=C36*C5] | E36: 2034.239489 [=D11-D36] | F36: 99105.853576 [=C36-E36]
B37: 12 | C37: 99105.853576 [=F36] | D37: 1387.48195 [=C37*C5] | E37: 2062.718841 [=D11-D37] | F37: 97043.134735 [=C37-E37]
B38: 13 | C38: 97043.134735 [=F37] | D38: 1358.603886 [=C38*C5] | E38: 2091.596905 [=D11-D38] | F38: 94951.53783 [=C38-E38]
B39: 14 | C39: 94951.53783 [=F38] | D39: 1329.32153 [=C39*C5] | E39: 2120.879262 [=D11-D39] | F39: 92830.658568 [=C39-E39]
B40: 15 | C40: 92830.658568 [=F39] | D40: 1299.62922 [=C40*C5] | E40: 2150.571572 [=D11-D40] | F40: 90680.086996 [=C40-E40]
B41: 16 | C41: 90680.086996 [=F40] | D41: 1269.521218 [=C41*C5] | E41: 2180.679574 [=D11-D41] | F41: 88499.407423 [=C41-E41]
B42: 17 | C42: 88499.407423 [=F41] | D42: 1238.991704 [=C42*C5] | E42: 2211.209088 [=D11-D42] | F42: 86288.198335 [=C42-E42]
B43: 18 | C43: 86288.198335 [=F42] | D43: 1208.034777 [=C43*C5] | E43: 2242.166015 [=D11-D43] | F43: 84046.03232 [=C43-E43]
B44: 19 | C44: 84046.03232 [=F43] | D44: 1176.644452 [=C44*C5] | E44: 2273.556339 [=D11-D44] | F44: 81772.475981 [=C44-E44]
B45: 20 | C45: 81772.475981 [=F44] | D45: 1144.814664 [=C45*C5] | E45: 2305.386128 [=D11-D45] | F45: 79467.089854 [=C45-E45]
B46: 21 | C46: 79467.089854 [=F45] | D46: 1112.539258 [=C46*C5] | E46: 2337.661534 [=D11-D46] | F46: 77129.42832 [=C46-E46]
B47: 22 | C47: 77129.42832 [=F46] | D47: 1079.811996 [=C47*C5] | E47: 2370.388795 [=D11-D47] | F47: 74759.039525 [=C47-E47]
B48: 23 | C48: 74759.039525 [=F47] | D48: 1046.626553 [=C48*C5] | E48: 2403.574238 [=D11-D48] | F48: 72355.465287 [=C48-E48]
B49: 24 | C49: 72355.465287 [=F48] | D49: 1012.976514 [=C49*C5] | E49: 2437.224277 [=D11-D49] | F49: 69918.241009 [=C49-E49]
B50: 25 | C50: 69918.241009 [=F49] | D50: 978.855374 [=C50*C5] | E50: 2471.345417 [=D11-D50] | F50: 67446.895592 [=C50-E50]
B51: 26 | C51: 67446.895592 [=F50] | D51: 944.256538 [=C51*C5] | E51: 2505.944253 [=D11-D51] | F51: 64940.951339 [=C51-E51]
B52: 27 | C52: 64940.951339 [=F51] | D52: 909.173319 [=C52*C5] | E52: 2541.027473 [=D11-D52] | F52: 62399.923866 [=C52-E52]
B53: 28 | C53: 62399.923866 [=F52] | D53: 873.598934 [=C53*C5] | E53: 2576.601857 [=D11-D53] | F53: 59823.322009 [=C53-E53]
B54: 29 | C54: 59823.322009 [=F53] | D54: 837.526508 [=C54*C5] | E54: 2612.674283 [=D11-D54] | F54: 57210.647725 [=C54-E54]
B55: 30 | C55: 57210.647725 [=F54] | D55: 800.949068 [=C55*C5] | E55: 2649.251723 [=D11-D55] | F55: 54561.396002 [=C55-E55]
B56: 31 | C56: 54561.396002 [=F55] | D56: 763.859544 [=C56*C5] | E56: 2686.341247 [=D11-D56] | F56: 51875.054755 [=C56-E56]
B57: 32 | C57: 51875.054755 [=F56] | D57: 726.250767 [=C57*C5] | E57: 2723.950025 [=D11-D57] | F57: 49151.10473 [=C57-E57]
B58: 33 | C58: 49151.10473 [=F57] | D58: 688.115466 [=C58*C5] | E58: 2762.085325 [=D11-D58] | F58: 46389.019404 [=C58-E58]
B59: 34 | C59: 46389.019404 [=F58] | D59: 649.446272 [=C59*C5] | E59: 2800.75452 [=D11-D59] | F59: 43588.264885 [=C59-E59]
B60: 35 | C60: 43588.264885 [=F59] | D60: 610.235708 [=C60*C5] | E60: 2839.965083 [=D11-D60] | F60: 40748.299802 [=C60-E60]
B61: 36 | C61: 40748.299802 [=F60] | D61: 570.476197 [=C61*C5] | E61: 2879.724594 [=D11-D61] | F61: 37868.575207 [=C61-E61]
B62: 37 | C62: 37868.575207 [=F61] | D62: 530.160053 [=C62*C5] | E62: 2920.040739 [=D11-D62] | F62: 34948.534469 [=C62-E62]
B63: 38 | C63: 34948.534469 [=F62] | D63: 489.279483 [=C63*C5] | E63: 2960.921309 [=D11-D63] | F63: 31987.61316 [=C63-E63]
B64: 39 | C64: 31987.61316 [=F63] | D64: 447.826584 [=C64*C5] | E64: 3002.374207 [=D11-D64] | F64: 28985.238953 [=C64-E64]
B65: 40 | C65: 28985.238953 [=F64] | D65: 405.793345 [=C65*C5] | E65: 3044.407446 [=D11-D65] | F65: 25940.831506 [=C65-E65]
B66: 41 | C66: 25940.831506 [=F65] | D66: 363.171641 [=C66*C5] | E66: 3087.02915 [=D11-D66] | F66: 22853.802356 [=C66-E66]
B67: 42 | C67: 22853.802356 [=F66] | D67: 319.953233 [=C67*C5] | E67: 3130.247559 [=D11-D67] | F67: 19723.554798 [=C67-E67]
B68: 43 | C68: 19723.554798 [=F67] | D68: 276.129767 [=C68*C5] | E68: 3174.071024 [=D11-D68] | F68: 16549.483773 [=C68-E68]
B69: 44 | C69: 16549.483773 [=F68] | D69: 231.692773 [=C69*C5] | E69: 3218.508019 [=D11-D69] | F69: 13330.975755 [=C69-E69]
B70: 45 | C70: 13330.975755 [=F69] | D70: 186.633661 [=C70*C5] | E70: 3263.567131 [=D11-D70] | F70: 10067.408624 [=C70-E70]
B71: 46 | C71: 10067.408624 [=F70] | D71: 140.943721 [=C71*C5] | E71: 3309.257071 [=D11-D71] | F71: 6758.151553 [=C71-E71]
B72: 47 | C72: 6758.151553 [=F71] | D72: 94.614122 [=C72*C5] | E72: 3355.58667 [=D11-D72] | F72: 3402.564883 [=C72-E72]
B73: 48 | C73: 3402.564883 [=F72] | D73: 47.635908 [=C73*C5] | E73: 3402.564883 [=D11-D73] | F73: 0.0 [=C73-E73]
B74: Saldo final (deve ser ≈ 0): | F74: 0.0 [=F73]
B75: Verificação: saldo devedor após 12ª parcela (linha 12 da tabela): | F75: 97043.134735 [=F37]
B77: Observação: a Tabela Price tem PMT constante, mas os juros 'caem' ao longo do tempo (porque incidem sobre saldo decrescente), enquanto a amortização do principal cresce. Nas primeiras parcelas, o cliente está pagando majoritariamente JUROS — daí a vantagem em quitar antecipadamente quando há sobra de caixa.

## Page 6

Sheet: **Q5**

A1: Q5 — Planejamento de Aposentadoria (Acumulação + Perpetuidade)
B3: Premissas (todas em termos REAIS)
B4: Renda mensal desejada (R$) | C4: 15000
B5: Renda alternativa (cenário c) | C5: 25000
B6: Juro real mensal na aposentadoria | C6: 0.004
B7: Juro real mensal na acumulação | C7: 0.007
B8: Anos até aposentar | C8: 35
B9: Meses por ano | C9: 12
B11: a) Montante necessário (Perpetuidade Simples)
B12: VP_perp = PMT / i
B13: Montante necessário (R$ 15k/mês): | D13: 3750000 [=C4/C6]
B15: b) Aporte mensal na fase de acumulação (FV de Anuidade)
B16: FV = PMT × [(1+i)^n - 1] / i  ⟹  PMT = FV × i / [(1+i)^n - 1]
B17: Número de meses de acumulação: | D17: 420 [=C8*C9]
B18: Aporte mensal (analítico): | D18: 1481.118311 [=D13*C7/((1+C7)^D17-1)]
B19: Aporte mensal (verificação via PMT()): | D19: 1481.118311 [=-PMT(C7,D17,0,D13)]
B21: c) Cenário alternativo: renda de R$ 25.000/mês
B22: Montante necessário (R$ 25k/mês): | D22: 6250000 [=C5/C6]
B23: Aporte mensal (cenário 25k): | D23: 2468.530519 [=D22*C7/((1+C7)^D17-1)]
B24: Razão (R$25k / R$15k): | D24: 1.666667 [=D23/D18]
B26: Comentário: a relação entre aporte e renda de aposentadoria é LINEAR (proporcional). Dobrar a renda desejada exige dobrar o aporte mensal. Se Henri quiser viver com 25/15 ≈ 1,67× mais na aposentadoria, precisa poupar 1,67× mais hoje. Essa linearidade é a fórmula 'mágica' do FIRE — quem começa cedo (35 anos no caso) tem aporte mensal absurdamente baixo graças aos juros compostos.

## Page 7

Sheet: **Q6**

A1: Q6 — Modelo de Gordon e Sensibilidade a Juros
B3: Premissas
B4: Dividendo esperado D1 (R$) | C4: 4.8
B5: Crescimento perpétuo g (a.a.) | C5: 0.04
B6: Custo de capital ke inicial (a.a.) | C6: 0.11
B7: Custo de capital ke após choque (a.a.) | C7: 0.13
B9: a) Preço justo via Modelo de Gordon
B10: P0 = D1 / (k - g)
B11: Preço justo (k = 11%): | D11: 68.571429 [=C4/(C6-C5)]
B13: b) Choque na taxa de juros (k → 13%)
B14: Novo preço (k = 13%): | D14: 53.333333 [=C4/(C7-C5)]
B15: Variação % no preço: | D15: -0.222222 [=D14/D11-1]
B17: Análise de Sensibilidade — Preço Justo em função de k
B18: k (a.a.) | C18: Preço P (R$) | D18: Δ% vs caso-base
B19: 0.08 | C19: 120 [=C4/(B19-C5)] | D19: 0.75 [=C19/D11-1]
B20: 0.09 | C20: 96 [=C4/(B20-C5)] | D20: 0.4 [=C20/D11-1]
B21: 0.1 | C21: 80 [=C4/(B21-C5)] | D21: 0.166667 [=C21/D11-1]
B22: 0.11 | C22: 68.571429 [=C4/(B22-C5)] | D22: 0 [=C22/D11-1]
B23: 0.12 | C23: 60 [=C4/(B23-C5)] | D23: -0.125 [=C23/D11-1]
B24: 0.13 | C24: 53.333333 [=C4/(B24-C5)] | D24: -0.222222 [=C24/D11-1]
B25: 0.14 | C25: 48 [=C4/(B25-C5)] | D25: -0.3 [=C25/D11-1]
B26: 0.15 | C26: 43.636364 [=C4/(B26-C5)] | D26: -0.363636 [=C26/D11-1]
B29: Comentário: o aumento de 200 bps em k (de 11% para 13%) causa queda de cerca de 22% no preço da ação. Os fundamentos (D1 e g) NÃO mudaram — a empresa continua gerando os mesmos lucros. O que mudou foi o DENOMINADOR (k - g), e como (k - g) é um número pequeno, qualquer aumento percentual de k tem efeito alavancado. Esta é a transmissão direta da política monetária aos preços de ativos: subir juros ⇒ subir k ⇒ ações caem mecanicamente.

## Page 8

Sheet: **Q7**

A1: Q7 — VPL e TIR de um Projeto Industrial
B3: Premissas
B4: Custo de capital base k (a.a.) | C4: 0.12
B5: Custo de capital de stress k' (a.a.) | C5: 0.2
B7: Fluxo de Caixa do Projeto (R$ mil)
B8: Ano | C8: 0 | D8: 1 | E8: 2 | F8: 3 | G8: 4 | H8: 5
B9: FCL (R$ mil) | C9: -800 | D9: 250 | E9: 280 | F9: 310 | G9: 350 | H9: 400
B10: t (período) | C10: 0 | D10: 1 | E10: 2 | F10: 3 | G10: 4 | H10: 5
B11: Fator de desconto (1+k)^t | C11: 1 [=(1+$C$4)^C10] | D11: 1.12 [=(1+$C$4)^D10] | E11: 1.2544 [=(1+$C$4)^E10] | F11: 1.404928 [=(1+$C$4)^F10] | G11: 1.573519 [=(1+$C$4)^G10] | H11: 1.762342 [=(1+$C$4)^H10]
B12: VP do fluxo (FC / fator) | C12: -800 [=C9/C11] | D12: 223.214286 [=D9/D11] | E12: 223.214286 [=E9/E11] | F12: 220.651877 [=F9/F11] | G12: 222.431327 [=G9/G11] | H12: 226.970742 [=H9/H11]
B14: a) VPL @ k base (12%)
B15: VPL = soma dos VPs: | C15: 316.482518 [=SUM(C12:H12)]
B16: Verificação via NPV() (cuidado: NPV() já assume t=1 no 1º arg): | C16: 316.482518 [=C9+NPV($C$4,D9:H9)]
B17: Cria valor? | C17: SIM (VPL > 0) [=IF(C15>0,"SIM (VPL > 0)","NÃO (VPL ≤ 0)")]
B19: b) TIR do projeto
B20: TIR (raiz que zera o VPL): | C20: 0.256907 [=IRR(C9:H9)]
B21: Comparar com k base: | C21: TIR > k ⇒ aceita [=IF(C20>$C$4,"TIR > k ⇒ aceita","TIR ≤ k ⇒ rejeita")]
B23: c) Stress: e se k subir para 20%?
B24: VPL @ k stress: | C24: 111.715535 [=C9+NPV($C$5,D9:H9)]
B25: Continua viável? | C25: SIM (ainda cria valor) [=IF(C24>0,"SIM (ainda cria valor)","NÃO (destrói valor)")]
B27: Comentário: a TIR de ~25,7% é a 'rentabilidade interna' do projeto — o juro implícito do investimento. Se k = 12%, o projeto rende muito mais que o custo de capital, portanto cria valor (VPL ≈ R$ 316 mil). Mas se uma crise levar k para 20%, o spread (TIR - k) cai para ~5,7 p.p. e o VPL cai significativamente. Em k > TIR, o projeto destruiria valor — abandonar é a decisão racional.

## Page 9

Sheet: **Q8**

A1: Q8 — Consistência: Fluxos Nominais vs. Fluxos Reais
B3: Premissas
B4: Custo de capital nominal k_nom | C4: 0.14
B5: Inflação esperada π | C5: 0.05
B7: Fluxo de Caixa Nominal (R$ mil)
B8: Ano | C8: 0 | D8: 1 | E8: 2 | F8: 3 | G8: 4
B9: FCL Nominal | C9: -1500 | D9: 500 | E9: 600 | F9: 700 | G9: 800
B10: t | C10: 0 | D10: 1 | E10: 2 | F10: 3 | G10: 4
B11: VP nominal (FC_n / (1+k_nom)^t) | C11: -1500 [=C9/(1+$C$4)^C10] | D11: 438.596491 [=D9/(1+$C$4)^D10] | E11: 461.680517 [=E9/(1+$C$4)^E10] | F11: 472.480061 [=F9/(1+$C$4)^F10] | G11: 473.664222 [=G9/(1+$C$4)^G10]
B13: a) VPL pelo método nominal
B14: VPL nominal: | C14: 346.421292 [=SUM(C11:G11)]
B16: b) Taxa real (Fisher)
B17: k_real = (1 + k_nom)/(1 + π) - 1: | C17: 0.085714 [=(1+$C$4)/(1+$C$5)-1]
B19: c) VPL pelo método real (deflacionando os fluxos)
B20: FCL real (FC_nominal / (1+π)^t): | C20: -1500 [=C9/(1+$C$5)^C10] | D20: 476.190476 [=D9/(1+$C$5)^D10] | E20: 544.217687 [=E9/(1+$C$5)^E10] | F20: 604.686319 [=F9/(1+$C$5)^F10] | G20: 658.16198 [=G9/(1+$C$5)^G10]
B21: VP real (FC_real / (1+k_real)^t): | C21: -1500 [=C20/(1+$C$17)^C10] | D21: 438.596491 [=D20/(1+$C$17)^D10] | E21: 461.680517 [=E20/(1+$C$17)^E10] | F21: 472.480061 [=F20/(1+$C$17)^F10] | G21: 473.664222 [=G20/(1+$C$17)^G10]
B22: VPL real: | C22: 346.421292 [=SUM(C21:G21)]
B24: Diferença entre os dois VPLs (deve ser ZERO): | C24: 0 [=C14-C22]
B26: Princípio fundamental: fluxo nominal exige taxa nominal; fluxo real exige taxa real. Os dois caminhos DEVEM produzir o mesmo VPL — é a Equação de Fisher se manifestando consistentemente. Misturar (fluxo nominal com taxa real, ou vice-versa) é erro recorrente em modelagem que pode 'criar' ou 'destruir' valor artificialmente em DCFs. Em modelos institucionais, padroniza-se trabalhar em termos NOMINAIS, explicitando a inflação dentro de cada premissa de revenue/cost.

## Page 10

Sheet: **Q9**

A1: Q9 — Marcação a Mercado de uma LTN (Zero Cupom)
B3: Premissas
B4: Valor de Face (R$) | C4: 1000
B5: Prazo n (anos) | C5: 4
B6: Yield inicial y0 (a.a.) | C6: 0.11
B7: Yield após choque y1 (a.a.) | C7: 0.135
B9: a) Preço unitário inicial (PU0)
B10: PU0 = VF / (1 + y0)^n
B11: PU0: | D11: 658.730974 [=C4/(1+C6)^C5]
B13: b) Preço após choque (PU1) e variação
B14: PU1: | D14: 602.582554 [=C4/(1+C7)^C5]
B15: Variação % (exata): | D15: -0.085237 [=D14/D11-1]
B17: c) Estimativa via Modified Duration
B18: Para zero-cupom: D_mac = n
B19: Macaulay Duration: | D19: 4 [=C5]
B20: Modified Duration: D_mod = D_mac / (1 + y0) | D20: 3.603604 [=D19/(1+C6)]
B21: Variação Δy: | D21: 0.025 [=C7-C6]
B22: Estimativa: ΔP/P ≈ -D_mod × Δy: | D22: -0.09009 [=-D20*D21]
B23: Erro da aproximação (estimativa - exata): | D23: -0.004853 [=D22-D15]
B25: Comentário: a Modified Duration é uma APROXIMAÇÃO LINEAR da relação preço-yield, válida para Δy pequenos. Aqui Δy = +250 bps (grande), e a função preço é convexa: ela 'dobra' para cima na queda, e a aproximação linear superestima a queda real (-9,01% estimado vs -8,52% exato). A correção envolveria adicionar o termo de Convexidade (segunda derivada). Em mesas reais, para Δy > 100 bps, duration sozinha já fica imprecisa.

## Page 11

Sheet: **Q10**

A1: Q10 — Duration de um Título com Cupom (NTN-F sintética)
B3: Premissas
B4: Valor de Face (R$) | C4: 1000
B5: Cupom semestral (R$) | C5: 50
B6: Prazo restante (semestres) | C6: 4
B7: Yield semestral (regime composto) | C7: 0.06
B9: Tabela de fluxos e Duration
B10: t (sem.) | C10: Fluxo FCt | D10: (1+y)^t | E10: VP do fluxo | F10: Peso (VP/P) | G10: t × Peso
B11: 1 | C11: 50 [=C5] | D11: 1.06 [=(1+C7)^B11] | E11: 47.169811 [=C11/D11] | F11: 0.048863 [=E11/E15] | G11: 0.048863 [=B11*F11]
B12: 2 | C12: 50 [=C5] | D12: 1.1236 [=(1+C7)^B12] | E12: 44.499822 [=C12/D12] | F12: 0.046097 [=E12/E15] | G12: 0.092194 [=B12*F12]
B13: 3 | C13: 50 [=C5] | D13: 1.191016 [=(1+C7)^B13] | E13: 41.980964 [=C13/D13] | F13: 0.043488 [=E13/E15] | G13: 0.130464 [=B13*F13]
B14: 4 | C14: 1050 [=C5+C4] | D14: 1.262477 [=(1+C7)^B14] | E14: 831.698346 [=C14/D14] | F14: 0.861552 [=E14/E15] | G14: 3.446208 [=B14*F14]
B15: Preço (P): | E15: 965.348944 [=SUM(E11:E14)]
B16: Soma dos pesos (deve ser 1): | F16: 1 [=SUM(F11:F14)]
B17: D_mac (em semestres): | G17: 3.717729 [=SUM(G11:G14)]
B18: D_mac (em anos = D_mac_sem / 2): | G18: 1.858864 [=G17/2]
B19: D_mod (semestres) = D_mac / (1+y): | G19: 3.507291 [=G17/(1+C7)]
B21: Comparação com prazo de vencimento
B22: Prazo (semestres): | G22: 4 [=C6]
B23: Diferença prazo - D_mac: | G23: 0.282271 [=C6-G17]
B25: Comentário: como há cupons intermediários, parte do 'centro de massa' está antes do vencimento — logo, D_mac < n. Quanto MAIORES os cupons relativos ao face (cupom rate elevada) ou MAIOR a yield, mais a duration se comprime para perto do presente. D_mac = n só quando o título é zero-cupom (LTN), que é o ativo de renda fixa MAIS SENSÍVEL a juros para um dado prazo.

## Page 12

Sheet: **Q11**

A1: Q11 — Duration de uma Perpetuidade Imobiliária
B3: Premissas
B4: NOI anual (R$) | C4: 8000
B5: Cap rate inicial y0 (a.a.) | C5: 0.08
B6: Cap rate após choque y1 (a.a.) | C6: 0.095
B8: a) Valor justo do imóvel
B9: P0 = NOI / y0
B10: P0: | D10: 100000 [=C4/C5]
B12: b) Duration via fórmulas fechadas
B13: Para perpetuidade simples: D_mac = (1+y)/y
B14: D_mac (anos): | D14: 13.5 [=(1+C5)/C5]
B15: D_mod = D_mac / (1+y) = 1/y: | D15: 12.5 [=1/C5]
B17: c) Variação no preço (exata vs estimada)
B18: P1 com cap rate de 9,5%: | D18: 84210.526316 [=C4/C6]
B19: Variação % EXATA: | D19: -0.157895 [=D18/D10-1]
B20: Variação % ESTIMADA via D_mod (-D_mod × Δy): | D20: -0.1875 [=-D15*(C6-C5)]
B21: Diferença (estimativa - exata): | D21: -0.029605 [=D20-D19]
B23: Comentário: numa perpetuidade, a curvatura (convexidade) da função P(y) = NOI/y é EXTREMA — a função é uma hipérbole. Por isso a aproximação linear via D_mod superestima muito a queda (-18,75% estimada vs -15,79% exata). FIIs e empresas perpétuas (Value/Growth) precisam de modelagem de convexidade, não basta Duration. Esse é um dos motivos pelos quais a sensibilidade de FIIs a alta de juros longa é tão violenta no curto prazo (cap rate sobe ⇒ preço dos imóveis cai).

## Page 13

Sheet: **Q12**

A1: Q12 — Decisão Make or Buy (VPL Incremental Perpétuo)
B3: Premissas
B4: Custo anual da terceirização (R$) | C4: 1150000
B5: Investimento inicial frota própria (R$) | C5: 5500000
B6: Opex anual frota própria (R$) | C6: 550000
B7: Custo de capital k (a.a.) | C7: 0.1
B9: a) VP do custo total de cada opção
B10: Opção A — Terceirizar: VP = PMT_anual / k
B11: VP custo Opção A: | D11: 11500000 [=C4/C7]
B13: Opção B — Frota: VP = I0 + opex / k
B14: VP custo Opção B: | D14: 11000000 [=C5+C6/C7]
B16: b) Decisão e ganho de valor
B17: Diferença (B - A) — negativa significa B é mais barata: | D17: -500000 [=D14-D11]
B18: Decisão racional: | D18: Comprar Frota (Opção B) [=IF(D17<0,"Comprar Frota (Opção B)","Terceirizar (Opção A)")]
B19: Economia em VP da decisão correta: | D19: 500000 [=ABS(D17)]
B21: c) Indiferença (k* tal que VP_A = VP_B)
B22: VP_A = VP_B  ⟹  PMT_A/k = I0 + opex/k  ⟹  (PMT_A - opex)/k = I0  ⟹  k* = (PMT_A - opex)/I0
B23: Cross-over rate k*: | D23: 0.109091 [=(C4-C6)/C5]
B25: Sensibilidade: VP em função de k
B26: k (a.a.) | C26: VP Opção A | D26: VP Opção B | E26: Diferença (B-A)
B27: 0.06 | C27: 19166666.666667 [=C4/B27] | D27: 14666666.666667 [=C5+C6/B27] | E27: -4500000 [=D27-C27]
B28: 0.08 | C28: 14375000 [=C4/B28] | D28: 12375000 [=C5+C6/B28] | E28: -2000000 [=D28-C28]
B29: 0.1 | C29: 11500000 [=C4/B29] | D29: 11000000 [=C5+C6/B29] | E29: -500000 [=D29-C29]
B30: 0.12 | C30: 9583333.333333 [=C4/B30] | D30: 10083333.333333 [=C5+C6/B30] | E30: 500000 [=D30-C30]
B31: 0.15 | C31: 7666666.666667 [=C4/B31] | D31: 9166666.666667 [=C5+C6/B31] | E31: 1500000 [=D31-C31]
B32: 0.2 | C32: 5750000 [=C4/B32] | D32: 8250000 [=C5+C6/B32] | E32: 2500000 [=D32-C32]
B34: Comentário: o cross-over rate (~10,9%) é a taxa onde as duas opções se equivalem em VP. Para k < k*, comprar é mais barato (você 'aluga' caro do mercado e capex inicial não é tão pesado em VP); para k > k*, terceirizar vence (capex inicial fica caro relativo à dívida implícita). Quanto MAIOR o juro, mais penaliza decisões de capex pesado — exatamente por isso, em 2022-2023, várias empresas brasileiras abandonaram projetos de internalização de operação e foram para asset-light models.

## Page 14

Sheet: **Q13**

A1: Q13 — Transmissão da Política Monetária ao Preço de Ações
B3: Premissas
B4: D1 nominal (R$) | C4: 6
B5: Crescimento real perpétuo g_real | C5: 0.03
B6: Inflação esperada π | C6: 0.04
B7: Taxa real livre de risco inicial r_f_real | C7: 0.06
B8: Prêmio de risco p | C8: 0.04
B9: Taxa real livre de risco após choque | C9: 0.075
B11: a) r_f nominal via Fisher
B12: r_f nominal: | C12: (1+rf_real)(1+π) - 1 | D12: 0.1024 [=(1+C7)*(1+C6)-1]
B14: b) k_e e g nominais
B15: k_e nominal = r_f nominal + prêmio: | D15: 0.1424 [=D12+C8]
B16: g nominal = (1+g_real)(1+π) - 1: | D16: 0.0712 [=(1+C5)*(1+C6)-1]
B18: c) Preço justo (Gordon nominal)
B19: P0 = D1 / (k_e - g_nom): | D19: 84.269663 [=C4/(D15-D16)]
B21: d) Choque fiscal: r_f_real → 7,5%
B22: Novo r_f nominal: | D22: 0.118 [=(1+C9)*(1+C6)-1]
B23: Novo k_e (com prêmio constante): | D23: 0.158 [=D22+C8]
B24: Novo preço justo: | D24: 69.124424 [=C4/(D23-D16)]
B25: Variação % no preço: | D25: -0.179724 [=D24/D19-1]
B27: Comentário: este é o mecanismo pelo qual a política fiscal afeta o preço das ações sem precisar mexer em nenhum lucro corporativo. Crise fiscal ⇒ NTN-B longa abre ⇒ k_e sobe ⇒ Gordon entrega P menor. Em 2024-2025, esse foi o canal dominante de queda do Ibovespa: NTN-Bs longas saíram de IPCA+5% para IPCA+7,5%, e o índice corrigiu reflexamente, mesmo com lucros corporativos saudáveis.

## Page 15

Sheet: **Q14**

A1: Q14 — Conflito VPL vs. TIR (Cross-Over Rate)
B3: Premissas
B4: Custo de capital k (a.a.) | C4: 0.1
B6: Fluxos de caixa (R$ mi)
B7: Projeto | C7: Ano 0 | D7: Ano 1 | E7: Ano 2 | F7: Ano 3
B8: Projeto A | C8: -100 | D8: 60 | E8: 50 | F8: 40
B9: Projeto B | C9: -100 | D9: 20 | E9: 50 | F9: 90
B10: Incremental (B - A) | C10: 0 [=C9-C8] | D10: -40 [=D9-D8] | E10: 0 [=E9-E8] | F10: 50 [=F9-F8]
B12: a) VPL e TIR @ k = 10%
C13: VPL | D13: TIR
B14: Projeto A | C14: 25.920361 [=C8+NPV($C$4,D8:F8)] | D14: 0.253474 [=IRR(C8:F8)]
B15: Projeto B | C15: 27.122464 [=C9+NPV($C$4,D9:F9)] | D15: 0.217645 [=IRR(C9:F9)]
B16: Há conflito de ranking? | C16: SIM (VPL e TIR discordam) [=IF((C14>C15)<>(D14>D15),"SIM (VPL e TIR discordam)","NÃO (concordam)")]
B17: Decisão pelo critério VPL (mais correto): | C17: Projeto B [=IF(C14>C15,"Projeto A","Projeto B")]
B19: b) Cross-Over Rate (TIR do incremental B-A)
B20: k* = TIR do fluxo incremental (B-A): | C20: 0.118034 [=IRR(C10:F10)]
B22: Sensibilidade: VPL de A e B em função de k
B23: k | C23: VPL_A | D23: VPL_B | E23: VPL_B - VPL_A | F23: Vencedor
B24: 0.05 | C24: 37.047835 [=C8+NPV(B24,D8:F8)] | D24: 42.144477 [=C9+NPV(B24,D9:F9)] | E24: 5.096642 [=D24-C24] | F24: B [=IF(C24>D24,"A","B")]
B25: 0.08 | C25: 30.175786 [=C8+NPV(B25,D8:F8)] | D25: 32.830361 [=C9+NPV(B25,D9:F9)] | E25: 2.654575 [=D25-C25] | F25: B [=IF(C25>D25,"A","B")]
B26: 0.1 | C26: 25.920361 [=C8+NPV(B26,D8:F8)] | D26: 27.122464 [=C9+NPV(B26,D9:F9)] | E26: 1.202104 [=D26-C26] | F26: B [=IF(C26>D26,"A","B")]
B27: 0.118 | C27: 22.293976 [=C8+NPV(B27,D8:F8)] | D27: 22.296151 [=C9+NPV(B27,D9:F9)] | E27: 0.002175 [=D27-C27] | F27: B [=IF(C27>D27,"A","B")]
B28: 0.15 | C28: 16.281746 [=C8+NPV(B28,D8:F8)] | D28: 14.374949 [=C9+NPV(B28,D9:F9)] | E28: -1.906797 [=D28-C28] | F28: A [=IF(C28>D28,"A","B")]
B29: 0.2 | C29: 7.87037 [=C8+NPV(B29,D8:F8)] | D29: 3.472222 [=C9+NPV(B29,D9:F9)] | E29: -4.398148 [=D29-C29] | F29: A [=IF(C29>D29,"A","B")]
B30: 0.25 | C30: 0.48 [=C8+NPV(B30,D8:F8)] | D30: -5.92 [=C9+NPV(B30,D9:F9)] | E30: -6.4 [=D30-C30] | F30: A [=IF(C30>D30,"A","B")]
B32: Conflito: pela TIR, A vence (25,3% > 21,8%); pelo VPL @ k=10%, B vence. Por que? Porque a TIR implicitamente assume que os fluxos intermédios são reinvestidos à PRÓPRIA TIR (25,3% no caso de A). Numa realidade onde o custo de capital de mercado é 10%, isso é irrealista. O VPL é mais correto pois assume reinvestimento à taxa de mercado (k = 10%). A cross-over rate (~11,8%) é o ponto onde o conflito deixa de existir: para k < 11,8%, B ganha; para k > 11,8%, A ganha. O Projeto B é mais 'long-duration' (fluxos pesados no fim) — mais sensível ao desconto, melhor em juros baixos.

## Page 16

Sheet: **Q15**

A1: Q15 — Build-to-Suit vs. Compra Financiada
B3: Premissas
B4: Aluguel mensal Opção A (R$) | C4: 80000
B5: Investimento inicial Opção B (R$) | C5: 8000000
B6: Taxa do financiamento (a.m.) | C6: 0.009
B7: Prazo (meses) | C7: 180
B8: Manutenção mensal Opção B (R$) | C8: 8000
B9: Custo de capital da empresa (a.m.) | C9: 0.008
B11: a) VP do custo Opção A (Aluguel BTS)
B12: VP_A = aluguel × [(1+k)^n - 1] / [k × (1+k)^n]
B13: VP custo Opção A: | D13: 7617108.762343 [=C4*((1+C9)^C7-1)/(C9*(1+C9)^C7)]
B14: Verificação via PV(): | D14: 7617108.762343 [=-PV(C9,C7,C4)]
B16: b) PMT do financiamento e VP da Opção B
B17: PMT financiamento = I0 × i × (1+i)^n / [(1+i)^n - 1]
B18: PMT financiamento mensal: | D18: 89925.585586 [=C5*C6*(1+C6)^C7/((1+C6)^C7-1)]
B19: VP das parcelas (descontadas a k): | D19: 8562162.074087 [=D18*((1+C9)^C7-1)/(C9*(1+C9)^C7)]
B20: VP da manutenção (descontada a k): | D20: 761710.876234 [=C8*((1+C9)^C7-1)/(C9*(1+C9)^C7)]
B21: VP custo Opção B (financiamento + manutenção): | D21: 9323872.950322 [=D19+D20]
B23: c) Decisão e economia
B24: Diferença (B - A): | D24: 1706764.187979 [=D21-D13]
B25: Opção mais barata em VP: | D25: Opção A (Alugar) [=IF(D24<0,"Opção B (Comprar)","Opção A (Alugar)")]
B26: Economia em R$: | D26: 1706764.187979 [=ABS(D24)]
B28: d) Análise crítica — fator não capturado: o VALOR RESIDUAL do galpão ao final dos 15 anos. Na Opção A, a empresa devolve o imóvel; na Opção B, ela é DONA do ativo, que possui valor de mercado mesmo depreciado (terreno + estrutura + benfeitorias). Se incluirmos um valor residual estimado de, digamos, R$ 6 mi ao final do mês 180 (em VP a 0,8% a.m., isso vale ≈ R$ 1,44 mi hoje), a equação se inverte completamente: a Opção B passa a ser mais barata em ~R$ 1,4 mi. Esse é o argumento clássico do 'rent vs buy': comprar parece mais caro em parcelas, mas você acumula um ativo. Em economias com inflação imobiliária alta, comprar tende a ganhar; em economias com queda de preços de imóveis, alugar pode ser melhor.
