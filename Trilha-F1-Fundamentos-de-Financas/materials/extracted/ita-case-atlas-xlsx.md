---
slug: ita-case-atlas-xlsx
source: materials/raw/20_TREINAMENTO_ITA-Finance-2026_Case-Atlas-Exercicios.xlsx
pages: 4
extracted_pages: all
extracted_with: openpyxl (one '## Page N' per sheet; cell = value, [= formula] when it is a formula)
quality: good
---

## Page 1

Sheet: **Tech & Co**

B2: Tech & Co S.A.
B3: Setor de Tecnologia
B4: (Todos os valores em R$ milhões, exceto porcentagens)
B6: Income Statement | E6: 2024 | F6: 2025 | H6: Balance Sheet | K6: 2024 | L6: 2025 | N6: Cash Flow | Q6: 2025
B7: Net Revenue | E7: 2600 | F7: 3000 | H7: Assets | K7: 2350 [=K11+K15] | L7: 3000 [=L11+L15] | N7: Net Income [=B22] | Q7: 735 [=F22]
B8: COGS | E8: -390 | F8: -450 | H8: Cash | K8: 1050 | L8: 1500 | N8: D&A [=B15] | Q8: 150 [=-F15]
B9: Gross Profit | E9: 2210 [=E7+E8] | F9: 2550 [=F7+F8] | H9: Accounts Receivable | K9: 280 | L9: 350 | N9: Mudanças no WK | Q9: 20 [=SUM(Q10:Q13)]
B10: Gross Margin | E10: 0.85 [=E9/E7] | F10: 0.85 [=F9/F7] | H10: Other Current Assets | K10: 120 | L10: 150 | N10: Accounts Receivable [=H9] | Q10: -70 [=K9-L9]
H11: Total Current Assets | K11: 1450 [=K8+K9+K10] | L11: 2000 [=L8+L9+L10] | N11: Other Current Assets [=H10] | Q11: -30 [=K10-L10]
B12: SG&A | E12: -1200 | F12: -1300 | N12: Deferred Revenue [=H18] | Q12: 80 [=L18-K18]
B13: EBITDA | E13: 1010 [=E9+E12] | F13: 1250 [=F9+F12] | H13: PP&E | K13: 220 | L13: 300 | N13: Other Current Liabilities [=H19] | Q13: 40 [=L19-K19]
B14: Margin EBITDA | E14: 0.388462 [=E13/E7] | F14: 0.416667 [=F13/F7] | H14: Intangibles | K14: 680 | L14: 700 | N14: CFO | Q14: 905 [=Q7+Q8+Q9]
B15: D&A | E15: -130 | F15: -150 | H15: Total Non-Current Assets | K15: 900 [=K13+K14] | L15: 1000 [=L13+L14]
B16: EBIT | E16: 880 [=E13+E15] | F16: 1100 [=F13+F15] | N16: CAPEX | Q16: -250 [=(K13+K14+F15)-(L13+L14)]
B17: Margin EBIT | E17: 0.338462 [=E16/E7] | F17: 0.366667 [=F16/F7] | H17: Liabilities & Equity | K17: 2350 [=K21+K25] | L17: 3000 [=L21+L25] | N17: CFI | Q17: -250 [=Q16]
H18: Deferred Revenue | K18: 620 | L18: 700
B19: Net Financial Results | E19: -40 | F19: -50 | H19: Other Current Liabilities | K19: 160 | L19: 200 | N19: Debt [=H20] | Q19: 30 [=L20-K20]
B20: EBT | E20: 840 [=E16+E19] | F20: 1050 [=F16+F19] | H20: Debt | K20: 470 | L20: 500 | N20: Share Capital [=H23] | Q20: 0 [=L23-K23]
B21: Taxes | E21: -252 | F21: -315 | H21: Total Liabilities | K21: 1250 [=K18+K19+K20] | L21: 1400 [=L18+L19+L20] | N21: Dividendos | Q21: -235 [=L24-K24-F22]
B22: Net Income | E22: 588 [=E20+E21] | F22: 735 [=F20+F21] | N22: CFF | Q22: -205 [=Q19+Q20+Q21]
B23: Net Income Margin | E23: 0.226154 [=E22/E7] | F23: 0.245 [=F22/F7] | H23: Share Capital | K23: 400 | L23: 400
H24: Retained Earnings | K24: 700 | L24: 1200 | N24: Delta Cash | Q24: 450 [=Q14+Q17+Q22]
H25: Total Equity | K25: 1100 [=K23+K24] | L25: 1600 [=L23+L24]
N26: Error | Q26: - [=IF(Q24<>L8-K8,"Se lacou","-")]
H27: Error | K27: - [=IF(K7-K17<>0,"ERROR","-")] | L27: - [=IF(L7-L17<>0,"ERROR","-")]

