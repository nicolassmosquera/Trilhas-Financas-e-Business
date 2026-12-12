---
slug: w3-rs-scf-solucao
source: materials/raw/10_SLIDES_Wharton-FinAcc_W3-x_Relic-Spotter-SCF-Solution.xlsx
pages: 7
extracted_pages: all
extracted_with: openpyxl (one '## Page N' per sheet; cell = value, [= formula] when it is a formula)
quality: good
---

## Page 1

Sheet: **Journal Entries**

A1: No. | B1: Date | C1: Accounts | D1: Debits | E1: Credits
A2: -1 | B2: 2012-04-01 00:00:00 | C2: Dr. Cash (+A) | D2: 250000
C3:     Cr. Common Stock (+SE) | E3: 25000
C4:     Cr. Additional Paid-in Capital (+SE) | E4: 225000 [=+D2-E3]
A6: -2 [=A2-1] | B6: 2012-04-01 00:00:00 | C6: Park's loan of $50,000 not recorded by Pathfinder because it is 
C7:   a loan to Park personally, not to the business
A9: -3 | B9: 2012-04-02 00:00:00 | C9: Dr. Legal Fee Expense (+E, -SE) | D9: 3900
C10:     Cr. Cash (-A) | E10: 3900
A12: -4 | B12: 2012-04-07 00:00:00 | C12: Dr. Building (+A) | D12: 52000
C13: Dr. Land (+A) | D13: 103000
C14:     Cr. Mortgage Payable (+L) | E14: 124000 [=SUM(D12:D13)-E15]
C15:     Cr. Cash (-A) | E15: 31000 [=0.2*SUM(D12:D13)]
A17: -5 | B17: 2012-05-25 00:00:00 | C17: Dr. Building (+A) | D17: 33000
C18:     Cr. Cash (-A) | E18: 33000
A20: -6 | B20: 2012-06-02 00:00:00 | C20: Dr. Metal Detectors (+A) | D20: 120000 | F20: (240 * 500)
C21:     Cr. Cash (-A) | E21: 120000
A23: -7 | B23: 2012-06-30 00:00:00 | C23: Dr. Inventory (+A) | D23: 2000
C24:    Cr. Accounts Payable (+L) | E24: 2000
A26: -8 | B26: 2012-06-30 00:00:00 | C26: Dr. Software (+A) | D26: 2100
C27:    Cr. Cash (-A) | E27: 2100
A29: -9 | B29: 2012-06-30 00:00:00 | C29: Dr. Prepaid Advertising (+A) | D29: 8000
C30:    Cr. Cash (-A) | E30: 8000
A32: -10 | B32: 2012-06-30 00:00:00 | C32: Dr. Notes Receivable (+A) | D32: 5000
C33:    Cr. Cash (-A) | E33: 5000
A35: -11 | B35: 2012-06-30 00:00:00 | C35: No entry for employment contracts: work must be performed
C36:   or cash paid before entry is recorded
A38: -12 | B38: 2012-06-30 00:00:00 | C38: Dr. Retained Earnings (-SE) | D38: 2500 | F38: (25,000 * 0.10)
C39:   Cr. Dividends Payable (+L) | E39: 2500
A41: -13 | B41: 2012-07-31 00:00:00 | C41: Dr. Accounts Payable (-L) | D41: 2000 | G41: 31800 [=G2-E42-E45+D47+D50-E55+D58-E65]
C42:    Cr. Cash (-A) | E42: 2000
A44: -14 | B44: 2012-08-31 00:00:00 | C44: Dr. Dividends Payable (-L) | D44: 2500
C45:    Cr. Cash (-A) | E45: 2500
A47: -15 | B47: 2012-12-01 00:00:00 | C47: Dr. Cash (+A) | D47: 1200
C48:     Cr. Unearned Rental Revenue (+L) | E48: 1200
A50: -16 | B50: 2012-12-31 00:00:00 | C50: Dr. Cash (+A) | D50: 120100 [=E52-D51]
C51: Dr. Accounts Receivable (+A) | D51: 4200
C52:     Cr. Rental Revenue (+R, +SE) | E52: 124300
A54: -17 | B54: 2012-12-31 00:00:00 | C54: Dr. Inventory (+A) | D54: 40000
C55:    Cr. Cash (-A) | E55: 38000
C56:    Cr. Accounts Payable (+L) | E56: 2000
A58: -18 | B58: 2012-12-31 00:00:00 | C58: Dr. Cash (+A) | D58: 35000
C59:     Cr. Sales (+R, +SE) | E59: 35000
A61: -19 | B61: 2012-12-31 00:00:00 | C61: Dr. Cost of Goods Sold (+E, -SE) | D61: 30000
C62:     Cr. Inventory (-A) | E62: 30000
A64: -20 | B64: 2012-12-31 00:00:00 | C64: Dr. Salaries and Wages Expense (+E, -SE) | D64: 82000
C65:     Cr. Cash (-A) | E65: 82000
A67: -21 | B67: 2012-12-31 00:00:00 | C67: Dr. Interest Expense (+E, -SE) | D67: 4900
C68:     Cr. Interest Payable (+L) | E68: 4900
A70: -22 | B70: 2012-12-31 00:00:00 | C70: Dr. Bldg. Depreciation Expense (+E, -SE) | D70: 1500 | E70: (52,000+33,000-10,000)/25 *1/2
C71:      Cr. Accumulated Depreciation (+XA, -A) | E71: 1500
A73: -23 | B73: 2012-12-31 00:00:00 | C73: Dr. Met Det Depreciation Expense (+E, -SE) | D73: 30000 [=120000/4] | F73: (120,000/2) * 1/2
C74:      Cr. Accumulated Depreciation (+XA, -A) | E74: 30000
A76: -24 | B76: 2012-12-31 00:00:00 | C76: Dr. Software Amortization (+E, -SE) | D76: 350
C77:     Cr. Software (-A) | E77: 350
A79: -25 | B79: 2012-12-31 00:00:00 | C79: Dr. Advertising Expense (+E, -SE) | D79: 4000
C80:     Cr. Prepaid Advertising (-A) | E80: 4000
A82: -26 | B82: 2012-12-31 00:00:00 | C82: Dr. Interest Receivable (+A) | D82: 250
C83:      Cr. Interest Revenue (+R, +SE) | E83: 250
A85: -27 | B85: 2012-12-31 00:00:00 | C85: Dr. Unearned Rental Revenue (-L) | D85: 100
C86:     Cr. Rental Revenue (+R, +SE) | E86: 100
A88: -28 | B88: 2012-12-31 00:00:00 | C88: Dr. Income Tax Expense (+E, -SE) | D88: 630 [=1800*0.35] | F88: (1800*.35)
C89:     Cr. Income Taxes Payable (+L) | E89: 630
A91: (C1) | B91: 2012-12-31 00:00:00 | C91: Dr. Sales (-R, -SE) | D91: 35000 [='T-accounts'!B46]
C92: Dr. Rental Revenue (-R, -SE) | D92: 124400 [='T-accounts'!B53]
C93: Dr. Interest Revenue (-R, -SE) | D93: 250 [='T-accounts'!B60]
C94:     Cr. Retained Earnings (+SE) | E94: 159650 [=SUM(D91:D93)]
A96: (C2) | B96: 2012-12-31 00:00:00 | C96: Dr. Retained Earnings (-SE) | D96: 157280 [=SUM(E97:E105)]
C97:     Cr. Cost of Goods Sold (-E, +SE) | E97: 30000 [='T-accounts'!C67]
C98:     Cr. Salaries and Wages Expense (-E, +SE) | E98: 82000 [='T-accounts'!C74]
C99:     Cr. Legal Fee Expense (-E, +SE) | E99: 3900 [='T-accounts'!G46]
C100:     Cr. Advertising Expense (-E, +SE) | E100: 4000 [='T-accounts'!G53]
C101:     Cr. Bldg. Depreciation Expense (-E, +SE) | E101: 1500 [='T-accounts'!G60]
C102:     Cr. Met Det Depreciation Expense (-E, +SE) | E102: 30000 [='T-accounts'!G67]
C103:     Cr. Software Amortization (-E, +SE) | E103: 350 [='T-accounts'!G74]
C104:     Cr. Interest Expense (-E, +SE) | E104: 4900 [='T-accounts'!K46]
C105:     Cr. Income Tax Expense (-E, +SE) | E105: 630 [='T-accounts'!K53]

