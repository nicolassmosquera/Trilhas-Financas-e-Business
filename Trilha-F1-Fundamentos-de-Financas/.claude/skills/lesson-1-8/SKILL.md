---
name: lesson-1-8
description: Unit 1.8, Análise por índices. Para que servem os índices, rentabilidade (margens, ROA, ROE) e a decomposição DuPont, giro e liquidez, alavancagem (dívida/PL, cobertura de juros) e a leitura dos índices da 3M. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 1.8 — Análise por índices

## Goal

Ao fim da unidade o aluno, com o balanço e a DRE de uma empresa, calcula os índices de rentabilidade, giro, liquidez e alavancagem sabendo o que cada numerador e denominador representa, decompõe o ROE pela identidade DuPont (margem líquida × giro do ativo × alavancagem financeira) e usa a decomposição para dizer de onde vem a diferença de rentabilidade entre duas empresas ou entre dois anos. Sabe também que o índice não responde, só pergunta: lê uma tabela de índices (a da 3M) e formula as perguntas que ela levanta.

Fluency: yes — um caso novo com duas empresas do mesmo setor, comparadas por índices e pela DuPont.

## Sources

- [w4-1 pp.1-9] — slides do Wharton: primária. Uso dos índices e seus abusos (pp.1-2), ROE (p.3), ROE = ROA × alavancagem (pp.4-5), ROA = margem × giro (p.6), ROA "desalavancado" (pp.7-8), DuPont completa (p.9). Notação e definições vêm daqui.
- [w4-5 pp.1-8] — printout do Morningstar com os índices da 3M, 2003-2012 e TTM. Margens: p.1; giro do ativo, ROA, alavancagem financeira, ROE, ROIC e cobertura de juros: p.2; liquidez corrente e seca, alavancagem e dívida/PL: p.7; dias de vendas a receber, dias de estoque e giros: p.8. As pp.3-6 repetem cabeçalhos e traduzem outras abas (crescimento, fluxo de caixa). Cuidado: OCR ruidoso ('uso' = USD, '49 .1' = 49,1; "3 .~" nas linhas de ativo fixo é ilegível).
- [berk pp.68-76] — seção 2.6, outro ângulo: margens (pp.68-69), liquidez (p.70), giros e dias (p.71), cobertura e dívida/PL (pp.72-74), retornos (pp.75-76). [berk p.77] — identidade DuPont (eq. 2.23) e exemplo 2.8 (Walmart × Target), que o tutor pode usar na aula.
- [fi pp.174-207] — Financial Intelligence, Parte 5: só apoio de linguagem ("índices dão perguntas melhores", DSO e o caso Sunbeam, pp.174-177). Não ensine dali; a 2.7 retoma os indicadores para decisão.
- [3m-2012 pp.1-132] — o relatório anual da 3M; só se o aluno quiser conferir de onde vêm os números do Morningstar. Não é necessário para a aula.

Nenhuma página precisou de leitura visual. Os extracts de w4-1 e berk pp.68-77 estão coerentes.

## Background for the tutor

**A espinha.** A aula parte de uma ideia e a constrói em camadas. (1) Um número absoluto não diz nada: "um lucro de 10 milhões é bom?" depende do investimento necessário [w4-1 p.3]. O índice relaciona dois números e permite comparar com um referencial: a própria empresa ao longo do tempo (série temporal) ou outras empresas do setor (corte transversal) [w4-1 p.1]. (2) O ROE é a pergunta do acionista: quanto lucro a empresa gerou para cada real de capital dele. (3) A DuPont abre o ROE em três alavancas, cada uma com uma pergunta de gestão. (4) Giro e liquidez são índices de balanço-contra-DRE e de balanço; (5) alavancagem fecha a ponte, pois explica a terceira alavanca da DuPont e o risco que ela traz. (6) A 3M é a prática de leitura. Conduza o aluno a *descobrir* a DuPont por multiplicação e cancelamento dos termos, não a recebê-la pronta.