## Page 2

Sheet: **Retail & Co**

B2: Retail & Co S.A.
B3: Setor de varejo
B4: (Todos os valores em R$ milhões, exceto porcentagens)
B6: Income Statement | E6: 2024 | F6: 2025 | H6: Balance Sheet | K6: 2024 | L6: 2025 | O6: Cash Flow | R6: 2025
B7: Net Revenue | E7: 9200 | F7: 10000 | H7: Assets | K7: 4620 [=K12+K16] | L7: 5000 [=L12+L16] | O7: Net Income [=B22] | R7: 224 [=F22]
B8: COGS | E8: -6900 | F8: -7500 | H8: Cash | K8: 350 | L8: 400 | O8: D&A [=B15] | R8: 200 [=-F15]
B9: Gross Profit | E9: 2300 [=E7+E8] | F9: 2500 [=F7+F8] | H9: Accounts Receivable | K9: 550 | L9: 600 | O9: Mudanças no WK | R9: -40 [=SUM(R10:R15)]
B10: Gross Margin | E10: 0.25 [=E9/E7] | F10: 0.25 [=F9/F7] | H10: Inventories | K10: 1650 | L10: 1800 | O10: Accounts Receivable [=H9] | R10: -50 [=K9-L9]
H11: Other Current Assets | K11: 280 | L11: 300 | O11: Inventories [=H10] | R11: -150 [=K10-L10]
B12: SG&A | E12: -1680 | F12: -1800 | H12: Total Current Assets | K12: 2830 [=K8+K9+K11+K10] | L12: 3100 [=L8+L9+L11+L10] | O12: Other Current Assets [=H11] | R12: -20 [=K11-L11]
B13: EBITDA | E13: 620 [=E9+E12] | F13: 700 [=F9+F12] | O13: Suppliers [=H19] | R13: 150 [=L19-K19]
B14: EBITDA Margin | E14: 0.067391 [=E13/E7] | F14: 0.07 [=F13/F7] | H14: PP&E | K14: 1420 | L14: 1500 | O14: Short-term Debt [=H20] | R14: 20 [=L20-K20]
B15: D&A | E15: -180 | F15: -200 | H15: Intangibles | K15: 370 | L15: 400 | O15: Other Current Liabilities [=H21] | R15: 10 [=L21-K21]
B16: EBIT | E16: 440 [=E13+E15] | F16: 500 [=F13+F15] | H16: Total Non-Current Assets | K16: 1790 [=K14+K15] | L16: 1900 [=L14+L15] | O16: CFO | R16: 384 [=R7+R8+R9]
B17: Margin EBIT | E17: 0.047826 [=E16/E7] | F17: 0.05 [=F16/F7]
H18: Liabilities & Equity | K18: 4620 [=K24+K28] | L18: 5000 [=L24+L28] | O18: CAPEX | R18: -310 [=(K14+K15+F15)-(L14+L15)]
B19: Net Financial Results | E19: -160 | F19: -180 | H19: Suppliers | K19: 2050 | L19: 2200 | O19: CFI | R19: -310 [=R18]
B20: EBT | E20: 280 [=E16+E19] | F20: 320 [=F16+F19] | H20: Short-term Debt | K20: 280 | L20: 300
B21: Taxes | E21: -84 | F21: -96 | H21: Other Current Liabilities | K21: 280 | L21: 290 | O21: Long-term Debt [=H22] | R21: 60 [=L22-K22]
B22: Net Income | E22: 196 [=E20+E21] | F22: 224 [=F20+F21] | H22: Long-term Debt | K22: 1050 | L22: 1110 | O22: Other Non-Current Liabilities [=H23] | R22: 0 [=L23-K23]
B23: Net Income Margin | E23: 0.021304 [=E22/E7] | F23: 0.0224 [=F22/F7] | H23: Other Non-Current Liabilities | K23: 90 | L23: 90 | O23: Share Capital [=H26] | R23: 0 [=L26-K26]
H24: Total Liabilities | K24: 3750 [=K19+K20+K21+K22+K23] | L24: 3990 [=L19+L20+L21+L22+L23] | O24: Dividendos | R24: -84 [=L27-(K27+F22)]
O25: CFF | R25: -24 [=SUM(R21:R24)]
H26: Share Capital | K26: 500 | L26: 500
H27: Retained Earnings | K27: 370 | L27: 510 | O27: Delta Cash | R27: 50 [=R25+R19+R16]
H28: Total Equity | K28: 870 [=K26+K27] | L28: 1010 [=L26+L27]
H30: Error | K30: - [=IF(K7-K18<>0,"ERROR","-")] | L30: - [=IF(L7-L18<>0,"ERROR","-")]

