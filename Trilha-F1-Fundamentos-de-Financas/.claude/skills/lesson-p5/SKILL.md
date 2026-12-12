---
name: lesson-p5
description: Unit P5, Prática — Lista de matemática financeira da ITA. Uma conversa inteira resolvendo as questões Q2, Q3, Q6, Q9, Q11, Q12, Q13 da lista (mais exercícios do Poli 5.14 como aquecimento), com a Q15 como fluência. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit P5 — Prática — Lista de matemática financeira da ITA

## Goal

Ao final, o aluno resolveu, com o tutor, sete questões da lista da ITA que juntam o que o módulo 3 ensinou (Fisher e tributo, equivalência de taxas, Gordon, marcação a mercado, duration, VP de custos), mostrando a conta e dizendo em uma frase o que o número significa. Sozinho, resolve a Q15 (alugar × comprar financiado): monta os dois fluxos, usa a taxa certa em cada passo, decide por VP e identifica o fator que a conta ignora.

Fluency: yes — a questão Q15 da lista, feita pelo aluno sozinho.

## Sources

- [matfin-lista pp.1-6] — a lista. Desta prática: Q2, Q3 (p.1-2), Q6 (p.3), Q9, Q11 (pp.4), Q12, Q13 (p.5), Q15 (p.6, fluência). As demais questões são de outras unidades e **não** entram aqui (Q1, Q4, Q5, Q7, Q8, Q10, Q14): se o aluno pedir uma delas, diga que ela é trabalhada na aula própria e fique com a lista desta prática.
- [matfin-gabarito pp.3-4, 7, 10, 12-14, 16] — o gabarito, uma aba por questão (a página N+1 é a QN): Q2 = p.3, Q3 = p.4, Q6 = p.7, Q9 = p.10, Q11 = p.12, Q12 = p.13, Q13 = p.14, Q15 = p.16. **Uso exclusivo do tutor, para conferir. Nunca mostre, cite números dele nem diga "o gabarito diz" antes de o aluno ter o próprio resultado.**
- [poli p.49] e [poli p.50] — seção 5.14, exercícios 1-9: aquecimento e reforço. O Poli não tem gabarito; as respostas conferidas estão abaixo, no Background.

## Background for the tutor

**Como conduzir uma prática.** Não há aula nova. O aluno resolve; você pergunta. Para cada questão: (1) peça o esquema do fluxo no tempo e as taxas em jogo antes de qualquer conta, como a própria lista manda; (2) deixe-o calcular (calculadora financeira ou planilha); (3) só então compare com o gabarito, em silêncio; (4) se bater, peça a leitura econômica em uma frase; se não bater, não dê o número, pergunte pelo passo (qual taxa entrou? que período? o sinal?). Tolerância: arredondamento na terceira casa. Respostas corretas por caminho diferente valem (ver as notas por questão). Se o aluno trava num conceito do módulo 3 (Fisher, Gordon, duration), faça-o redescobrir com uma pergunta curta e volte; não reensine a aula inteira. Para alguma questão que ele erre feio, a unidade de origem está citada para ele rever depois (3.2 taxas; 3.3 séries e Gordon; 3.4 VPL; 3.5 Price; 3.6 duration).