## Page 2

Sheet: **T-accounts**

B1: Cash (A) | F1: Land (A) | J1: Dividends Payable (L)
A2: -1 [='Journal Entries'!A2] | B2: 250000 [='Journal Entries'!D2] | C2: 3900 [='Journal Entries'!E10] | D2: -3 [='Journal Entries'!A9] | E2: -4 [='Journal Entries'!$A$12] | F2: 103000 [='Journal Entries'!D13] | I2: -14 [='Journal Entries'!A44] | J2: 2500 [='Journal Entries'!D44] | K2: 2500 [='Journal Entries'!E39] | L2: -12 [='Journal Entries'!A38]
A3: -15 [='Journal Entries'!$A$47] | B3: 1200 [='Journal Entries'!D47] | C3: 31000 [='Journal Entries'!E15] | D3: -4 [='Journal Entries'!$A$12]
A4: -16 [='Journal Entries'!$A$50] | B4: 120100 [='Journal Entries'!D50] | C4: 33000 [='Journal Entries'!E18] | D4: -5 [='Journal Entries'!A17] | F4: 103000 [=SUM(F2:F3)-SUM(G2:G3)] | K4: 0 [=SUM(K2:K3)-SUM(J2:J3)]
A5: -18 [='Journal Entries'!$A$58] | B5: 35000 [='Journal Entries'!D58] | C5: 120000 [='Journal Entries'!E21] | D5: -6 [='Journal Entries'!$A$20]
C6: 2100 [='Journal Entries'!E27] | D6: -8 [='Journal Entries'!$A$26] | F6: Buildings (A) | J6: Income Taxes Payable (L)
C7: 8000 [='Journal Entries'!E30] | D7: -9 [='Journal Entries'!$A$29] | E7: -4 [='Journal Entries'!$A$12] | F7: 52000 [='Journal Entries'!D12] | K7: 630 [='Journal Entries'!E89] | L7: -28 [='Journal Entries'!$A$88]
C8: 5000 [='Journal Entries'!E33] | D8: -10 [='Journal Entries'!A32] | E8: -5 [='Journal Entries'!A17] | F8: 33000 [='Journal Entries'!D17]
C9: 2000 [='Journal Entries'!E42] | D9: -13 [='Journal Entries'!A41] | F9: 85000 [=SUM(F7:F8)-SUM(G7:G8)] | K9: 630 [=SUM(K7:K8)-SUM(J7:J8)]
C10: 2500 [='Journal Entries'!E45] | D10: -14 [='Journal Entries'!A44]
C11: 38000 [='Journal Entries'!E55] | D11: -17 [='Journal Entries'!$A$54] | F11: Metal Detectors (A) | J11: Unearned Rental Revenue (L)
C12: 82000 [='Journal Entries'!E65] | D12: -20 [='Journal Entries'!$A$64] | E12: -6 [='Journal Entries'!$A$20] | F12: 120000 [='Journal Entries'!D20] | I12: -27 [='Journal Entries'!A85] | J12: 100 [='Journal Entries'!D85] | K12: 1200 [='Journal Entries'!E48] | L12: -15 [='Journal Entries'!$A$47]
B14: 78800 [=SUM(B2:B12)-SUM(C2:C12)] | F14: 120000 [=SUM(F12:F13)-SUM(G12:G13)] | K14: 1100 [=SUM(K12:K13)-SUM(J12:J13)]
B16: Accounts Receivable (A)  | F16: Acm. Depreciation (XA) | J16: Mortgage Payable (L)
A17: -16 [='Journal Entries'!$A$50] | B17: 4200 [='Journal Entries'!D51] | G17: 1500 [='Journal Entries'!E71] | H17: -22 [='Journal Entries'!A70] | K17: 124000 [='Journal Entries'!E14] | L17: -4 [='Journal Entries'!$A$12]
G18: 30000 [='Journal Entries'!E74] | H18: -23 [='Journal Entries'!A73]
B19: 4200 [=SUM(B17:B18)-SUM(C17:C18)] | G19: 31500 [=SUM(G17:G18)-SUM(F17:F18)] | K19: 124000 [=SUM(K17:K18)-SUM(J17:J18)]
B21: Notes Receivable (A)  | F21: Software (A) | J21: Common Stock (SE)
A22: -10 [='Journal Entries'!A32] | B22: 5000 [='Journal Entries'!D32] | E22: -8 [='Journal Entries'!$A$26] | F22: 2100 [='Journal Entries'!D26] | K22: 25000 [='Journal Entries'!E3] | L22: -1 [='Journal Entries'!A2]
G23: 350 [='Journal Entries'!E77] | H23: -24 [='Journal Entries'!A76]
B24: 5000 [=SUM(B22:B23)-SUM(C22:C23)] | F24: 1750 [=SUM(F22:F23)-SUM(G22:G23)] | K24: 25000 [=SUM(K22:K23)-SUM(J22:J23)]
B26: Interest Receivable (A)  | F26: Accounts Payable (L) | J26: Additional Paid-in-Capital (SE)
A27: -26 [='Journal Entries'!A82] | B27: 250 [='Journal Entries'!D82] | E27: -13 [='Journal Entries'!A41] | F27: 2000 [='Journal Entries'!D41] | G27: 2000 [='Journal Entries'!E24] | H27: -7 [='Journal Entries'!A23] | K27: 225000 [='Journal Entries'!E4] | L27: -1 [='Journal Entries'!A2]
G28: 2000 [='Journal Entries'!E56] | H28: -17 [='Journal Entries'!$A$54]
B29: 250 [=SUM(B27:B28)-SUM(C27:C28)] | G29: 2000 [=SUM(G27:G28)-SUM(F27:F28)] | K29: 225000 [=SUM(K27:K28)-SUM(J27:J28)]
B31: Inventory (A) | F31: Interest Payable (L) | J31: Retained Earnings (SE)
A32: -7 [='Journal Entries'!A23] | B32: 2000 [='Journal Entries'!D23] | C32: 30000 [='Journal Entries'!E62] | D32: -19 [='Journal Entries'!$A$61] | G32: 4900 [='Journal Entries'!E68] | H32: -21 [='Journal Entries'!$A$67] | I32: -12 [='Journal Entries'!A38] | J32: 2500 [='Journal Entries'!D38] | K32: 159650 [='Journal Entries'!E94] | L32: (C1)
A33: -17 [='Journal Entries'!$A$54] | B33: 40000 [='Journal Entries'!D54] | I33: (C2) | J33: 157280 [='Journal Entries'!D96]
B34: 12000 [=SUM(B32:B33)-SUM(C32:C33)] | G34: 4900 [=SUM(G32:G33)-SUM(F32:F33)] | J34: 130 [=IF(SUM(J32:J33)-SUM(K32:K32)>0,SUM(J32:J33)-SUM(K32:K32),"")] | K34: None [=IF(SUM(K32:K32)-SUM(J32:J33)>0,SUM(K32:K32)-SUM(J32:J33),"")]
B36:  Prepaid Advertising (A) 
B37: 8000 [='Journal Entries'!D29] | C37: 4000 [='Journal Entries'!E80] | D37: -25 [='Journal Entries'!A79]
B39: 4000 [=SUM(B37:B38)-SUM(C37:C38)]
B42: Sales (R) | F42: Legal Fee Exp. (E) | J42: Interest Expense (E)
C43: 35000 [='Journal Entries'!E59] | D43: -18 [='Journal Entries'!$A$58] | E43: -3 [='Journal Entries'!A9] | F43: 3900 [='Journal Entries'!D9] | I43: -21 [='Journal Entries'!$A$67] | J43: 4900 [='Journal Entries'!D67]
C45: 35000 [=SUM(C43:C44)-SUM(B43:B44)] | F45: 3900 [=SUM(F43:F44)-SUM(G43:G44)] | J45: 4900 [=SUM(J43:J44)-SUM(K43:K44)]
A46: (C1) | B46: 35000 [=C45] | G46: 3900 [=F45] | H46: (C2) | K46: 4900 [=J45] | L46: (C2)
C47: 0 [=SUM(C45:C46)-SUM(B45:B46)] | F47: 0 [=SUM(F45:F46)-SUM(G45:G46)] | J47: 0 [=SUM(J45:J46)-SUM(K45:K46)]
B49: Rental Revenue (R) | F49: Advertising Exp. (E) | J49: Income Tax Exp. (E)
C50: 124300 [='Journal Entries'!E52] | D50: -16 [='Journal Entries'!$A$50] | E50: -25 [='Journal Entries'!A79] | F50: 4000 [='Journal Entries'!D79] | I50: -28 [='Journal Entries'!$A$88] | J50: 630 [='Journal Entries'!D88]
C51: 100 [='Journal Entries'!E86] | D51: -27 [='Journal Entries'!$A$85]
C52: 124400 [=SUM(C50:C51)-SUM(B50:B51)] | F52: 4000 [=SUM(F50:F51)-SUM(G50:G51)] | J52: 630 [=SUM(J50:J51)-SUM(K50:K51)]
A53: (C1) | B53: 124400 [=C52] | G53: 4000 [=F52] | H53: (C2) | K53: 630 [=J52] | L53: (C2)
C54: 0 [=SUM(C52:C53)-SUM(B52:B53)] | F54: 0 [=SUM(F52:F53)-SUM(G52:G53)] | J54: 0 [=SUM(J52:J53)-SUM(K52:K53)]
B56: Interest Revenue (R) | F56: Bldg. Depreciation Exp. (E)
C57: 250 [='Journal Entries'!E83] | D57: -26 [='Journal Entries'!A82] | E57: -22 [='Journal Entries'!A70] | F57: 1500 [='Journal Entries'!D70]
C59: 250 [=SUM(C57:C58)-SUM(B57:B58)] | F59: 1500 [=SUM(F57:F58)-SUM(G57:G58)]
A60: (C1) | B60: 250 [=C59] | G60: 1500 [=F59] | H60: (C2)
C61: 0 [=SUM(C59:C60)-SUM(B59:B60)] | F61: 0 [=SUM(F59:F60)-SUM(G59:G60)]
B63: Cost of Goods Sold (E) | F63: Met Det Depreciation Exp. (E)
A64: -19 [='Journal Entries'!$A$61] | B64: 30000 [='Journal Entries'!D61] | E64: -23 [='Journal Entries'!A73] | F64: 30000 [='Journal Entries'!D73]
B66: 30000 [=SUM(B64:B65)-SUM(C64:C65)] | F66: 30000 [=SUM(F64:F65)-SUM(G64:G65)]
C67: 30000 [=B66] | D67: (C2) | G67: 30000 [=F66] | H67: (C2)
B68: 0 [=SUM(B66:B67)-SUM(C66:C67)] | F68: 0 [=SUM(F66:F67)-SUM(G66:G67)]
B70: Salary& Wages Exp. (E) | F70: Software Amortization (E)
A71: -20 [='Journal Entries'!$A$64] | B71: 82000 [='Journal Entries'!D64] | E71: -24 [='Journal Entries'!A76] | F71: 350 [='Journal Entries'!D76]
B73: 82000 [=SUM(B71:B72)-SUM(C71:C72)] | F73: 350 [=SUM(F71:F72)-SUM(G71:G72)]
C74: 82000 [=B73] | D74: (C2) | G74: 350 [=F73] | H74: (C2)
B75: 0 [=SUM(B73:B74)-SUM(C73:C74)] | F75: 0 [=SUM(F73:F74)-SUM(G73:G74)]