## Page 3

Sheet: **Energy & Co**

B2: Energy & Co S.A.
B3: Setor de distribuição de energia
B4: (Todos os valores em R$ milhões, exceto porcentagens)
B6: Income Statement | E6: 2024 | F6: 2025 | H6: Balance Sheet | K6: 2024 | L6: 2025 | O6: Cash Flow | R6: 2025
B7: Net Revenue | E7: 4700 | F7: 5000 | H7: Assets | K7: 10400 [=K11+K15] | L7: 11000 [=L11+L15] | O7: Net Income [=B21] | R7: 980 [=F21]
B8: COGS | E8: -1930 | F8: -2000 | H8: Cash | K8: 700 | L8: 800 | O8: (+) D&A | R8: 700 [=-F14]
B9: Gross Profit | E9: 2770 [=E7+E8] | F9: 3000 [=F7+F8] | H9: Accounts Receivable | K9: 550 | L9: 600 | O9: Changes in Working Capital | R9: 0 [=R10+R11+R12]
B10: Gross Margin | E10: 0.589362 [=E9/E7] | F10: 0.6 [=F9/F7] | H10: Other Current Assets | K10: 150 | L10: 200 | O10: (-) Increase in Accounts Receivable | R10: -50 [=K9-L9]
H11: Total Current Assets | K11: 1400 [=K8+K9+K10] | L11: 1600 [=L8+L9+L10] | O11: (-) Increase in Other Current Assets | R11: -50 [=K10-L10]
B12: SG&A | E12: -470 | F12: -500 | O12: (+) Increase in Current Liabilities | R12: 100 [=L18-K18]
B13: EBITDA | E13: 2300 [=E9+E12] | F13: 2500 [=F9+F12] | H13: PP&E | K13: 8700 | L13: 9100 | O13: (-) Other Non-Current Assets | R13: 0 [=K14-L14]
B14: D&A | E14: -650 | F14: -700 | H14: Other Non-Current Assets | K14: 300 | L14: 300 | O14: (+) Other Non-Current Liabilities | R14: 0 [=L20-K20]
B15: EBIT | E15: 1650 [=E13+E14] | F15: 1800 [=F13+F14] | H15: Total Non-Current Assets | K15: 9000 [=K13+K14] | L15: 9400 [=L13+L14] | O15: CFO | R15: 1680 [=R7+R8+R9]
B16: Margin EBIT | E16: 0.351064 [=E15/E7] | F16: 0.36 [=F15/F7]
H17: Liabilities & Equity | K17: 10400 [=K21+K25] | L17: 11000 [=L21+L25] | O17: (-) Capex | R17: -1100 [=K13-(L13-F14)]
B18: Net Financial Results | E18: -390 | F18: -400 | H18: Current Liabilities | K18: 1100 | L18: 1200 | O18: CFI | R18: -1100 [=R17]
B19: EBT | E19: 1260 [=E15+E18] | F19: 1400 [=F15+F18] | H19: Long-term Debt | K19: 6000 | L19: 6000
B20: Taxes | E20: -378 | F20: -420 | H20: Other Non-Current Liabilities | K20: 800 | L20: 800 | O20: (+) Debt | R20: 0 [=L19-K19]
B21: Net Income | E21: 882 [=E19+E20] | F21: 980 [=F19+F20] | H21: Total Liabilities | K21: 7900 [=K18+K19+K20] | L21: 8000 [=L18+L19+L20] | O21: (+) Share Capital | R21: 0 [=L23-K23]
B22: Net Income Margin | E22: 0.18766 [=E21/E7] | F22: 0.196 [=F21/F7] | O22: (-) Dividends | R22: -480 [=L24-(K24+F21)]
H23: Share Capital | K23: 1500 | L23: 1500 | O23: CFF | R23: -480 [=R20+R21+R22]
H24: Retained Earnings | K24: 1000 | L24: 1500
H25: Total Equity | K25: 2500 [=K23+K24] | L25: 3000 [=L23+L24] | O25: Δ Cash | R25: 100 [=R15+R18+R23]
H27: Error | K27: - [=IF(K7-K17<>0,"ERROR","-")] | L27: - [=IF(L7-L17<>0,"ERROR","-")]