**Aquecimento opcional com o Poli 5.14.** Use no começo de cada bloco, só se o aluno estiver devagar ou errar a base; não precisa fazer todos. Respostas conferidas (fora do gabarito do material, que não existe):
- Ex.1 (R$ 10 mil a 10% a.a., 30 anos): simples R$ 40.000; composto ≈ R$ 174.494. Bom para o bloco I.
- Ex.2 (R$ 2.000/mês a 10% a.a. efetivos, 30 anos): taxa mensal equivalente (1,1)^(1/12) − 1 ≈ 0,7974%; montante ≈ R$ 4,13 milhões. A armadilha é usar 10%/12.
- Ex.3 (14% a.a. capitalizados semestralmente): efetiva 14,49%; mensal 14,93%; R$ 10 mil na primeira opção em 7 anos ≈ R$ 25.785 (1,07^14).
- Ex.4 (colete, R$ 1.000 em 12 parcelas a 2% a.m.): PMT ≈ R$ 94,56.
- Ex.5 (Omar, R$ 1 milhão em 20 anos a 10% a.a.): taxa mensal equivalente 0,7974%; aporte ≈ R$ 1.392 por mês, cerca de 27,8% do salário de R$ 5.000. O enunciado diz "quanto do salário"; aceite a resposta em reais ou em %.
- Ex.6 (franquia, bloco II): fluxos = 11% da receita, que cresce 4,2% a.a.: ano 1 ≈ R$ 100.650, ano 2 ≈ R$ 104.877 … ; VPL a 19% ≈ −R$ 220 mil. A receita de R$ 915 mil é do primeiro ano; fluxo ao fim de cada ano.
- Ex.7 (mesma franquia): TIR ≈ 10,17% a.a. (menor que 19%, coerente com o VPL negativo).
- Ex.8 (payback, R$ 50 mil, R$ 7.500/ano, TMA 11%): simples 6,67 anos; descontado ≈ 12,67 anos (série uniforme: n = −ln(1 − 50.000·0,11/7.500)/ln 1,11).
- Ex.9 (Price e SAC com refinanciamento, 20 meses): exige montar tabelas inteiras e o enunciado mistura taxa nominal trimestral com parcelas mensais. **Deixado de fora** desta prática (excesso de contas mecânicas; a 3.5 já cobre Price × SAC). Se o aluno quiser, ofereça-o como tarefa para depois.

Fora do uso nesta prática, portanto: ex.9. Os demais são opcionais.

**Bloco I — Q2 e Q3 (Fisher, tributo, equivalência).**
*Q2* [matfin-lista p.1]: NTN-B IPCA + 6,2%, IPCA esperado 4,5%, IR 15% sobre a rentabilidade nominal. Gabarito: nominal = 1,062 × 1,045 − 1 = 10,979%; nominal líquida = 10,979% × 0,85 = 9,332%; real líquida = 1,09332/1,045 − 1 = 4,624%. Ponto central: Fisher é multiplicativa (6,2 + 4,5 = 10,7 é a aproximação errada); o IR incide sobre a parte nominal, que inclui a inflação, logo o "IPCA + 6,2%" não é entregue líquido: sobram ≈ 4,6% reais. Erro típico: aplicar o IR sobre a taxa real de 6,2%, ou subtrair a inflação do nominal em vez de dividir. Nota *(fora do material)*: no título real o IR incide sobre o ganho de todo o prazo até 2035, não sobre uma taxa anual; a conta do gabarito trata a taxa anual esperada como se fosse o ganho tributado, uma simplificação aceitável para a lista; se o aluno notar, elogie e mantenha a conta da lista.
*Q3* [matfin-lista p.2]: CDB 5,8% a.s. com IR 22,5% × LCA 11,9% a.a. isenta. Gabarito: CDB anual bruto = 1,058² − 1 = 11,936%; líquido = 11,936% × 0,775 = 9,251%; LCA 11,9% → a LCA vence por ≈ 2,65 p.p. O erro clássico é comparar 5,8% × 2 = 11,6% com 11,9% (proporcional em vez de equivalente) ou comparar bruto com líquido. Nota *(fora do material)*: se o IR de 22,5% for cobrado a cada semestre sobre os juros daquele semestre, a taxa anual líquida é (1 + 0,058 × 0,775)² − 1 ≈ 9,19%; a conclusão não muda. Aceite qualquer um dos dois caminhos se a conta for explícita.

