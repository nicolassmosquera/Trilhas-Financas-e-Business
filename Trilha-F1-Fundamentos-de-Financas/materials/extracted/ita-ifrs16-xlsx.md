---
slug: ita-ifrs16-xlsx
source: materials/raw/22_TREINAMENTO_ITA-Finance-2026_IFRS16-EBITDA-ROIC.xlsx
pages: 3
extracted_pages: all
extracted_with: openpyxl (one '## Page N' per sheet; cell = value, [= formula] when it is a formula)
quality: good
---

## Page 1

Sheet: **Classifications**

B2: Use a classificação abaixo
B4: (+/-) WK
B5: (+/-) Others Operational
B6: (+/-) PP&E
B7: (+/-) M&As
B8: (+/-) Emprestimos
B9: IFRS Balance
B10: (+/-) Other Financial
B11: (+/-) Intangible
B12: (-) Taxes
B13: (+/-) Capital social
B14: (-) Dividendos
B15: (+/-) Others

## Page 2

Sheet: **Financial Statements**

B3: DRE - Pós-IFRS 16 | D3: 2021 | E3: 2022 | F3: 2023
B4: Receita Líquida de Vendas | D4: 41898 | E4: 54520 | F4: 66503
B5: % Var. YoY | E5: 0.301255 [=E4/D4-1] | F5: 0.219791 [=F4/E4-1]
B7: COGS | D7: -34753 [=D10+D12] | E7: -45557 [=E10+E12] | F7: -55682 [=F10+F12]
B8: % RL | D8: -0.829467 [=D7/D4] | E8: -0.835602 [=E7/E4] | F8: -0.837286 [=F7/F4]
B10: Custo das Mercadorias Vendidas | D10: -34704.373212 | E10: -45486 | F10: -55600
B12: Depreciação (Logística) | D12: -48.626788 | E12: -71 | F12: -82
B14: Lucro Bruto | D14: 7145.0 | E14: 8963 | F14: 10821
B15: % RL | D15: 0.170533 [=D14/D$4] | E15: 0.164398 [=E14/E$4] | F15: 0.162714 [=F14/F$4]
B17: Despesas Operacionais | D17: -4613 [=D20+D22+D24+D26+D29] | E17: -6157 [=E20+E22+E24+E26+E29] | F17: -7587 [=F20+F22+F24+F26+F29]
B18: % RL | D18: -0.110101 [=D17/D4] | E18: -0.112931 [=E17/E4] | F18: -0.114085 [=F17/F4]
B20: Despesas com Vendas | D20: -3334 | E20: -4379 | F20: -5411
B21: % RL | D21: -0.079574 [=D20/D$4] | E21: -0.080319 [=E20/E$4] | F21: -0.081365 [=F20/F$4]
B22: Despesas Gerais e Administrativas | D22: -588 | E22: -787 | F22: -831
B23: % RL | D23: -0.014034 [=D22/D$4] | E23: -0.014435 [=E22/E$4] | F23: -0.012496 [=F22/F$4]
B24: Outras Despesas Operacionais, Líquidas | D24: -53 | E24: -72 | F24: 49
B25: % RL | D25: -0.001265 [=D24/D$4] | E25: -0.001321 [=E24/E$4] | F25: 0.000737 [=F24/F$4]
B26: Reversão da Depreciação Logística | D26: 48.626788 [=-D12] | E26: 71 [=-E12] | F26: 82 [=-F12]
B27: % RL | D27: 0.001161 [=D26/D$4] | E27: 0.001302 [=E26/E$4] | F27: 0.001233 [=F26/F$4]
B29: Depreciação e Amortização - Total | D29: -686.626788 [=-638+D12] | E29: -990 [=-919+E12] | F29: -1476 [=-1394+F12]
B30: IFRS-16 (Direito de Uso) | D30: -248.455362 [=D29-D31] | E30: -357.98129 [=E29-E31] | F30: -506.632617 [=F29-F31]
B31: Imobilizado/Intangível | D31: -438.171426 | E31: -632.01871 | F31: -969.367383
B33: Resultado da Equivalência Patrimonial | D33: 47 | E33: 44 | F33: 51
B35: EBIT | D35: 2579.0 | E35: 2850 | F35: 3285
B36: % RL | D36: 0.061554 [=D35/D$4] | E36: 0.052274 [=E35/E$4] | F36: 0.049396 [=F35/F$4]
B38: Resultado Financeiro Líquido | D38: -730 | E38: -1515 | F38: -2731
B39: IFRS-16 (Juros de Arrendamento) | D39: -291.001113 | E39: -506.300344 | F39: -897.642823
B40: Resultado Financeiro "Puro" | D40: -438.998887 | E40: -1008.699656 | F40: -1833.357177
B42: Impostos | D42: -239.0 [=D44-D38-D35] | E42: -115 [=E44-E38-E35] | F42: 156 [=F44-F38-F35]
B44: Lucro Líquido | D44: 1610.0 | E44: 1220 | F44: 710
B45: % RL | D45: 0.038427 [=D44/D4] | E45: 0.022377 [=E44/E4] | F45: 0.010676 [=F44/F4]
B47: EBITDA IFRS 16 | D47: 3265.626788 [=D35-D29] | E47: 3840 [=E35-E29] | F47: 4761 [=F35-F29]
B49: EBITDA IFRS 16 Ajustado | D49: 3218.626788 [=D35-D29-D33] | E49: 3796 [=E35-E29-E33] | F49: 4710 [=F35-F29-F33]
B52: Balanço Patrimonial - Pós-IFRS 16 | C52: Alocação | D52: 2023 | E52: 2024 | F52: 2025
B53: Ativo Circulante | D53: 8772 | E53: 14179 | F53: 14616
B54: Caixa e equivalentes de caixa | D54: 2550 | E54: 5842 | F54: 5459
B55: Contas a receber | C55: (+/-) WK | D55: 265 | E55: 570 | F55: 1199
B56: Estoques | C56: (+/-) WK | D56: 4380 | E56: 6467 | F56: 6664
B57: Tributos a recuperar | C57: (-) Taxes | D57: 876 | E57: 1055 | F57: 1100
B58: Instrumentos financeiros derivativos | C58: (+/-) Other Financial | D58: 4 | E58: 27 | F58: 48
B59: Dividendos a receber | C59: (-) Dividendos | D59: 16 | E59: 0 | F59: 0
B60: Ativos mantidos para Venda | C60: (+/-) M&As | D60: 550 | E60: 95 | F60: 0
B61: Despesas antecipadas | C61: (+/-) WK | D61: 72 | E61: 71 | F61: 73
B62: Outras contas a receber | C62: (+/-) WK | D62: 59 | E62: 52 | F62: 73
B63: Ativo Não Circulante | D63: 14082 | E63: 26439 | F63: 28561
B64: Imposto de renda e contribuição social diferidos | C64: (-) Taxes | D64: 45 | E64: 6 | F64: 171
B65: Tributos a recuperar | C65: (-) Taxes | D65: 770 | E65: 927 | F65: 573
B66: Instrumentos financeiros derivativos | C66: (+/-) Other Financial | D66: 28 | E66: 155 | F66: 226
B67: Partes relacionadas | C67: (+/-) Others | D67: 114 | E67: 252 | F67: 23
B68: Depósitos judiciais | C68: (+/-) Others Operational | D68: 119 | E68: 56 | F68: 44
B69: Despesas antecipadas | C69: (+/-) Others Operational | D69: 10 | E69: 9 | F69: 9
B70: Outras contas a receber | C70: (+/-) Others Operational | D70: 0 | E70: 0 | F70: 109
B71: Investimentos | C71: (+/-) Other Financial | D71: 789 | E71: 833 | F71: 864
B72: Imobilizado | C72: (+/-) PP&E | D72: 6700 | E72: 11582 | F72: 13148
B73: Intangível | C73: (+/-) Intangible | D73: 1887 | E73: 5000 | F73: 5172
B74: Direito de Uso | C74: IFRS Balance | D74: 3620 | E74: 7619 | F74: 8222
B75: TOTAL DO ATIVO | D75: 22854 | E75: 40618 | F75: 43177
B77: Passivo Circulante | D77: 8644 | E77: 16416 | F77: 16425
B78:     Fornecedores | C78: (+/-) WK | D78: 5566 | E78: 8538 | F78: 9759
B79:     Imobilizado a pagar | C79: (+/-) PP&E | D79: 573 | E79: 2039 | F79: 1459
B80:     Aquisição a pagar | C80: (+/-) M&As | D80: 0 | E80: 2422 | F80: 892
B81:     Empréstimos  | C81: (+/-) Emprestimos | D81: 433 | E81: 829 | F81: 36
B82:     Debêntures e notas promissórias | C82: (+/-) Emprestimos | D82: 180 | E82: 431 | F82: 2079
B83:     Salários e Encargos Sociais | C83: (+/-) WK | D83: 425 | E83: 584 | F83: 624
B84:     Passivo de Arrendamento | C84: IFRS Balance | D84: 244 | E84: 435 | F84: 532
B85:     Partes Relacionadas | C85: (+/-) Others | D85: 368 | E85: 201 | F85: 0
B86:     Demais impostos a recolher | C86: (-) Taxes | D86: 158 | E86: 265 | F86: 298
B87:     Imposto de renda e contribuição social a pagar | C87: (-) Taxes | D87: 0 | E87: 0 | F87: 0
B88:     Dividendos e juros sobre capital próprio a pagar | C88: (-) Dividendos | D88: 168 | E88: 111 | F88: 0
B89:     Receitas a aproriar  | C89: (+/-) WK | D89: 356 | E89: 328 | F89: 418
B90:     Outras contas a pagar | C90: (+/-) WK | D90: 173 | E90: 233 | F90: 328
B91: Passivo Não Circulante | D91: 11444 | E91: 20306 | F91: 22122
B92:     Fornecedores | C92: (+/-) Others Operational | D92: 0 | E92: 0 | F92: 38
B93:     Aquisição a pagar | C93: (+/-) M&As | D93: 0 | E93: 780 | F93: 0
B94:     Empréstimos  | C94: (+/-) Emprestimos | D94: 1154 | E94: 737 | F94: 1947
B95:     Debêntures e notas promissórias | C95: (+/-) Emprestimos | D95: 6266 | E95: 10594 | F95: 11122
B96:     Impostos de Renda e Contribuição Social Diferidos | C96: (-) Taxes | D96: 0 | E96: 0 | F96: 0
B97:     Provisão para Demandas Judiciais | C97: (+/-) Others Operational | D97: 205 | E97: 165 | F97: 263
B98:     Partes Relacionadas | C98: (+/-) Others | D98: 0 | E98: 60 | F98: 0
B99:     Passivo de Arrendamento | C99: IFRS Balance | D99: 3807 | E99: 7925 | F99: 8652
B100:     Receitas a apropriar | C100: (+/-) Others Operational | D100: 0 | E100: 31 | F100: 37
B101:     Plano de ações liquidadas em caixa | C101: (-) Dividendos | D101: 0 | E101: 0 | F101: 4
B102:     Outras contas a pagar | C102: (+/-) Others Operational | D102: 12 | E102: 14 | F102: 59
B103: Patrimônio Líquido | D103: 2766 | E103: 3896 | F103: 4630
B104:     Capital social | C104: (+/-) Capital social | D104: 788 | E104: 1263 | F104: 1272
B105:     Reserva de capital | C105: (+/-) Capital social | D105: 18 | E105: 36 | F105: 56
B106:     Reservas de lucros | C106: (-) Dividendos | D106: 1961 | E106: 2599 | F106: 3309
B107:     Ações em tesouraria | C107: (-) Dividendos | D107: 0 | E107: 0 | F107: 0
B108:     Outros resultados Abrangentes  | C108: (+/-) Capital social | D108: -1 | E108: -2 | F108: -7
B109: TOTAL DO PASSIVO E PATRIMÔNIO LÍQUIDO | D109: 22854 | E109: 40618 | F109: 43177
B112: Cash Flow | D112: 2021 | E112: 2022 | F112: 2023
B114: EBITDA IFRS 16 Ajustado [=B49] | E114: 3796 [=E49] | F114: 4710 [=F49]
B115: IFRS Balance | E115: -554.281634 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B115)-SUMIFS(E$55:E$74,$C$55:$C$74,$B115)+SUMIFS(E$78:E$108,$C$78:$C$108,$B115)-SUMIFS(D$78:D$108,$C$78:$C$108,$B115)+E30+E39] | F115: -1183.27544 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B115)-SUMIFS(F$55:F$74,$C$55:$C$74,$B115)+SUMIFS(F$78:F$108,$C$78:$C$108,$B115)-SUMIFS(E$78:E$108,$C$78:$C$108,$B115)+F30+F39]
E116: 0.010167 [=-E115/E4] | F116: 0.017793 [=-F115/F4]
B117: EBITDA excl. IFRS | E117: 3241.718366 [=E114+E115] | F117: 3526.72456 [=F114+F115]
B118: (+/-) WK | E118: 779 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B118)-SUMIFS(E$55:E$74,$C$55:$C$74,$B118)+SUMIFS(E$78:E$108,$C$78:$C$108,$B118)-SUMIFS(D$78:D$108,$C$78:$C$108,$B118)] | F118: 597 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B118)-SUMIFS(F$55:F$74,$C$55:$C$74,$B118)+SUMIFS(F$78:F$108,$C$78:$C$108,$B118)-SUMIFS(E$78:E$108,$C$78:$C$108,$B118)]
B119: (+/-) Others Operational | E119: 57 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B119)-SUMIFS(E$55:E$74,$C$55:$C$74,$B119)+SUMIFS(E$78:E$108,$C$78:$C$108,$B119)-SUMIFS(D$78:D$108,$C$78:$C$108,$B119)] | F119: 90 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B119)-SUMIFS(F$55:F$74,$C$55:$C$74,$B119)+SUMIFS(F$78:F$108,$C$78:$C$108,$B119)-SUMIFS(E$78:E$108,$C$78:$C$108,$B119)]
B120: (-) Taxes | E120: -305 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B120)-SUMIFS(E$55:E$74,$C$55:$C$74,$B120)+SUMIFS(E$78:E$108,$C$78:$C$108,$B120)-SUMIFS(D$78:D$108,$C$78:$C$108,$B120)+E42] | F120: 333 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B120)-SUMIFS(F$55:F$74,$C$55:$C$74,$B120)+SUMIFS(F$78:F$108,$C$78:$C$108,$B120)-SUMIFS(E$78:E$108,$C$78:$C$108,$B120)+F42]
B121: (=) CFO | E121: 3772.718366 [=E117+E118+E119+E120] | F121: 4546.72456 [=F117+F118+F119+F120]
E122: 0.069199 [=E121/E4] | F122: 0.068369 [=F121/F4]
B124: (-) Capex | E124: -7161.01871 [=(D72+D73+E31)-(E72+E73)+E79-D79] | F124: -3287.367383 [=(E72+E73+F31)-(F72+F73)+F79-E79]
B125: (+/-) M&As | E125: 3657 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B125)-SUMIFS(E$55:E$74,$C$55:$C$74,$B125)+SUMIFS(E$78:E$108,$C$78:$C$108,$B125)-SUMIFS(D$78:D$108,$C$78:$C$108,$B125)] | F125: -2215 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B125)-SUMIFS(F$55:F$74,$C$55:$C$74,$B125)+SUMIFS(F$78:F$108,$C$78:$C$108,$B125)-SUMIFS(E$78:E$108,$C$78:$C$108,$B125)]
B126: (=) CFI | E126: -3504.01871 [=E124+E125] | F126: -5502.367383 [=F124+F125]
B128: (+/-) Emprestimos | E128: 4558 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B128)-SUMIFS(E$55:E$74,$C$55:$C$74,$B128)+SUMIFS(E$78:E$108,$C$78:$C$108,$B128)-SUMIFS(D$78:D$108,$C$78:$C$108,$B128)] | F128: 2593 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B128)-SUMIFS(F$55:F$74,$C$55:$C$74,$B128)+SUMIFS(F$78:F$108,$C$78:$C$108,$B128)-SUMIFS(E$78:E$108,$C$78:$C$108,$B128)]
B129: (+/-) Other Financial | E129: -1158.699656 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B129)-SUMIFS(E$55:E$74,$C$55:$C$74,$B129)+SUMIFS(E$78:E$108,$C$78:$C$108,$B129)-SUMIFS(D$78:D$108,$C$78:$C$108,$B129)+E40+E33] | F129: -1905.357177 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B129)-SUMIFS(F$55:F$74,$C$55:$C$74,$B129)+SUMIFS(F$78:F$108,$C$78:$C$108,$B129)-SUMIFS(E$78:E$108,$C$78:$C$108,$B129)+F40+F33]
B130: (+/-) Capital social | E130: 492 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B130)-SUMIFS(E$55:E$74,$C$55:$C$74,$B130)+SUMIFS(E$78:E$108,$C$78:$C$108,$B130)-SUMIFS(D$78:D$108,$C$78:$C$108,$B130)] | F130: 24 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B130)-SUMIFS(F$55:F$74,$C$55:$C$74,$B130)+SUMIFS(F$78:F$108,$C$78:$C$108,$B130)-SUMIFS(E$78:E$108,$C$78:$C$108,$B130)]
B131: (-) Dividendos | E131: -623 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B131)-SUMIFS(E$55:E$74,$C$55:$C$74,$B131)+SUMIFS(E$78:E$108,$C$78:$C$108,$B131)-SUMIFS(D$78:D$108,$C$78:$C$108,$B131)-E44] | F131: -107 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B131)-SUMIFS(F$55:F$74,$C$55:$C$74,$B131)+SUMIFS(F$78:F$108,$C$78:$C$108,$B131)-SUMIFS(E$78:E$108,$C$78:$C$108,$B131)-F44]
B132: (+/-) Others | E132: -245 [=SUMIFS(D$55:D$74,$C$55:$C$74,$B132)-SUMIFS(E$55:E$74,$C$55:$C$74,$B132)+SUMIFS(E$78:E$108,$C$78:$C$108,$B132)-SUMIFS(D$78:D$108,$C$78:$C$108,$B132)] | F132: -32 [=SUMIFS(E$55:E$74,$C$55:$C$74,$B132)-SUMIFS(F$55:F$74,$C$55:$C$74,$B132)+SUMIFS(F$78:F$108,$C$78:$C$108,$B132)-SUMIFS(E$78:E$108,$C$78:$C$108,$B132)]
B133: (=) CFF | E133: 3023.300344 [=E128+E129+E130+E131+E132] | F133: 572.642823 [=F128+F129+F130+F131+F132]
B135: Delta Cash | E135: 3292.0 [=E121+E126+E133] | F135: -383.0 [=F121+F126+F133]
B137: Cash | D137: 2550 [=D54] | E137: 5842 [=E54] | F137: 5459 [=F54]
B138: Delta Cash | E138: 3292 [=E137-D137] | F138: -383 [=F137-E137]
B139: Error | E139: 0 [=E135-E138] | F139: 0.0 [=F135-F138]
B141: Capital de Giro | D141: 2023 | E141: 2024 | F141: 2025
B143: Contas a Receber | D143: 324 [=D55+D62] | E143: 622 [=E55+E62] | F143: 1272 [=F55+F62]
B144: Dias de WK | D144: 2.822569 [=D143/D4*365] | E144: 4.16416 [=E143/E4*365] | F144: 6.981339 [=F143/F4*365]
B146: Estoque | D146: 4380 [=D56] | E146: 6467 [=E56] | F146: 6664 [=F56]
B147: Dias de WK | D147: 46.06624 [=-D146/D10*365] | E147: 51.894099 [=-E146/E10*365] | F147: 43.747482 [=-F146/F10*365]
B149: Fornecedores | D149: 5739 [=D78+D90] | E149: 8771 [=E78+E90] | F149: 10087 [=F78+F90]
B150: Dias de WK | D150: 49.996062 [=D149/D4*365] | E150: 58.720011 [=E149/E4*365] | F150: 55.362239 [=F149/F4*365]
B154: ROIC | D154: 2023 | E154: 2024 | F154: 2025
B156: ROIC
B158: NOPAT
B159: EBIT
B160: Taxes
B162: Capital Investido
B163: WK
B164: Imobilizado
B165: Intangível
B167: NOPAT Margin
B168: Sales/Capital Investido
B169: Check