## Page 4

Sheet: **Case Atlas**

B2: Atlas Equipamentos Industriais S.A.
D4: 2025 | E4: 2026 | N4: 2024 | O4: 2025 | P4: 2026
C5: DRE | L5: Balanço Patrimonial
C6: Revenue | D6: 3240 [=D7+D8] | L6: Assets | N6: 3890 [=N7+N9+N10+N8+N11+N12] | O6: 3923.25 [=O7+O9+O10+O8+O11+O12]
C7: Goods | D7: 3000 | L7: Cash | N7: 1090 [=2400+1000-1800-180-450-120+240] | O7: 648.25 [=2400+1000-1800-180-450-120+240-1600*0.3+3000*0.4+0.7*0.6*3000-0.65*0.7*1600-250-430-40-100-150-600+0.6*D19-90]
C8: Services | D8: 240 | L8: Inventory | N8: 700 [=700] | O8: 575 [=700+1600-2300*0.75]
C9: COGS | D9: -1725 [=-0.75*2300] | L9: PP&E | N9: 1800 [=1800] | O9: 2040 [=1800+600-D31-D34/2]
C10: SG&A | D10: -770 [=SUM(D11:D13)] | L10: Intangibles | N10: 180 [=180] | O10: 120 [=180-D38]
C11: Marketing | D11: -70 [=-70] | L11: Preapaid Expenses | N11: 120 [=120] | O11: 0 [=120-120]
C12: General | D12: -160 [=-40-120] | L12: Accounts Receivable | N12: 0 | O12: 540 [=0.6*3000-0.7*0.6*3000]
C13: Adm | D13: -540 [=-430-110]
C14: EBITDA | D14: 745 [=D6+D9+D10] | L14: Liabilities & Equity | N14: 3890 [=N20+N19+N15+N17+N16+N18+N21] | O14: 3923.25 [=O20+O19+O15+O17+O16+O18+O21]
C15: D&A | D15: -420 [=-D31-D34/2-D38] | L15: Accounts payable | N15: 250 [=250] | O15: 392.0 [=250+0.7*1600-0.65*0.7*1600-250]
C16: EBIT | D16: 325 [=D14+D15] | L16: Income Taxes Payable | N16: 0 | O16: 22.5 [=-D19*0.4]
C17: Financial Results | D17: -100 [=-0.1*1000] | L17: Deferred Revenue | N17: 240 [=240] | O17: 0 [=240-240]
C18: EBT | D18: 225 [=D16+D17] | L18: Accrued Expenses | N18: 0 | O18: 180 [=110+70]
C19: Tax | D19: -56.25 [=-0.25*D18] | L19: Long-term Debt | N19: 1000 [=1000] | O19: 850 [=1000-150]
C20: Net Income | D20: 168.75 [=D18+D19] | L20: Capital Integralizado | N20: 2400 [=2400] | O20: 2400 [=2400]
L21: Retained Earnings | N21: 0 | O21: 78.75 [=D20-90]
L23: Erro | N23: - [=IF(N6-N14<>0,"Error","-")] | O23: - [=IF(O6-O14<>0,"Error","-")]
C29: PP&E | D29: 1800 [=D30]
C30: Linha de montagem e testes  | D30: 1800
C31: Depreciação | D31: 300 [=D30/6]
C33: Nova Máquina | D33: 600
C34: Depreciação | D34: 120 [=D33/5]
C36: Intangibles | D36: 180 [=D37]
C37: Software ERP | D37: 180 [=180]
C38: Amortização | D38: 60 [=D37/3]