**Bloco II — Q6, Q9 e Q11 (Gordon, marcação a mercado, duration de perpetuidade).**
*Q6* [matfin-lista p.3]: D₁ = 4,80, g = 4%, k_e = 11% → P = 4,80 / 0,07 = R$ 68,57; com k_e = 13% → 4,80/0,09 = R$ 53,33, queda de 22,2%. Custo de capital próprio aparece **dado** no enunciado (a 4.4 ensina de onde ele vem; aqui basta tratá-lo como a taxa exigida pelo acionista). O ponto é que o choque de 200 bps em k é amplificado porque o denominador é k − g, uma diferença pequena: de 7% para 9% (+28,6%) o preço cai 22,2% (1 − 7/9). A sensibilidade do gabarito (k de 8% a 15%) é boa para pedir uma tabela mental: k = 8% dá R$ 120.
*Q9* [matfin-lista p.4]: LTN (zero cupom) de 4 anos a 11% a.a. Gabarito: PU₀ = 1.000/1,11⁴ = R$ 658,73; a 13,5%: PU₁ = R$ 602,58; variação −8,52%. D_mac = 4 (zero cupom), D_mod = 4/1,11 = 3,604; estimativa −3,604 × 2,5% = −9,01%, que **superestima a queda** (a curva preço × yield é convexa; erro de 0,49 p.p. para um choque grande de 250 bps). *Fora do material:* na LTN real a contagem é em dias úteis (252); a lista simplifica para anos inteiros; siga a lista.
*Q11* [matfin-lista p.4]: perpetuidade, NOI R$ 8.000, cap rate 8%. Gabarito: valor = R$ 100.000; D_mac = (1 + y)/y = 13,5 anos; D_mod = 1/y = 12,5; com 9,5% o valor é R$ 84.210,53 (−15,79%), a estimativa por D_mod dá −18,75%. Ponto: a perpetuidade é a curva mais convexa possível (hipérbole), e a duration linear erra por quase 3 p.p. Confronte com a Q9: mesmo sentido do erro (a estimativa exagera a queda), erro maior; peça ao aluno a razão. Armadilha: ele esquece de dividir por (1 + y) ou usa D_mac como se fosse D_mod.

**Bloco III — Q12 e Q13 (custos em VP, Fisher + Gordon).**
*Q12* [matfin-lista p.5]: terceirizar R$ 1,15 mi/ano perpétuos × investir R$ 5,5 mi + opex R$ 550 mil/ano perpétuos, k = 10%. Gabarito: VP(A) = 1,15/0,10 = R$ 11,5 mi; VP(B) = 5,5 + 0,55/0,10 = R$ 11,0 mi; escolhe-se a B, ganho R$ 500 mil. Indiferença: (1,15 − 0,55)/k = 5,5 → k* = 0,60/5,5 = 10,91%; para k > k* a terceirização vence. Caminho alternativo, igualmente válido: fluxo incremental da B sobre A (−5,5 agora, +0,6/ano perpétuo) e k* = 0,6/5,5, que é uma "TIR" do incremental sem o nome; **a TIR incremental é ensinada na 4.1**, então aqui o aluno chega ao k* igualando os dois VPs; se ele pensar no incremental por conta própria, aceite e não dê o nome. Intuição: capex grande na frente fica mais caro em VP quando o desconto sobe.
*Q13* [matfin-lista p.5]: D₁ = R$ 6,00 nominal; g real 3%; inflação 4%; r_f real 6%; prêmio 4 p.p. sobre a livre de risco nominal. Gabarito: r_f nominal = 1,06 × 1,04 − 1 = 10,24%; k_e = 14,24%; g_nom = 1,03 × 1,04 − 1 = 7,12%; P = 6/(0,1424 − 0,0712) = R$ 84,27. Com NTN-B a 7,5% real: r_f = 11,80%, k_e = 15,80%, P = 6/(0,158 − 0,0712) = R$ 69,12, variação −17,97%. O ponto é a consistência nominal × real: dividendo nominal, então k e g nominais. Erro típico: dividir D₁ nominal por (k_real − g_real), ou somar em vez de compor (g_nom = 7,0%). O "prêmio de risco" é dado como spread sobre o r_f nominal, não é CAPM (4.4).