**Definições exatas (Wharton, w4-1).** ROE = Lucro líquido / PL médio [w4-1 p.3]; ROA = Lucro líquido / Ativo médio [w4-1 p.4]; alavancagem financeira = Ativo médio / PL médio, "diferente de muitos índices de alavancagem, como dívida/PL" [w4-1 p.4]; ROS (return on sales, margem líquida) = Lucro líquido / Vendas; giro do ativo (ATO) = Vendas / Ativo médio [w4-1 p.6]; ROE = (LL/Vendas) × (Vendas/Ativo) × (Ativo/PL) = lucratividade × eficiência × alavancagem [w4-1 p.9]. A média usa os saldos do início e do fim do ano, porque o lucro é um fluxo do ano e o saldo, uma foto; o Berk simplifica com saldo final e avisa em nota que a média também vale [berk pp.75-76]. Sempre diga qual convenção está usando e use a mesma nas duas empresas.

**Derivar a DuPont.** Pergunta de abertura: duas empresas ganham 10 milhões; uma investiu 50, a outra 200. Qual é melhor? Daí o ROE. Depois o exemplo do slide [w4-1 p.5]: acionistas põem 100, o banco empresta 100, compram-se 200 de ativos que geram 10 de lucro; ROE 10% = ROA 5% × alavancagem 2. Monte então o contraste, com números ilustrativos: *sem dívida*, lucro 10, PL 100, ativo 100, ROA 10% e ROE 10%; *com dívida*, o mesmo lucro 10 (já depois dos juros), PL 100, ativo 200, ROA 5% e ROE 10%. O ROE é o mesmo e o ROA caiu pela metade. Pergunte: quanto o ativo adicional de 100 precisa render, depois dos juros, para a dívida aumentar o ROE? (Tutor: aqui ele rendeu só o suficiente para pagar o custo da dívida, por isso o ROE não mudou; se o lucro com dívida fosse 14, o ROE seria 14%, e se fosse 6, 6%.) Leve o aluno a ver que a dívida só ajuda o acionista se o ativo que ela financia render mais que seu custo, e que a alavancagem multiplica o lucro e o prejuízo. Depois abra o ROA em margem × giro [w4-1 p.6]: o aluno multiplica LL/Vendas por Vendas/Ativo e vê "Vendas" cancelar. Pergunte por que supermercado e joalheria podem ter o mesmo ROA com margens opostas *(fora do material, clássico)*: margem baixa e giro alto contra margem alta e giro baixo. Berk exemplo 2.8 mostra isto com números reais: Walmart margem 3,51%, giro 2,31, multiplicador 2,71, ROE 22,0%; Target margem 4,15%, giro 1,50, multiplicador 2,95, ROE ≈ 18,4%; se a Target tivesse o giro do Walmart, ROE ≈ 28,3% [berk pp.77-78]; o ROE de 18,4% da Target e o de 28,3% com o giro do Walmart são contas do tutor, a partir dos dados do exemplo, e o aluno pode refazê-las.

**Margens.** Margem bruta = lucro bruto / receita; margem operacional = resultado operacional / receita; margem líquida = LL / receita [berk pp.68-69]. A margem bruta mede o poder de vender por mais que o custo do produto; as despesas operacionais ficam entre a bruta e a operacional. Margens diferem por estratégia, não só por eficiência: Nordstrom × Walmart [berk p.69]. A margem líquida mistura eficiência com juros e imposto, por isso compará-la entre empresas com alavancagens diferentes engana [berk p.69]. Correspondência *(fora do material, nomes no padrão brasileiro)*: margem líquida = margem líquida (Marion), lucro bruto, "resultado operacional" do padrão brasileiro. Atenção: o "lucro operacional" do padrão brasileiro vem depois das despesas financeiras, então não é o EBIT dos livros em inglês (EBIT = antes do resultado financeiro). Quando um exercício usar EBIT para cobertura de juros, trate o EBIT como lucro antes de juros e imposto.