## Page 3

Sheet: **Trial Balances**

A1: Relic Spotter Inc.
A2: Trial Balances
A3: December 31, 2012
B4: Unadjusted Balances | E4: Adjustments | H4: Adjusted Balances | K4: Closing Entries | N4: Post-Closing Balances
B5: Debit | C5: Credit | E5: Debit | F5: Credit | H5: Debit | I5: Credit | K5: Debit | L5: Credit | N5: Debit | O5: Credit
A6: Cash | B6: 78800 [='T-accounts'!B14] | H6: 78800 [='T-accounts'!B14] | N6: 78800 [='T-accounts'!B14]
A7: Accounts Receivable | B7: 4200 [='T-accounts'!B19] | H7: 4200 [='T-accounts'!B19] | N7: 4200 [='T-accounts'!B19]
A8: Notes Receivable | B8: 5000 [='T-accounts'!B22] | H8: 5000 [='T-accounts'!B24] | N8: 5000 [='T-accounts'!B24]
A9: Interest Receivable | B9: 0 | E9: 250 [='T-accounts'!B27] | H9: 250 [='T-accounts'!B29] | N9: 250 [='T-accounts'!B29]
A10: Inventory | B10: 12000 [='T-accounts'!B34] | H10: 12000 [='T-accounts'!B34] | N10: 12000 [='T-accounts'!B34]
A11: Prepaid Advertising | B11: 8000 [='T-accounts'!B37] | F11: 4000 [='T-accounts'!C37] | H11: 4000 [='T-accounts'!B39] | N11: 4000 [='T-accounts'!B39]
A12: Land | B12: 103000 [='T-accounts'!F4] | H12: 103000 [='T-accounts'!F4] | N12: 103000 [='T-accounts'!F4]
A13: Buildings | B13: 85000 [='T-accounts'!F9] | H13: 85000 [='T-accounts'!F9] | N13: 85000 [='T-accounts'!F9]
A14: Metal Detectors | B14: 120000 [='T-accounts'!F14] | H14: 120000 [='T-accounts'!F14] | N14: 120000 [='T-accounts'!F14]
A15: Accumulated Depreciation | C15: 0 [=0] | F15: 31500 [='T-accounts'!G19] | I15: 31500 [='T-accounts'!G19] | O15: 31500 [='T-accounts'!G19]
A16: Software | B16: 2100 [='T-accounts'!F22] | F16: 350 [='T-accounts'!G23] | H16: 1750 [='T-accounts'!F24] | N16: 1750 [='T-accounts'!F24]
A18: Accounts Payable | C18: 2000 [='T-accounts'!G29] | I18: 2000 [='T-accounts'!G29] | O18: 2000 [='T-accounts'!G29]
A19: Interest Payable | C19: 0 | F19: 4900 [='T-accounts'!G32] | I19: 4900 [='T-accounts'!G34] | O19: 4900 [='T-accounts'!G34]
A20: Dividends Payable | C20: 0 | I20: 0 | O20: 0
A21: Income Taxes Payable | C21: 0 | F21: 630 [='T-accounts'!K7] | I21: 630 [='T-accounts'!K9] | O21: 630 [='T-accounts'!K9]
A22: Unearned Rental Revenue | C22: 1200 [='T-accounts'!K12] | E22: 100 [='T-accounts'!J12] | I22: 1100 [='T-accounts'!K14] | O22: 1100 [='T-accounts'!K14]
A23: Mortgage Payable | C23: 124000 [='T-accounts'!K17] | I23: 124000 [='T-accounts'!K19] | O23: 124000 [='T-accounts'!K19]
A24: Common Stock | C24: 25000 [='T-accounts'!K24] | I24: 25000 [='T-accounts'!K24] | O24: 25000 [='T-accounts'!K24]
A25: Additional Paid-in-Capital | C25: 225000 [='T-accounts'!K29] | I25: 225000 [='T-accounts'!K29] | O25: 225000 [='T-accounts'!K29]
A26: Retained Earnings | B26: 2500 [='T-accounts'!J32] | H26: 2500 [='T-accounts'!J32] | L26: 2370 [=SUM(K28:K30)-SUM(L32:L40)] | N26: 130 [='T-accounts'!J34] | O26: None [='T-accounts'!K34]
A28: Rental Revenue | C28: 124300 [='T-accounts'!C50] | F28: 100 [='Journal Entries'!E86] | I28: 124400 [='T-accounts'!B53] | K28: 124400 [=+I28] | O28: 0
A29: Sales | C29: 35000 [='T-accounts'!C45] | I29: 35000 [='T-accounts'!B46] | K29: 35000 [=+I29] | O29: 0
A30: Interest Revenue | C30: 0 [=0] | F30: 250 [='T-accounts'!C57] | I30: 250 [='T-accounts'!C59] | K30: 250 [=+I30] | O30: 0
A32: Cost of Goods Sold | B32: 30000 [='T-accounts'!B64] | H32: 30000 [='T-accounts'!C67] | L32: 30000 [=+H32] | N32: 0
A33: Salaries and Wages Expense | B33: 82000 [='T-accounts'!B71] | H33: 82000 [='T-accounts'!C74] | L33: 82000 [=+H33] | N33: 0
A34: Legal Fees Expense | B34: 3900 [='T-accounts'!F43] | H34: 3900 [='T-accounts'!G46] | L34: 3900 [=+H34] | N34: 0
A35: Advertising  Expense | B35: 0 | E35: 4000 [='Journal Entries'!D79] | H35: 4000 [='T-accounts'!G53] | L35: 4000 [=+H35] | N35: 0
A36: Bldg. Depreciation Exp. | B36: 0 | E36: 1500 [='Journal Entries'!D70] | H36: 1500 [='T-accounts'!G60] | L36: 1500 [=+H36] | N36: 0
A37: Met Det Depreciation Exp. | B37: 0 [=H37-E37] | E37: 30000 [='Journal Entries'!D73] | H37: 30000 [='T-accounts'!G67] | L37: 30000 [=+H37] | N37: 0
A38: Software Amortization | B38: 0 [=H38-E38] | E38: 350 [='Journal Entries'!D76] | H38: 350 [='T-accounts'!G74] | L38: 350 [=+H38] | N38: 0
A39: Interest Expense | B39: 0 [=H39-E39] | E39: 4900 [='Journal Entries'!D67] | H39: 4900 [='T-accounts'!K46] | L39: 4900 [=+H39] | N39: 0
A40: Income Tax Expense | B40: 0 [=H40-E40] | E40: 630 [='Journal Entries'!D88] | H40: 630 [='T-accounts'!K53] | L40: 630 [=+H40] | N40: 0
B41: 536500 [=SUM(B6:B40)] | C41: 536500 [=SUM(C6:C40)] | E41: 41730 [=SUM(E6:E40)] | F41: 41730 [=SUM(F6:F40)] | H41: 573780 [=SUM(H6:H40)] | I41: 573780 [=SUM(I6:I40)] | K41: 159650 [=SUM(K6:K40)] | L41: 159650 [=SUM(L6:L40)] | N41: 414130 [=SUM(N6:N40)] | O41: 414130 [=SUM(O6:O40)]