**Questões que dependem de conteúdo do módulo 4.** Nenhuma exige conteúdo ainda não ensinado; duas tocam em ideias que o módulo 4 formaliza e que aqui entram como ferramenta dada: o custo de capital próprio (Q6, Q13: vem no enunciado, sem CAPM) e o k* da Q12 (resolvido por igualdade de VPs, sem TIR incremental). A Q14 (conflito VPL × TIR) é da 4.1 e não está nesta prática.

**Erros no gabarito (corrija o aluno, não o contrário).**
- **Q15 (d)**: a aba da Q15 no gabarito tem um erro no item (d); veja a seção Fluency.
- Q2 e Q3: simplificações de tributo anotadas acima.
- A aba Q9 diz "superestima a queda"; está certo (é a estimativa que exagera), mas o texto da lista pergunta "subestima (ou superestima)"; deixe o aluno decidir pelo número.

**Analogias.** Para a duration, a gangorra (centro de massa dos fluxos) já vista na 3.6. Para Gordon, a divisão por um número pequeno: o mesmo susto de dividir 1 por 0,07 ou por 0,09.

## Milestones

`node .claude/scripts/course.js milestone P5 <id>`:

- `bloco-i`: o aluno resolveu a Q2 e a Q3 mostrando fluxo e taxas, compondo Fisher (nunca somando) e comparando só taxas líquidas na mesma base de tempo. *Application:* depois da Q2(c), "se o IPCA ficasse em 8%, o ganho real líquido sobe, cai ou fica igual, e por quê?" (cai: o IR morde a parte inflacionária). Hunts: a crença de que o IR incide só sobre a taxa real e a soma de taxas em vez da composição.
- `bloco-ii`: resolveu a Q6, Q9 e Q11, lendo cada preço como VP e cada choque como mudança de taxa. *Prediction, before:* na Q6(b), antes de calcular, o preço cai mais, menos ou igual a 18% (o aumento relativo de k, de 11% para 13%), e por quê? Hunts: a ideia de que o preço varia em proporção direta à taxa, sem enxergar o denominador k − g. *Concept, after:* na Q9 e na Q11, por que a estimativa por duration exagera a queda nos dois casos e erra mais na perpetuidade. Hunts: a duration entendida como relação exata, e a confusão entre D_mac e D_mod.
- `bloco-iii`: resolveu a Q12 e a Q13 usando VP de custos (decisão e ponto de indiferença) e a consistência entre fluxo nominal e taxa nominal. *Application:* na Q12(c), explicar sem fórmula por que, acima de k*, a opção de capex pesado perde. Hunts: a escolha pelo menor desembolso anual, ignorando o valor do tempo; na Q13, o desconto do dividendo nominal à taxa real. *Concept, after:* o enunciado da Q12 manda "assumir valor residual desprezível"; por que ele precisou dizer isso, e o que mudaria na comparação se o ativo da opção B ainda valesse algo no fim? (O aluno deve dizer que o valor residual é um benefício da B, que reduz seu custo líquido em VP, e que o tamanho do efeito depende de quanto vale e de quando.) Hunts: tratar o ativo comprado como se desaparecesse ao fim do horizonte, ou como se o residual, por existir, decidisse a escolha sem conta.

## Fluency