## Page 3

Sheet: **Gab**

B3: DRE - Pós-IFRS 16 | D3: 2023 | E3: 2024 | F3: 2025
B4: Receita Líquida de Vendas | D4: 41898 | E4: 54520 | F4: 66503
B5: % Var. YoY | E5: 0.301255 [=E4/D4-1] | F5: 0.219791 [=F4/E4-1]
B7: COGS | D7: -34753 [=D10+D12] | E7: -45557 [=E10+E12] | F7: -55682 [=F10+F12]
B8: % RL | D8: -0.829467 [=D7/D4] | E8: -0.835602 [=E7/E4] | F8: -0.837286 [=F7/F4]
B10: Custo das Mercadorias Vendidas | D10: -34704.373212 | E10: -45486 | F10: -55600
B12: Depreciação (Logística) | D12: -48.626788 | E12: -71 | F12: -82
B14: Lucro Bruto | D14: 7145.0 | E14: 8963 | F14: 10821
B15: % RL | D15: 0.170533 [=D14/D$4] | E15: 0.164398 [=E14/E$4] | F15: 0.162714 [=F14/F$4]
B17: Despesas Operacionais | D17: -4613 [=D20+D22+D24+D26+D29] | E17: -6157 [=E20+E22+E24+E26+E29] | F17: -7587 [=F20+F22+F24+F26+F29]
B18: % RL | D18: -0.110101 [=D17/D4] | E18: -0.112931 [=E17/E4] | F18: -0.114085 [=F17/F4]
B20: Despesas com Vendas | D20: -3334 | E20: -4379 | F20: -5411
B21: % RL | D21: -0.079574 [=D20/D$4] | E21: -0.080319 [=E20/E$4] | F21: -0.081365 [=F20/F$4]
B22: Despesas Gerais e Administrativas | D22: -588 | E22: -787 | F22: -831
B23: % RL | D23: -0.014034 [=D22/D$4] | E23: -0.014435 [=E22/E$4] | F23: -0.012496 [=F22/F$4]
B24: Outras Despesas Operacionais, Líquidas | D24: -53 | E24: -72 | F24: 49
B25: % RL | D25: -0.001265 [=D24/D$4] | E25: -0.001321 [=E24/E$4] | F25: 0.000737 [=F24/F$4]
B26: Reversão da Depreciação Logística | D26: 48.626788 [=-D12] | E26: 71 [=-E12] | F26: 82 [=-F12]
B27: % RL | D27: 0.001161 [=D26/D$4] | E27: 0.001302 [=E26/E$4] | F27: 0.001233 [=F26/F$4]
B29: Depreciação e Amortização - Total | D29: -686.626788 [=-638+D12] | E29: -990 [=-919+E12] | F29: -1476 [=-1394+F12]
B30: IFRS-16 (Direito de Uso) | D30: -248.455362 [=D29-D31] | E30: -357.98129 [=E29-E31] | F30: -506.632617 [=F29-F31]
B31: Imobilizado/Intangível | D31: -438.171426 | E31: -632.01871 | F31: -969.367383
B33: Resultado da Equivalência Patrimonial | D33: 47 | E33: 44 | F33: 51
B35: EBIT | D35: 2579.0 | E35: 2850 | F35: 3285
B36: % RL | D36: 0.061554 [=D35/D$4] | E36: 0.052274 [=E35/E$4] | F36: 0.049396 [=F35/F$4]
B38: Resultado Financeiro Líquido | D38: -730 | E38: -1515 | F38: -2731
B39: IFRS-16 (Juros de Arrendamento) | D39: -291.001113 | E39: -506.300344 | F39: -897.642823
B40: Resultado Financeiro "Puro" | D40: -438.998887 | E40: -1008.699656 | F40: -1833.357177
B42: Impostos | D42: -239.0 [=D44-D38-D35] | E42: -115 [=E44-E38-E35] | F42: 156 [=F44-F38-F35]
B44: Lucro Líquido | D44: 1610.0 | E44: 1220 | F44: 710
B46: EBITDA IFRS 16 | D46: 3218.626788 [=D35-D29-D33] | E46: 3796 [=E35-E29-E33] | F46: 4710 [=F35-F29-F33]
B49: Balanço Patrimonial - Pós-IFRS 16 | C49: Alocação | D49: 2023 | E49: 2024 | F49: 2025
B50: Ativo Circulante | D50: 8772 | E50: 14179 | F50: 14616
B51: Caixa e equivalentes de caixa | D51: 2550 | E51: 5842 | F51: 5459
B52: Contas a receber | C52: (+/-) WK | D52: 265 | E52: 570 | F52: 1199
B53: Estoques | C53: (+/-) WK | D53: 4380 | E53: 6467 | F53: 6664
B54: Tributos a recuperar | C54: (+/-) WK | D54: 876 | E54: 1055 | F54: 1100
B55: Instrumentos financeiros derivativos | C55: (+/-) Other Financial | D55: 4 | E55: 27 | F55: 48
B56: Dividendos a receber | C56: (+/-) Other Financial | D56: 16 | E56: 0 | F56: 0
B57: Ativos mantidos para Venda | C57: (+/-) Others | D57: 550 | E57: 95 | F57: 0
B58: Despesas antecipadas | C58: (+/-) WK | D58: 72 | E58: 71 | F58: 73
B59: Outras contas a receber | C59: (+/-) WK | D59: 59 | E59: 52 | F59: 73
B60: Ativo Não Circulante | D60: 14082 | E60: 26439 | F60: 28561
B61: Imposto de renda e contribuição social diferidos | C61: (-) Taxes | D61: 45 | E61: 6 | F61: 171
B62: Tributos a recuperar | C62: (+/-) Other Financial | D62: 770 | E62: 927 | F62: 573
B63: Instrumentos financeiros derivativos | C63: (+/-) Other Financial | D63: 28 | E63: 155 | F63: 226
B64: Partes relacionadas | C64: (+/-) Others | D64: 114 | E64: 252 | F64: 23
B65: Depósitos judiciais | C65: (+/-) Others Operational | D65: 119 | E65: 56 | F65: 44
B66: Despesas antecipadas | C66: (+/-) Others Operational | D66: 10 | E66: 9 | F66: 9
B67: Outras contas a receber | C67: (+/-) Others Operational | D67: 0 | E67: 0 | F67: 109
B68: Investimentos | C68: (+/-) Others | D68: 789 | E68: 833 | F68: 864
B69: Imobilizado | C69: (+/-) PP&E | D69: 6700 | E69: 11582 | F69: 13148
B70: Intangível | C70: (+/-) Intangible | D70: 1887 | E70: 5000 | F70: 5172
B71: Direito de Uso | C71: IFRS Balance | D71: 3620 | E71: 7619 | F71: 8222
B72: TOTAL DO ATIVO | D72: 22854 | E72: 40618 | F72: 43177
B74: Passivo Circulante | D74: 8644 | E74: 16416 | F74: 16425
B75:     Fornecedores | C75: (+/-) WK | D75: 5566 | E75: 8538 | F75: 9759
B76:     Imobilizado a pagar | C76: (+/-) PP&E | D76: 573 | E76: 2039 | F76: 1459
B77:     Aquisição a pagar | C77: (+/-) M&As | D77: 0 | E77: 2422 | F77: 892
B78:     Empréstimos  | C78: (+/-) Emprestimos | D78: 433 | E78: 829 | F78: 36
B79:     Debêntures e notas promissórias | C79: (+/-) Emprestimos | D79: 180 | E79: 431 | F79: 2079
B80:     Salários e Encargos Sociais | C80: (+/-) WK | D80: 425 | E80: 584 | F80: 624
B81:     Passivo de Arrendamento | C81: IFRS Balance | D81: 244 | E81: 435 | F81: 532
B82:     Partes Relacionadas | C82: (+/-) Others | D82: 368 | E82: 201 | F82: 0
B83:     Demais impostos a recolher | C83: (+/-) WK | D83: 158 | E83: 265 | F83: 298
B84:     Imposto de renda e contribuição social a pagar | C84: (-) Taxes | D84: 0 | E84: 0 | F84: 0
B85:     Dividendos e juros sobre capital próprio a pagar | C85: (-) Dividendos | D85: 168 | E85: 111 | F85: 0
B86:     Receitas a aproriar  | C86: (+/-) WK | D86: 356 | E86: 328 | F86: 418
B87:     Outras contas a pagar | C87: (+/-) WK | D87: 173 | E87: 233 | F87: 328
B88: Passivo Não Circulante | D88: 11444 | E88: 20306 | F88: 22122
B89:     Fornecedores | C89: (+/-) WK | D89: 0 | E89: 0 | F89: 38
B90:     Aquisição a pagar | C90: (+/-) M&As | D90: 0 | E90: 780 | F90: 0
B91:     Empréstimos  | C91: (+/-) Emprestimos | D91: 1154 | E91: 737 | F91: 1947
B92:     Debêntures e notas promissórias | C92: (+/-) Emprestimos | D92: 6266 | E92: 10594 | F92: 11122
B93:     Impostos de Renda e Contribuição Social Diferidos | C93: (-) Taxes | D93: 0 | E93: 0 | F93: 0
B94:     Provisão para Demandas Judiciais | C94: (+/-) Other Financial | D94: 205 | E94: 165 | F94: 263
B95:     Partes Relacionadas | C95: (+/-) Others | D95: 0 | E95: 60 | F95: 0
B96:     Passivo de Arrendamento | C96: IFRS Balance | D96: 3807 | E96: 7925 | F96: 8652
B97:     Receitas a apropriar | C97: (+/-) Others Operational | D97: 0 | E97: 31 | F97: 37
B98:     Plano de ações liquidadas em caixa | C98: (+/-) Other Financial | D98: 0 | E98: 0 | F98: 4
B99:     Outras contas a pagar | C99: (+/-) Others Operational | D99: 12 | E99: 14 | F99: 59
B100: Patrimônio Líquido | D100: 2766 | E100: 3896 | F100: 4630
B101:     Capital social | C101: (+/-) capital social | D101: 788 | E101: 1263 | F101: 1272
B102:     Reserva de capital | C102: (+/-) capital social | D102: 18 | E102: 36 | F102: 56
B103:     Reservas de lucros | C103: (-) Dividendos | D103: 1961 | E103: 2599 | F103: 3309
B104:     Ações em tesouraria | C104: (-) Dividendos | D104: 0 | E104: 0 | F104: 0
B105:     Outros resultados Abrangentes  | C105: (+/-) capital social | D105: -1 | E105: -2 | F105: -7
B106: TOTAL DO PASSIVO E PATRIMÔNIO LÍQUIDO | D106: 22854 | E106: 40618 | F106: 43177
B109: Cash Flow | D109: 2023 | E109: 2024 | F109: 2025
B110: EBITDA IFRS 16 [=B46] | E110: 3796 [=E46] | F110: 4710 [=F46]
B111: IFRS Balance | E111: -554.281634 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B111)-SUMIFS(E$52:E$71,$C$52:$C$71,$B111)+SUMIFS(E$75:E$105,$C$75:$C$105,$B111)-SUMIFS(D$75:D$105,$C$75:$C$105,$B111)+E39+E30] | F111: -1183.27544 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B111)-SUMIFS(F$52:F$71,$C$52:$C$71,$B111)+SUMIFS(F$75:F$105,$C$75:$C$105,$B111)-SUMIFS(E$75:E$105,$C$75:$C$105,$B111)+F39+F30]
B112: (=) EBITDA pre IFRS 16 | E112: 3241.718366 [=E110+E111] | F112: 3526.72456 [=F110+F111]
B113: (-) Taxes | E113: -76 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B113)-SUMIFS(E$52:E$71,$C$52:$C$71,$B113)+SUMIFS(E$75:E$105,$C$75:$C$105,$B113)-SUMIFS(D$75:D$105,$C$75:$C$105,$B113)+E42] | F113: -9 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B113)-SUMIFS(F$52:F$71,$C$52:$C$71,$B113)+SUMIFS(F$75:F$105,$C$75:$C$105,$B113)-SUMIFS(E$75:E$105,$C$75:$C$105,$B113)+F42]
B114: (+/-) WK | E114: 707 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B114)-SUMIFS(E$52:E$71,$C$52:$C$71,$B114)+SUMIFS(E$75:E$105,$C$75:$C$105,$B114)-SUMIFS(D$75:D$105,$C$75:$C$105,$B114)] | F114: 623 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B114)-SUMIFS(F$52:F$71,$C$52:$C$71,$B114)+SUMIFS(F$75:F$105,$C$75:$C$105,$B114)-SUMIFS(E$75:E$105,$C$75:$C$105,$B114)]
B115: (+/-) Others Operational | E115: 97 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B115)-SUMIFS(E$52:E$71,$C$52:$C$71,$B115)+SUMIFS(E$75:E$105,$C$75:$C$105,$B115)-SUMIFS(D$75:D$105,$C$75:$C$105,$B115)] | F115: -46 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B115)-SUMIFS(F$52:F$71,$C$52:$C$71,$B115)+SUMIFS(F$75:F$105,$C$75:$C$105,$B115)-SUMIFS(E$75:E$105,$C$75:$C$105,$B115)]
B116: (=) OCF | E116: 3969.718366 [=E112+E113+E114+E115] | F116: 4094.72456 [=F112+F113+F114+F115]
B118: Capex | E118: -7161.01871 [=D69+E31-E69+D70-E70+E76-D76] | F118: -3287.367383 [=E69+F31-F69+E70-F70+F76-E76]
B119: (+/-) M&As | E119: 3202 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B119)-SUMIFS(E$52:E$71,$C$52:$C$71,$B119)+SUMIFS(E$75:E$105,$C$75:$C$105,$B119)-SUMIFS(D$75:D$105,$C$75:$C$105,$B119)] | F119: -2310 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B119)-SUMIFS(F$52:F$71,$C$52:$C$71,$B119)+SUMIFS(F$75:F$105,$C$75:$C$105,$B119)-SUMIFS(E$75:E$105,$C$75:$C$105,$B119)]
B120: (=) ICF | E120: -3959.01871 [=E118+E119] | F120: -5597.367383 [=F118+F119]
B122: (+/-) Others | E122: 166 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B122)-SUMIFS(E$52:E$71,$C$52:$C$71,$B122)+SUMIFS(E$75:E$105,$C$75:$C$105,$B122)-SUMIFS(D$75:D$105,$C$75:$C$105,$B122)] | F122: 32 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B122)-SUMIFS(F$52:F$71,$C$52:$C$71,$B122)+SUMIFS(F$75:F$105,$C$75:$C$105,$B122)-SUMIFS(E$75:E$105,$C$75:$C$105,$B122)]
B123: (+/-) capital social | E123: 492 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B123)-SUMIFS(E$52:E$71,$C$52:$C$71,$B123)+SUMIFS(E$75:E$105,$C$75:$C$105,$B123)-SUMIFS(D$75:D$105,$C$75:$C$105,$B123)] | F123: 24 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B123)-SUMIFS(F$52:F$71,$C$52:$C$71,$B123)+SUMIFS(F$75:F$105,$C$75:$C$105,$B123)-SUMIFS(E$75:E$105,$C$75:$C$105,$B123)]
B124: (+/-) Other Financial | E124: -287 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B124)-SUMIFS(E$52:E$71,$C$52:$C$71,$B124)+SUMIFS(E$75:E$105,$C$75:$C$105,$B124)-SUMIFS(D$75:D$105,$C$75:$C$105,$B124)+E33] | F124: 415 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B124)-SUMIFS(F$52:F$71,$C$52:$C$71,$B124)+SUMIFS(F$75:F$105,$C$75:$C$105,$B124)-SUMIFS(E$75:E$105,$C$75:$C$105,$B124)+F33]
B125: Resultado financeiro | E125: -1008.699656 [=E40] | F125: -1833.357177 [=F40]
B126: (+/-) Emprestimos | E126: 4558 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B126)-SUMIFS(E$52:E$71,$C$52:$C$71,$B126)+SUMIFS(E$75:E$105,$C$75:$C$105,$B126)-SUMIFS(D$75:D$105,$C$75:$C$105,$B126)] | F126: 2593 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B126)-SUMIFS(F$52:F$71,$C$52:$C$71,$B126)+SUMIFS(F$75:F$105,$C$75:$C$105,$B126)-SUMIFS(E$75:E$105,$C$75:$C$105,$B126)]
B127: (-) Dividendos | E127: -639 [=SUMIFS(D$52:D$71,$C$52:$C$71,$B127)-SUMIFS(E$52:E$71,$C$52:$C$71,$B127)+SUMIFS(E$75:E$105,$C$75:$C$105,$B127)-SUMIFS(D$75:D$105,$C$75:$C$105,$B127)-E44] | F127: -111 [=SUMIFS(E$52:E$71,$C$52:$C$71,$B127)-SUMIFS(F$52:F$71,$C$52:$C$71,$B127)+SUMIFS(F$75:F$105,$C$75:$C$105,$B127)-SUMIFS(E$75:E$105,$C$75:$C$105,$B127)-F44]
B128: (=) FCF | E128: 3281.300344 [=E123+E124+E126+E127+E122+E125] | F128: 1119.642823 [=F123+F124+F126+F127+F122+F125]
B130: delta cash | E130: 3292.0 [=E116+E120+E128] | F130: -383.0 [=F116+F120+F128]
E131: 0 [=E51-D51-E130] | F131: -0.0 [=F51-E51-F130]
B133: Capital de Giro | D133: 2023 | E133: 2024 | F133: 2025
B135: Contas a Receber | D135: 265 [=D52] | E135: 570 [=E52] | F135: 1199 [=F52]
B136: Dias de WK | D136: 2.308583 [=D135*365/D4] | E136: 3.816031 [=E135*365/E4] | F136: 6.580681 [=F135*365/F4]
B138: Estoque | D138: 4380 [=D53] | E138: 6467 [=E53] | F138: 6664 [=F53]
B139: Dias de WK | D139: 38.156953 [=D138*365/D4] | E139: 43.295213 [=E138*365/E4] | F139: 36.575192 [=F138*365/F4]
B141: Fornecedores | D141: 5566 [=D75] | E141: 8538 [=E75] | F141: 9759 [=F75]
B142: Dias de WK | D142: 58.539885 [=-D141*365/D10] | E142: 68.512729 [=-E141*365/E10] | F142: 64.065378 [=-F141*365/F10]
B144: ROIC | D144: 2023 | E144: 2024 | F144: 2025
B146: ROIC | D146: 0.19972 [=D148/D152] | E146: 0.104171 [=E148/E152] | F146: 0.098701 [=F148/F152]
B148: NOPAT | D148: 1510.079266 [=D149*(1+D150)] | E148: 1546.841773 [=E149*(1+E150)] | F148: 1575.655737 [=F149*(1+F150)]
B149: EBIT | D149: 2287.998887 [=D35+D39] | E149: 2343.699656 [=E35+E39] | F149: 2387.357177 [=F35+F39]
B150: Taxes | D150: -0.34 | E150: -0.34 | F150: -0.34
B152: Capital Investido | D152: 7561 [=SUM(D153:D155)] | E152: 14849 [=SUM(E153:E155)] | F152: 15964 [=SUM(F153:F155)]
B153: WK | D153: -1026 [=D52+D53+D54+D58+D59-D75-D80-D83-D86-D87-D89] | E153: -1733 [=E52+E53+E54+E58+E59-E75-E80-E83-E86-E87-E89] | F153: -2356 [=F52+F53+F54+F58+F59-F75-F80-F83-F86-F87-F89]
B154: Imobilizado | D154: 6700 [=D69] | E154: 11582 [=E69] | F154: 13148 [=F69]
B155: Intangível | D155: 1887 [=D70] | E155: 5000 [=E70] | F155: 5172 [=F70]
B157: NOPAT Margin | D157: 0.036042 [=D148/D$4] | E157: 0.028372 [=E148/E$4] | F157: 0.023693 [=F148/F$4]
B158: Sales/Capital Investido | D158: 5.541331 [=D4/D152] | E158: 3.671628 [=E4/E152] | F158: 4.165811 [=F4/F152]
B159: Check | D159: 0 [=D146-D157*D158] | E159: 0 [=E146-E157*E158] | F159: 0 [=F146-F157*F158]