## Page 4

Sheet: **Income Statement**

A1: Relic Spotter Inc.
A2: Income Statement 
A3: For the Year Ended December 31, 2012
A5: Revenues:
A6:   Rental Revenue | B6: 124400 [='T-accounts'!B53]
A7:   Sales | B7: 35000 [='T-accounts'!B46]
A8: Total Revenue | B8: 159400 [=SUM(B6:B7)]
A10: Cost of Revenues:
A11:   Met Det Depreciation Exp. | B11: -30000 [=-'T-accounts'!G67]
A12:   Software Amortization | B12: -350 [=-'T-accounts'!G74]
A13:   Cost of Goods Sold | B13: -30000 [=-'T-accounts'!C67]
A14: Total Costs of Revenue | B14: -60350 [=SUM(B11:B13)]
A15: Gross Profit | B15: 99050 [=B8+B14]
A17: Selling, General, and Administative Expenses:
A18:   Salaries and Wages | B18: -82000 [=-'T-accounts'!C74]
A19:   Legal Fees | B19: -3900 [=-'T-accounts'!G46]
A20:   Advertising | B20: -4000 [=-'T-accounts'!G53]
A21:   Bldg. Depreciation | B21: -1500 [=-'T-accounts'!G60]
A22: Total SG&A Expenses | B22: -91400 [=SUM(B18:B21)]
A23: Operating Income | B23: 7650 [=B15+B22]
A25: Interest Revenue | B25: 250 [='T-accounts'!B60]
A26: Interest Expense | B26: -4900 [=-'T-accounts'!K46]
A27: Pre-tax income | B27: 3000 [=B23+B25+B26]
A29: Income Tax Expense | B29: -630 [=-'T-accounts'!K53]
A30: Net Income | B30: 2370 [=B27+B29]