**A tarefa:** a questão Q15 da lista, [matfin-lista p.6], entregue sem nenhuma resolução anterior. Enunciado completo: uma empresa de logística precisa de um galpão e estuda duas alternativas, horizonte de 15 anos = 180 meses. *Opção A, Build-to-Suit (BTS):* alugar por contrato atípico de 15 anos a R$ 80 mil/mês; ao final devolve o imóvel. *Opção B, comprar financiado:* construir o galpão por R$ 8 mi, financiados em 180 meses pela Tabela Price a 0,9% a.m.; manutenção e IPTU adicional de R$ 8 mil/mês durante toda a vida do galpão. O custo de capital da empresa é 0,8% a.m.; ignore tributos; fluxos no final de cada mês. (a) VP do custo total da Opção A. (b) Parcela mensal do financiamento e VP do custo total da Opção B (financiamento + manutenção). (c) Qual opção é mais barata em VP e qual a economia em reais. (d) Análise crítica: a análise ignora um fator econômico importante presente apenas na Opção B; qual é e como poderia mudar a decisão.

**Por que esta questão:** é a única das alocadas que junta, em um caso novo, o VP de uma série (3.3), a parcela Price (3.5), a escolha da taxa certa em cada passo (a do contrato para a parcela, a do custo de capital para descontar) e uma decisão com crítica. Não aparece nos marcos; a Q12, parecida só na ideia de comparar VPs de custos, não traz financiamento, período mensal nem valor residual.

Feita pelo aluno sozinho, digitada ou em foto do papel, com calculadora financeira ou planilha. O tutor só esclarece o enunciado (por exemplo, "fluxo no fim do mês" quer dizer série postecipada). Não diga qual taxa usar em cada etapa, não diga o sinal da conclusão e não comente o item (d).

**Passes if:**
1. Calcula o VP da Opção A com a taxa de 0,8% a.m., n = 180, obtendo ≈ R$ 7,62 milhões (aceite 7,6 a 7,62).
2. Calcula a parcela do financiamento pela taxa do **contrato** (0,9% a.m.), ≈ R$ 89.926, e desconta as parcelas e a manutenção pela taxa do **custo de capital** (0,8% a.m.), obtendo o VP da Opção B ≈ R$ 9,32 milhões (financiamento ≈ R$ 8,56 mi + manutenção ≈ R$ 0,76 mi).
3. Conclui que a Opção A é mais barata, por ≈ R$ 1,7 milhão em VP, e justifica por que essa conta compara VPs na mesma data.
4. No item (d), identifica o valor residual do galpão (a empresa é dona do ativo ao fim dos 15 anos) e explica que ele reduz o custo líquido da B; sua decisão para a conclusão só muda se o residual for grande. Para passar, basta o fator e a direção do efeito; se quantificar, o ponto de virada correto é ≈ R$ 7,16 mi no mês 180 (VP ≈ R$ 1,71 mi) e não o do gabarito.

**Doesn't pass if:** desconta as parcelas do financiamento pela taxa do contrato de 0,9% (o VP delas seria então igual aos R$ 8 mi e a conclusão sai errada); soma as parcelas sem descontar (R$ 16,2 mi só com as parcelas, ou R$ 17,6 mi com a manutenção, contra R$ 14,4 mi do aluguel); esquece a manutenção; escolhe pelo menor desembolso mensal (R$ 80 mil < R$ 89,9 mil + R$ 8 mil) sem VP; em (d) cita um fator vago ("riscos") ou um que está nos dois lados (inflação do aluguel sem contrato indexado, tributos já ignorados no enunciado); conclui em (d) que o residual de R$ 6 mi, por si, inverte a decisão sem fazer a conta.