**ROA: duas definições.** O Wharton usa LL / ativo médio [w4-1 p.4] e depois nota que o LL carrega juros: mais dívida, mais juros, menos LL, então o ROA mede mal o desempenho operacional puro. Remédio: ROA com LL "desalavancado" = LL + (1 − t) × juros [w4-1 pp.7-8]; no exemplo, o LL sem dívida (195) e com dívida desalavancado (195) coincidem [w4-1 p.8]. O Berk define ROA = (LL + juros) / ativo, sem o (1 − t), e avisa que às vezes se usa a versão após imposto [berk p.76]. Em aula, use a definição simples LL/ativo médio (a da DuPont) e mostre a desalavancada como ressalva. Armadilha de nomenclatura: o ROA do Berk não é o ROA da DuPont do Wharton; o ROE × ROIC fica para a 2.7.

**Giro e liquidez.** Giro do ativo = vendas / ativo médio: quanto de venda cada real de ativo gera. Giro de estoques = CMV / estoque (usa CMV, não vendas, porque o estoque está a custo) [berk p.71]; giro de recebíveis = vendas / contas a receber [berk p.71]. Os giros podem usar o saldo final ou o saldo médio, e as fontes variam (o Berk usa o final; a P3 usa médias): declare a convenção e use a mesma nos dois lados da comparação. Dias = 365 / giro (3M: giro de estoque 4,33 → 84 dias, conferem em [w4-5 p.8]). Aqui o giro é só um índice: prazos médios (PMR, PME, PMP) e o ciclo de caixa em profundidade são da 2.5; se o aluno perguntar "e o ciclo?", estacione. Liquidez corrente = AC / PC; liquidez seca (quick) = (caixa + aplicações de curto prazo + recebíveis) / PC, que exclui o estoque porque ele pode não ser tão líquido; um aumento da liquidez corrente por acúmulo de estoque pode sinalizar dificuldade de venda [berk p.70]. Caixa / PC é o mais rigoroso. Nome no Marion *(fora do material)*: liquidez corrente, seca e imediata (disponível/PC); na seca, o Marion tira estoques (e despesas antecipadas) do AC. Limite apontado pelo Berk: os índices olham só o circulante; uma empresa que gera muito caixa pode ser líquida com índice ruim [berk p.70]. Ligue com a DFC (1.6 e 1.7) em uma frase.