## Page 5

Sheet: **Balance Sheet**

A1: Relic Spotter Inc. | C1:  
A2: Balance Sheet
A3: December 31, 2012
A5: Assets | B5: 2012-12-31 00:00:00 | C5: 2011-12-31 00:00:00
A6: Cash | B6: 78800 [='T-accounts'!B14] | C6: 0 [='T-accounts'!C14]
A7: Accounts Receivable | B7: 4200 [='T-accounts'!B19] | C7: 0 [='T-accounts'!C19]
A8: Notes Receivable | B8: 5000 [='T-accounts'!B24] | C8: 0 [='T-accounts'!C24]
A9: Interest Receivable | B9: 250 [='T-accounts'!B29] | C9: 0 [='T-accounts'!C29]
A10: Inventory | B10: 12000 [='T-accounts'!B34] | C10: 0 [='T-accounts'!C34]
A11: Prepaid Advertising | B11: 4000 [='T-accounts'!B39] | C11: 0 [='T-accounts'!C39]
A12:   Total Current Assets | B12: 104250 [=SUM(B6:B11)] | C12: 0 [=SUM(C6:C11)]
A14: Land | B14: 103000 [='T-accounts'!F4] | C14: 0 [='T-accounts'!G4]
A15: Buildings | B15: 85000 [='T-accounts'!F9] | C15: 0 [='T-accounts'!G9]
A16: Metal Detectors | B16: 120000 [='T-accounts'!F14] | C16: 0 [='T-accounts'!G14]
A17:   Less Accumulated Depreciation | B17: -31500 [=-'T-accounts'!G19] | C17: 0 [=-'T-accounts'!H19]
A18: Net Property, Plant, & Equipment | B18: 276500 [=SUM(B14:B17)] | C18: 0 [=SUM(C14:C17)]
A20: Software | B20: 1750 [='T-accounts'!F24] | C20: 0 [='T-accounts'!G24]
A22: Total Assets | B22: 382500 [=B12+B18+B20] | C22: 0 [=C12+C18+C20]
A24: Liabilities and Shareholders' Equity
A25: Accounts Payable | B25: 2000 [='T-accounts'!G29] | C25: 0 [='T-accounts'!H29]
A26: Interest Payable | B26: 4900 [='T-accounts'!G34] | C26: 0 [='T-accounts'!H34]
A27: Income Taxes Payable | B27: 630 [='T-accounts'!K9] | C27: 0 [='T-accounts'!L9]
A28: Unearned Rental Revenue | B28: 1100 [='T-accounts'!K14] | C28: 0 [='T-accounts'!L14]
A29:    Total Current Liabilities | B29: 8630 [=SUM(B25:B28)] | C29: 0 [=SUM(C25:C28)]
A31: Mortgage Payable | B31: 124000 [='T-accounts'!K19] | C31: 0 [='T-accounts'!L19]
A32: Total Liabilities | B32: 132630 [=B29+B31] | C32: 0 [=C29+C31]
A34: Common Stock | B34: 25000 [='T-accounts'!K24] | C34: 0 [='T-accounts'!L24]
A35: Additional Paid-in-Capital | B35: 225000 [='T-accounts'!K29] | C35: 0 [='T-accounts'!L29]
A36: Retained Earnings | B36: -130 [=-'T-accounts'!J34] | C36: 0
A37:   Total Shareholders' Equity | B37: 249870 [=+B34+B36+B35] | C37: 0 [=+C34+C36+C35]
A39: Total Liabilities and Shareholders' Equity | B39: 382500 [=B32+B37] | C39: 0 [=C32+C37]