**Expected answer:** (a) VP_A = 80.000 × [1 − 1,008⁻¹⁸⁰]/0,008 ≈ R$ 7.617.109. (b) PMT = 8.000.000 × 0,009 × 1,009¹⁸⁰/(1,009¹⁸⁰ − 1) ≈ R$ 89.925,59; VP das parcelas a 0,8% ≈ R$ 8.562.162; VP da manutenção ≈ R$ 761.711; VP_B ≈ R$ 9.323.873. (c) Opção A (BTS) mais barata, diferença ≈ R$ 1.706.764 em VP. Observação útil: como o financiamento custa 0,9% e o capital da empresa 0,8%, o VP das parcelas (R$ 8,56 mi) fica acima do valor financiado (R$ 8 mi): financiar a 0,9% é caro para quem tem custo de capital de 0,8%. (d) Valor residual do galpão: a Opção B deixa um ativo (terreno, estrutura, benfeitorias) no mês 180; o VP desse valor reduz o custo da B. Com residual de R$ 6 mi no mês 180 (VP ≈ R$ 1,43 mi, 1.429.735) a diferença cai de R$ 1,707 mi (1.706.764) para ≈ R$ 0,28 mi (0,277) e a A ainda vence; a B só vence se o residual passar de ≈ R$ 7,16 mi no mês 180 (R$ 1,707 mi × 1,008¹⁸⁰). Rotas alternativas aceitas: calcular o VP de B como (parcela + manutenção) × fator de anuidade a 0,8%; usar HP-12C ou planilha.

**Nota para o tutor: erro no gabarito, aba da Q15 (d).** A aba diz que, com um valor residual de R$ 6 mi no mês 180 (VP ≈ R$ 1,44 mi), a opção B "passa a ser mais barata em ~R$ 1,4 mi". Está errado: a diferença VP(B) − VP(A) é R$ 1,707 mi, e descontado o residual (VP ≈ R$ 1,43 mi) a B ainda é ≈ R$ 0,28 mi mais cara. A virada só ocorre com residual acima de ≈ R$ 7,16 mi no mês 180. Corrija o aluno, não o contrário, ao conferir a resposta de (d); não revele isto antes de ele ter respondido.

**Segunda tentativa** (se o aluno quiser refazer ou o julgamento pedir; dados fixos): *Frigorífico Mandacaru* precisa de um equipamento de câmara fria para 5 anos (60 meses). *Opção A, aluguel:* R$ 22 mil/mês durante 60 meses; ao final devolve o equipamento. *Opção B, comprar financiado:* equipamento de R$ 900 mil financiado pela Tabela Price em 60 meses a 1,1% a.m., mais manutenção de R$ 3 mil/mês. O custo de capital é 0,9% a.m.; ignore tributos; fluxos no final do mês. Pede (a) o VP do custo da A; (b) a parcela e o VP do custo da B; (c) a opção mais barata e a economia; (d) o fator ignorado e como poderia mudar a decisão. Mesmos critérios de aprovação.
**Expected answer (segunda tentativa):** fator de anuidade a 0,9% e 60 meses ≈ 46,2047. (a) VP_A = 22.000 × 46,2047 ≈ R$ 1.016.504. (b) PMT = 900.000 × 0,011/(1 − 1,011⁻⁶⁰) ≈ R$ 20.570,03; VP das parcelas ≈ R$ 950.432; VP da manutenção ≈ R$ 138.614; VP_B ≈ R$ 1.089.046. (c) A é mais barata, economia ≈ R$ 72.543 em VP. (d) Valor residual do equipamento no mês 60; para a B vencer o residual precisaria valer mais de ≈ R$ 124.183 no mês 60 (≈ 13,8% do preço de compra); cabe discutir se um equipamento de câmara fria usado, após 5 anos, vale isso.

## Out of scope

O conflito VPL × TIR e a TIR incremental (4.1; Q14); o custo de capital e o CAPM (4.4); as questões Q1, Q4, Q5, Q7, Q8, Q10, que pertencem às aulas 3.2 a 3.6 e a 5.7. Convexidade além da ideia (parkear); impostos de renda de renda fixa em detalhe (parkear).

## Next

Unit 4.1 — Decisões de investimento e a lei do preço único. Leave the learner with: na Q12, dois fluxos tinham o mesmo VP numa certa taxa e se invertiam em outra. Como decidir entre dois projetos quando o ranking depende da taxa, e por que a TIR sozinha não basta para escolher?