**Alavancagem e cobertura.** Dívida/PL = dívida total (curto e longo prazo, incluindo a parcela corrente) / PL [berk p.72]. O Berk avisa que o PL contábil pode ser negativo e o índice sem sentido (Domino's) [berk p.73], e prefere valor de mercado, tema de corporate finance (4.5 em diante). Aqui trabalhe com valores contábeis. Dívida = empréstimos e financiamentos, não fornecedores; isso muda muito o índice, e quem usa "passivo total / PL" (padrão brasileiro: capital de terceiros) está medindo outra coisa *(fora do material)*; fixe a definição antes de comparar. Outras fontes, inclusive os slides do Wharton usados na P3, chamam de "Debt to Equity" o **passivo total / PL**: a regra que o aluno leva é perguntar sempre qual definição está em uso. As definições desta unidade não mudam. Cobertura de juros = EBIT / despesa financeira [berk pp.71-72]; referência dos credores: acima de 5× para bons tomadores, abaixo de 1,5× os bancos começam a duvidar [berk p.72]. EBITDA / juros é a variante (EBITDA e seus limites: 1.7); há também a cobertura com (lucro operacional + depreciação) / juros, próxima de EBITDA/juros. De novo: pergunte qual definição. Duas "alavancagens" para não misturar: a financeira (ativo/PL, DuPont) e a dívida/PL; ligadas, não idênticas: ativo/PL = 1 + (passivo total/PL). A alavancagem operacional (custos fixos) é da 2.2.

**Os abusos dos índices [w4-1 p.2].** Não há GAAP para a definição dos índices (use a mesma em toda comparação); o referencial errado distorce (mudança grande na empresa estraga a série temporal; estratégia, estrutura de capital e segmentos diferentes estragam o corte transversal); métodos contábeis diferentes dificultam tudo; e a administração pode manipular o índice. Fecha com "a análise de índices não dá respostas, ajuda a perguntar melhor" [w4-1 p.1]. O caso Sunbeam [fi pp.174-177] mostra um analista que calculou o DSO, achou-o enorme e foi investigar. Use só como linguagem.

**Leitura da 3M (Morningstar).** Mostre 2007 e 2012: margem líquida 16,74% → 14,86%; giro do ativo 1,06 → 0,91; alavancagem financeira 2,10 → 1,93; ROE 37,74% → 26,94%. As três alavancas caíram; o aluno deve dizer qual pesa mais (a queda do giro e da margem; a alavancagem caiu um pouco). Liquidez corrente subiu de 1,22 (2006) para 1,83 (2007) e 2,20 em 2012; a seca fica em 1,41; dívida/PL 0,28; cobertura de juros 38× (2012), isto é, a 3M tem folga e pouco risco de dívida. Dias de estoque subiram de 78 (2007) para 84 (2012) e o DSO ficou perto de 48. Em todas as perguntas, o tutor pede *hipóteses* do aluno (por que o giro caiu depois de 2008-2009? o ativo cresceu mais que a venda?) e marca as respostas do próprio tutor como *(fora do material)*: o printout dá os índices, não as causas. Se o aluno quiser verificar, as demonstrações estão no relatório anual da 3M [3m-2012 pp.1-132].

**Armadilhas do material.** (a) No Morningstar, ROE ≠ margem × giro × alavancagem exatamente: 2012: 14,86 × 0,91 × 1,93 = 26,1, mas o ROE listado é 26,94; em 2003 chega a 32,6 contra 34,63. O Morningstar usa médias de períodos diferentes e arredonda, então a identidade vale com os mesmos saldos e aproximadamente na tabela; diga ao aluno antes que ele ache que errou [w4-5 pp.1-2]. (b) A "alavancagem financeira" da Morningstar e do Wharton é ativo/PL, não dívida/PL; a tabela traz as duas (p.2 e p.7). (c) Interest coverage aparece como "-" até 2008, porque o Morningstar só tem o dado depois [w4-5 p.2]. (d) Berk usa saldo final onde o Wharton usa médio; os números do Berk e do slide não são comparáveis diretamente. (e) O "equity multiplier" do Berk é a alavancagem financeira do Wharton [berk pp.74-77].

**Equívocos para provocar.** "ROE alto = empresa boa": provoque com o exemplo de ativo = 200 e PL = 100 do slide, e pergunte o que acontece com o ROE se o lucro cair 40% ou se o lucro virar prejuízo (a alavancagem multiplica o prejuízo também). "Margem alta = mais rentável": peça ao aluno que compare Walmart e Target pelos componentes (margem, giro, alavancagem) e diga o que vê; o tutor não entrega a regra pronta. "Liquidez corrente 2 é sempre confortável": pergunte de que é feito o ativo circulante (estoque que ninguém compra?). "Giro baixo é ruim": depende do setor; o referencial é o setor [berk p.71], companhias aéreas × destilarias. "Dívida/PL baixo = baixo risco" sem olhar a cobertura. Misturar média com saldo final dentro da mesma comparação. Comparar um índice com outro definido de outra forma.

**Correspondência de termos** *(fora do material, padrão brasileiro)*: balance sheet = balanço patrimonial; income statement = DRE; net income = lucro líquido; sales/revenue = receita (líquida); cost of sales/COGS = CMV (ou CPV, CSP); gross profit = lucro bruto; operating income/EBIT ≈ resultado antes do resultado financeiro e dos tributos (o "lucro operacional" do padrão brasileiro é outro, ver acima); current assets/liabilities = ativo/passivo circulante; shareholders' equity = patrimônio líquido; accounts receivable = contas a receber/duplicatas a receber; inventory = estoques; asset turnover = giro do ativo; equity multiplier = multiplicador do PL / alavancagem financeira; interest coverage = índice de cobertura de juros.

## Milestones

`node .claude/scripts/course.js milestone 1.8 <id>`:

- `para-que-indices`: o aluno explica por que um número absoluto não basta, nomeia os dois referenciais (a própria empresa no tempo; outras empresas) e sabe que não há definição oficial de índice, então compara só com a mesma definição. *Concept, after:* "Duas empresas do mesmo setor têm lucro líquido de 10 milhões. O que você precisa saber para dizer qual é melhor, e o que pode atrapalhar a comparação?" Hunts: a crença de que o índice dá a resposta pronta e de que qualquer empresa serve de referencial.
- `rentabilidade-e-dupont`: o aluno calcula margens, ROA e ROE (com médias), deduz a DuPont multiplicando e cancelando termos e usa as três alavancas para explicar uma diferença de ROE. *Application:* com os dados do exemplo Walmart × Target [berk p.77], peça ao aluno que calcule as três alavancas de cada uma, diga qual delas explica a vantagem do Walmart e responda quanto seria o ROE da Target com o giro do Walmart. Hunts: "margem alta = rentável".
- `giro-e-liquidez`: o aluno calcula giros (ativo, estoques, recebíveis) e as liquidezes corrente e seca, diz o que cada denominador representa e por que a seca exclui o estoque. *Prediction, before:* "Uma empresa acumula estoque que não vende; o que acontece com a liquidez corrente e com a seca?" Hunts: a crença de que liquidez corrente maior é sempre melhor.
- `alavancagem`: o aluno calcula dívida/PL e cobertura de juros, distingue a alavancagem financeira da DuPont de dívida/PL e explica quando mais alavancagem eleva o ROE e quando eleva o risco. *Concept, after:* "O ROE subiu porque a empresa se endividou. Isso é boa notícia? Que índice você olharia ao lado?" Hunts: o ROE sozinho como medida de sucesso e a confusão entre as duas alavancagens.
- `leitura-3m`: o aluno lê as linhas da 3M em 2007 e 2012, decompõe a queda do ROE nas três alavancas, e termina com perguntas (não respostas) que a tabela suscita. *Application:* "Olhando 2007 e 2012, qual alavanca mais explica a queda do ROE da 3M? Que três perguntas você faria à administração?" Hunts: tratar o índice como causa, e não como sinal.

## Fluency

Dê ao aluno o caso abaixo, de duas empresas inventadas do varejo de material de construção (valores em R$ mil, ano de 20X5; as duas pagam 25% de imposto sobre o lucro antes do imposto). Ele resolve sozinho, por escrito ou numa foto dos cálculos; o tutor só esclarece o enunciado e o que cada linha significa, sem sugerir quais índices usar para chegar à conclusão nem a ordem.

DRE do ano:

| | Casa Prumo | Obra Certa |
|---|---|---|
| Receita líquida | 800 | 1.500 |
| CMV | (520) | (1.200) |
| Lucro bruto | 280 | 300 |
| Despesas operacionais | (190) | (227) |
| Resultado antes das despesas financeiras e do imposto (EBIT) | 90 | 73 |
| Despesas financeiras | (10) | (25) |
| Lucro antes do imposto | 80 | 48 |
| Imposto (25%) | (20) | (12) |
| Lucro líquido | 60 | 36 |

Balanço no fim de 20X5:

| | Casa Prumo | Obra Certa |
|---|---|---|
| Caixa | 40 | 20 |
| Contas a receber | 80 | 60 |
| Estoques | 180 | 150 |
| Ativo circulante | 300 | 230 |
| Imobilizado | 300 | 170 |
| **Ativo total** | **600** | **400** |
| Fornecedores e outras contas | 120 | 150 |
| Empréstimos de curto prazo | 30 | 50 |
| Passivo circulante | 150 | 200 |
| Empréstimos de longo prazo | 100 | 80 |
| Patrimônio líquido | 350 | 120 |
| **Passivo + PL** | **600** | **400** |

Saldos de 31/12/20X4: Casa Prumo: ativo total 560, PL 330. Obra Certa: ativo total 380, PL 110.

Pedido: (a) calcule, para cada empresa, margem bruta, margem líquida, giro do ativo, ROA, ROE (ROA e ROE com ativo e PL médios), liquidez corrente, liquidez seca, dívida/PL (dívida = empréstimos de curto e longo prazo, saldos do fim do ano) e cobertura de juros (EBIT / despesas financeiras); (b) decomponha o ROE de cada uma em margem líquida × giro do ativo × alavancagem financeira e mostre que o produto reproduz o ROE; (c) diga qual empresa é mais rentável para o acionista e explique por quê, apontando qual das três alavancas (margem, giro ou alavancagem) explica a diferença, e comente o risco que o aluno vê nos índices de liquidez e de alavancagem.

**Passes if:**
1. Calcula corretamente (tolerância de arredondamento) os índices de (a), com as médias de ativo e PL onde pedido e com as definições do enunciado.
2. Faz a DuPont de cada empresa com os três fatores e mostra que o produto reproduz o ROE calculado em (a).
3. Conclui que a Obra Certa tem o ROE maior e atribui a diferença às alavancas certas: a Casa Prumo tem a margem maior e o ROA um pouco maior; a Obra Certa compensa com giro muito maior e, sobretudo, alavancagem financeira bem maior. Não atribui a vantagem à margem.
4. Comenta o risco que acompanha o ROE da Obra Certa, apoiado em pelo menos dois índices de liquidez ou de alavancagem (por exemplo cobertura de juros e liquidez seca), e não trata o ROE alto como sinônimo de melhor empresa.

**Doesn't pass if:** só compara o lucro líquido absoluto ou a margem; chega à conclusão certa sem os cálculos; calcula o ROE com saldo final em um lado e média no outro; cita "alavancagem" como dívida/PL dentro da DuPont (a alavancagem da DuPont é ativo/PL); a decomposição não fecha com o ROE e ele não percebe; só recita as definições dos índices sem aplicá-las.

**Expected answer:** Casa Prumo: margem bruta 35,0%; margem líquida 7,5%; giro do ativo 800/580 = 1,38; ROA 60/580 = 10,3%; alavancagem 580/340 = 1,71; ROE 60/340 = 17,6%; liquidez corrente 2,00; seca (40+80)/150 = 0,80; dívida/PL 130/350 = 0,37; cobertura 9,0×. Obra Certa: margem bruta 20,0%; margem líquida 2,4%; giro 1500/390 = 3,85; ROA 36/390 = 9,2%; alavancagem 390/115 = 3,39; ROE 36/115 = 31,3%; liquidez corrente 1,15; seca (20+60)/200 = 0,40; dívida/PL 130/120 = 1,08; cobertura 73/25 = 2,9×. DuPont: 7,5% × 1,38 × 1,71 ≈ 17,6%; 2,4% × 3,85 × 3,39 ≈ 31,3%. Conclusão esperada: a Obra Certa rende mais ao acionista (31% contra 18%), mas não por margem (a Casa Prumo é maior em margem e levemente maior em ROA): a Obra Certa vende volume com margem fina (giro 2,8 vezes maior) e financia o ativo com muito menos PL (alavancagem quase o dobro), e é isso que leva o ROE. O custo é o risco: cobertura de 2,9× (perto da faixa em que bancos duvidam, 1,5×, bem abaixo dos 5× de um bom tomador) e liquidez seca de 0,40 contra 0,80; a Casa Prumo tem folga. Rotas alternativas aceitas: saldo final no lugar das médias, se usado igual nas duas empresas e declarado (as conclusões não mudam); ROA desalavancado como comentário extra. **Segunda tentativa**, se o aluno pedir: dê este par fixo de empresas inventadas de malharia (R$ mil, 20X5; imposto de 25% sobre o lucro antes do imposto), com o mesmo pedido (a), (b) e (c). *(Fora do material; contas conferidas.)*

| | Malharia Itapuã | Malharia Cedro Alto |
|---|---|---|
| Receita líquida | 1.200 | 1.000 |
| CMV | (720) | (700) |
| Lucro bruto | 480 | 300 |
| Despesas operacionais | (310) | (198) |
| EBIT | 170 | 102 |
| Despesas financeiras | (10) | (30) |
| Lucro antes do imposto | 160 | 72 |
| Imposto (25%) | (40) | (18) |
| Lucro líquido | 120 | 54 |

Balanço em 31/12/20X5: Itapuã: caixa 60, contas a receber 100, estoques 140 (AC 300), imobilizado 300, ativo 600; fornecedores 90, empréstimos de curto prazo 20 (PC 110), empréstimos de longo prazo 60, PL 430. Cedro Alto: caixa 30, contas a receber 120, estoques 200 (AC 350), imobilizado 450, ativo 800; fornecedores 170, empréstimos de curto prazo 60 (PC 230), empréstimos de longo prazo 250, PL 320. Saldos de 31/12/20X4: Itapuã: ativo 560, PL 390. Cedro Alto: ativo 760, PL 290.

Resultados esperados. Itapuã: margem bruta 40,0%; margem líquida 10,0%; giro 1200/580 = 2,07; ROA 120/580 = 20,7%; alavancagem 580/410 = 1,41; ROE 120/410 = 29,3%; liquidez corrente 2,73; seca 160/110 = 1,45; dívida/PL 80/430 = 0,19; cobertura 170/10 = 17,0×. Cedro Alto: margem bruta 30,0%; margem líquida 5,4%; giro 1000/780 = 1,28; ROA 54/780 = 6,9%; alavancagem 780/305 = 2,56; ROE 54/305 = 17,7%; liquidez corrente 1,52; seca 150/230 = 0,65; dívida/PL 310/320 = 0,97; cobertura 102/30 = 3,4×. DuPont: 10,0% × 2,07 × 1,41 ≈ 29,3%; 5,4% × 1,28 × 2,56 ≈ 17,7%. Conclusão esperada: a Itapuã tem o ROE maior por margem e giro altos, com alavancagem baixa (a Cedro Alto tem a maior alavancagem e, mesmo assim, ROE menor), e o risco dela é menor (cobertura 17× contra 3,4×; seca 1,45 contra 0,65). O ROE alto aqui não vem acompanhado de risco alto; a Cedro Alto é a que merece perguntas sobre dívida. A mesma condição de passe vale, trocando no item 3 a atribuição pelas alavancas deste par.

## Out of scope

Prazos médios (PMR, PME, PMP) e ciclo de caixa: 2.5. ROI e ROE × ROIC, que indicador usar: 2.7. Alavancagem operacional e ponto de equilíbrio: 2.2. EBITDA e DFC: 1.6 e 1.7. Leases e dívida ajustada: 1.10. Tributos e JCP: 1.9. O caso Plainview inteiro: P3. Valuation e índices de mercado (P/E, EV/EBITDA) e valor de mercado da dívida/PL: módulos 4 e 5; se o aluno perguntar, estacione numa frase.

## Next

Unit P3 — Prática — Caso Plainview. Deixe o aluno com esta pergunta: se os índices só fazem perguntas melhores, como você usaria dez índices de uma empresa desconhecida para decidir se ela está saudável, e que informação a mais você pediria?