## Page 6

Sheet: **SCF Worksheet**

A1: No. | B1: Date | C1: Transaction | D1: Cash | E1: Operating | F1: Investing | G1: Financing
A2: -1 | B2: 2012-04-01 00:00:00 | C2: Sell shares | D2: 250000 | G2: 250000
A3: -2 | B3: 2012-04-01 00:00:00 | C3: Park loan
A4: -3 | B4: 2012-04-02 00:00:00 | C4: Legal Fees | D4: -3900 | E4: -3900
A5: -4 | B5: 2012-04-07 00:00:00 | C5: Buy Bldg. & Land | D5: -31000 | F5: -155000 | G5: 124000
A6: -5 | B6: 2012-05-25 00:00:00 | C6: Bldg. Renovations | D6: -33000 | F6: -33000
A7: -6 | B7: 2012-06-02 00:00:00 | C7: Buy Metal Det. | D7: -120000 | F7: -120000
A8: -7 | B8: 2012-06-30 00:00:00 | C8: Buy Inventory
A9: -8 | B9: 2012-06-30 00:00:00 | C9: Buy Software | D9: -2100 | F9: -2100
A10: -9 | B10: 2012-06-30 00:00:00 | C10: Buy Advertising | D10: -8000 | E10: -8000
A11: -10 | B11: 2012-06-30 00:00:00 | C11: Loan to Park | D11: -5000 | E11: -5000
A12: -11 | B12: 2012-06-30 00:00:00 | C12: Empl. Contracts
A13: -12 | B13: 2012-06-30 00:00:00 | C13: Declare Dividends
A14: -13 | B14: 2012-07-31 00:00:00 | C14: Pay Supplier | D14: -2000 | E14: -2000
A15: -14 | B15: 2012-08-31 00:00:00 | C15: Pay Dividends | D15: -2500 | G15: -2500
A16: -15 | B16: 2012-12-01 00:00:00 | C16: Rental prepayment | D16: 1200 | E16: 1200
A17: -16 | B17: 2012-12-31 00:00:00 | C17: Met Det revenues | D17: 120100 | E17: 120100
A18: -17 | B18: 2012-12-31 00:00:00 | C18: Buy Inventory | D18: -38000 | E18: -38000
A19: -18 | B19: 2012-12-31 00:00:00 | C19: Sundries sales | D19: 35000 | E19: 35000
A20: -19 | B20: 2012-12-31 00:00:00 | C20: COGS
A21: -20 | B21: 2012-12-31 00:00:00 | C21: Pay Salaries | D21: -82000 | E21: -82000
D22: 78800 [=SUM(D2:D21)] | E22: 17400 [=SUM(E2:E21)] | F22: -310100 [=SUM(F2:F21)] | G22: 371500 [=SUM(G2:G21)]
C24: Cash Flow from Operations - Direct Method
C26: Cash Collected from Customers | F26: 156300
C27: Cash Paid to Suppliers | F27: -40000
C28: Cash Paid to Employees | F28: -82000
C29: Cash Paid for Short-term Loans | F29: -5000
C30: Cash Paid for Miscellaneous Expenses | F30: -11900 [=D4+D10]
C31: Net Cash from Operations | F31: 17400 [=SUM(F26:F30)]

## Page 7

Sheet: **SCF**

A1: Relic Spotter Inc.
A2: Statement of Cash Flows
A3: For the Year Ended December 31, 2012
A5: Cash Flow from Operations
A6: Net Income | B6: 2370 [='Income Statement'!B30]
A7: Adjustments to reconcile Net Income to Cash from Operations:
A8:   Depreciation & Amortization | B8: 31850 [=-('Income Statement'!B11+'Income Statement'!B21+'Income Statement'!B12)]
A9:   Change in Accounts Receivable | B9: -4200 [='Balance Sheet'!C7-'Balance Sheet'!B7]
A10:   Change in Notes Receivable | B10: -5000 [='Balance Sheet'!C8-'Balance Sheet'!B8]
A11:   Change in Interest Receivable | B11: -250 [='Balance Sheet'!C9-'Balance Sheet'!B9]
A12:   Change in Inventory | B12: -12000 [='Balance Sheet'!C10-'Balance Sheet'!B10]
A13:   Change in Prepaid Advertising | B13: -4000 [='Balance Sheet'!C11-'Balance Sheet'!B11]
A14:   Change in Accounts Payable | B14: 2000 [='Balance Sheet'!B25-'Balance Sheet'!C25]
A15:   Change in Unearned Rental Revenue | B15: 1100 [='Balance Sheet'!B28-'Balance Sheet'!C28]
A16:   Change in Interest Payable | B16: 4900 [='Balance Sheet'!B26-'Balance Sheet'!C26]
A17:   Change in Income Taxes Payable | B17: 630 [='Balance Sheet'!B27-'Balance Sheet'!C27]
A18: Net Cash from Operations | B18: 17400 [=SUM(B6:B17)]
A20: Cash Flow from Investing Activities
A21: Purchase of Metal Detectors | B21: -120000 [=-'Balance Sheet'!B16]
A22: Purchase of Land | B22: -103000 [=-'Balance Sheet'!B14]
A23: Purchase of Buildings | B23: -85000 [=-'Balance Sheet'!B15]
A24: Purchase of Software | B24: -2100
A25: Net Cash from Investing Activities | B25: -310100 [=SUM(B21:B24)]
A27: Cash Flow from Financing Activities
A28: Payment of Dividends | B28: -2500 [=-2500]
A29: Proceeds from Sale of Stock | B29: 250000 [=250000]
A30: Proceeds from Mortgage Payable | B30: 124000 [=124000]
A31: Net Cash from Financing Activities | B31: 371500 [=SUM(B28:B30)]
A33: Net Change in Cash | B33: 78800 [=+B31+B25+B18]
A35: Beginning Balance of Cash | B35: 0
A36: Ending Balance of Cash | B36: 78800 [='Balance Sheet'!B6]
