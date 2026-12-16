---
name: lesson-2-2
description: Unit 2.2, Renda fixa no Brasil. Tesouro Direto (LTN, LFT, NTN-B, NTN-F), produtos bancários (CDB, LCI, LCA, poupança, compromissadas), FGC e o IR regressivo só como ferramenta de comparação entre produtos. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 2.2 — Renda fixa no Brasil: Tesouro Direto, bancários e o FGC

## Goal

Ao fim da unidade o aluno classifica cada título público e produto bancário pelo seu indexador, pela forma de pagamento (bullet ou cupom), pelo emissor e pelo risco que carrega; sabe dizer o que o FGC cobre e o que não cobre; e compara produtos com tributação diferente (LCI/LCA isentas × CDB e Tesouro sujeitos ao IR regressivo) convertendo tudo para a mesma base (o "gross-up"), decidindo com prazo, liquidez e limite do FGC na mão. A unidade é prática: o aluno já sabe o que é título, indexador e cupom (2.1) e juros compostos e taxa over/252 (F1); aqui ele aprende o cardápio brasileiro e a decidir dentro dele.

Fluency: yes — uma tarefa de transferência (escolha e alocação entre produtos), julgada no fim.

## Sources

- [orama pp.4-25] — eBook de renda fixa da Órama (2014): primário para os produtos bancários e privados, a tabela-resumo (p.24) e a tabela regressiva (p.25). Datado: veja os erratos abaixo.
- [tesouro pp.11-20] — slides do Tesouro Nacional (nov/2013): primário para as quatro famílias de título público (p.16 fluxos, p.18 características, p.19 tributação). Os preços e taxas das pp.17 e 36-40 são fotografias de 2013: servem de forma, não de número.
- [tesouro pp.22-26] — "o que altera o preço": só como aviso de que o preço oscila antes do vencimento (mecanismo fica para 2.3 e 2.5).
- [produtos pp.4-6] — slides curtos: títulos públicos (p.4), tabela regressiva (p.5), emissões bancárias e FGC (p.6).
- [ps pp.10-13] — material de estudo da ITA Finance, em português: marcação na curva × a mercado (p.10), Tesouro Prefixado/Selic/IPCA+ e títulos bancários, FGC (pp.11-12), cupom e juros compostos (p.13).
- [cpa10 pp.72-79] — apostila da CPA-10: LCI e CRI (pp.72-74), CDB (pp.74-75), títulos públicos (pp.77-78), poupança (pp.78-79), compromissadas e IR em renda fixa (p.79). As questões da CPA-10 (pp.81-104) são da prática P1: não use.

Páginas não lidas como imagem; nenhuma exigiu leitura visual. Os extratos das pp.29-30 do [tesouro] (extrato do investidor) e a p.80 do [cpa10] não têm texto e não são necessários.

## Background for the tutor

**A espinha.** Parta do que o aluno já tem de 2.1: um título é um fluxo de caixa com indexador (pré, Selic/CDI, IPCA), forma de pagamento (bullet ou cupom) e emissor. A aula preenche o cardápio brasileiro com esse esqueleto e só depois chega ao tema novo e difícil, que é comparar produtos com tributação e garantias diferentes. Ordem sugerida: (1) o Tesouro, porque é o caso limpo: emissor soberano, sem FGC, quatro títulos que são as quatro combinações (pré/pós × bullet/cupom); (2) os bancários, onde o emissor passa a importar e aparecem FGC e isenção; (3) o FGC com precisão, porque é onde o aluno mais erra; (4) o IR e o gross-up; (5) uma decisão integrada.

**Tesouro: a matriz.** Faça o aluno preencher a tabela antes de você dar os nomes. [tesouro p.18], [tesouro p.16] e [cpa10 p.78]:

- LTN: prefixada, zero cupom (bullet); paga R$ 1.000 no vencimento, e o preço de compra é o valor presente desse R$ 1.000 [tesouro p.23].
- NTN-F: prefixada, com cupom semestral.
- LFT: pós-fixada, Selic, bullet; é o título público menos volátil [orama p.20]. O valor de face é corrigido pela Selic desde a base histórica, por isso o PU da LFT é da ordem de R$ 5 mil a R$ 16 mil e não R$ 1.000 [tesouro p.17], [ps p.11].
- NTN-B Principal: IPCA + juro real, bullet. NTN-B: IPCA + juro real, com cupom semestral [produtos p.4].

Nomes comerciais atuais *(fora do material, vigentes em dez/2026 até onde sei; confirmar no site do Tesouro Direto)*: Tesouro Prefixado (LTN), Tesouro Prefixado com Juros Semestrais (NTN-F), Tesouro Selic (LFT), Tesouro IPCA+ (NTN-B Principal), Tesouro IPCA+ com Juros Semestrais (NTN-B). Os slides de 2013 só usam as siglas; o [ps p.11] já usa os nomes comerciais. Mencione também, como *(fora do material)*, o Tesouro RendA+ (2023, NTN-B Principal com renda mensal por 20 anos a partir de uma data escolhida, voltado à aposentadoria) e o Tesouro Educa+ (2024, mesma ideia para custear educação): são NTN-B Principal com desenho de fluxo diferente, não uma quinta família. Cupons *(fora do material)*: NTN-F paga 10% a.a. de cupom, em parcelas semestrais; NTN-B, 6% a.a. de juro real, também semestrais (a taxa de compra pode diferir do cupom, e o preço ajusta).

O Tesouro Selic é indexado só à Selic e negocia com um pequeno ágio ou deságio [ps p.11]: um deságio vem de taxa positiva. O Tesouro IPCA+ rende (1+IPCA)ⁿ·(1+juros)ⁿ, "melhor que" (1+IPCA+juros)ⁿ [ps p.11]; é a mesma equação de Fisher que o aluno viu na F1: peça que ele diga por que o produto é maior que a soma.

**Quando cada título faz sentido, e o que pode dar errado.** [tesouro p.18]: prefixado para quem espera juros cair; IPCA+ para proteger o poder de compra e para prazos longos (vencimentos até 2050); Selic para baixa volatilidade e liquidez. A armadilha pedagógica é "prefixado dá a taxa contratada": só se segurado até o vencimento. Antes disso o preço é o valor presente à taxa de mercado do dia, e sobe quando a taxa cai, desce quando sobe, mais forte nos prazos longos [orama p.8], [orama p.19], [tesouro p.26], [ps p.10]. Aqui o aluno só precisa saber a direção e que o risco é de mercado, não de crédito. O cálculo do PU é de 2.3, o conceito de duration e a marcação de 2.5: se ele perguntar por que uma NTN-B longa "perde dinheiro" quando o IPCA está alto, estacione (2.5). O [tesouro p.23] mostra PU = 1000/(1+taxa)^(DU/252): com 9,15% a.a. e 905 du, a conta dá R$ 730,21, não os R$ 735,29 do slide; o slide está levemente errado, e o número exato é assunto de 2.3.

Contraste de risco, que o aluno precisa ter nítido [orama p.24]: o título público é risco de crédito baixíssimo (soberano, "taxa livre de risco" local, normalmente a Selic [ps p.10]) com risco de mercado médio/alto nos prefixados e IPCA+ longos e nulo na LFT; os bancários têm risco de crédito baixo/médio *mitigado por FGC* e quase nenhum risco de mercado porque raramente são marcados a mercado [ps p.12].

**Bancários.** O investidor empresta ao banco, que repassa mais caro [produtos p.6]; a lógica de captação já apareceu em 2.1. Cada produto, com o que é preciso saber:

- CDB: captação geral do banco, pré ou pós, a liquidez e o prazo são definidos pelo emissor (diária, carência, só no vencimento) [orama p.13], [cpa10 pp.74-75]. IR regressivo. Não pode ser indexado ao câmbio, só via swap [cpa10 p.75].
- LCI/LCA: lastreadas em crédito imobiliário (com hipoteca ou alienação fiduciária) ou do agronegócio; isentas de IR para pessoa física; cobertas pelo FGC; em geral ligadas ao CDI [orama pp.14-15], [cpa10 p.73]. A isenção é o incentivo do governo a setores que quer financiar: o banco capta barato e financia o setor a taxa menor [ps p.12]. Por isso a LCI paga menos (em % do CDI) que o CDB do mesmo banco, e a comparação certa é líquida.
- Poupança: regra de 2012: com Selic meta ≤ 8,5% a.a., 70% da Selic + TR; acima, 0,5% a.m. + TR [orama p.11], [cpa10 p.78]. Em dez/2026 a Selic está bem acima de 8,5% *(fora do material)*, portanto vale 0,5% a.m. + TR (cerca de 6,2% a.a. + TR). Isenta de IR para pessoa física, coberta pelo FGC, rende cheio só no aniversário mensal [orama p.12].
- Letra Financeira (LF): captação de mais longo prazo do banco, **sem** FGC, com IR regressivo, liquidez no vencimento [produtos p.6].
- Compromissada: o vendedor vende o título com compromisso de recomprá-lo em data e preço previamente fixados; o comprador, o inverso [cpa10 p.79]. É uma operação de curto prazo lastreada em título (em geral público), com taxa pré ou pós. Deixe claro que é a forma de o banco financiar sua posição e de o BC enxugar ou injetar liquidez (liga com a macro de 1.3). *(a nuance de que o investidor pessoa física costuma encontrá-la embutida em "CDB com liquidez diária" ou em fundos é fora do material)*.
- CRI/debêntures aparecem em [orama pp.16-17] e [cpa10 pp.72-77] como comparação: CRI isento de IR para PF mas **sem** FGC e de risco maior; debêntures sem FGC. Aprofundar é 2.6.

**FGC, com precisão.** O material diz: cobre principal e rendimento até R$ 250 mil por CPF **e por instituição** emissora [orama pp.13-14], e o teto global de R$ 1 milhão por CPF [ps p.12]; [produtos p.6] diz "por CPF/CNPJ e por conglomerado financeiro". Fixe: (a) o limite é por CPF e por conglomerado (dois bancos do mesmo grupo contam como um) — e não por produto: CDB + LCI + poupança no mesmo banco dividem os mesmos R$ 250 mil; (b) cobre principal **mais** juros acumulados até o evento, então um CDB que começou em R$ 250 mil e rendeu já passou do teto; (c) existe um teto global por CPF, R$ 1 milhão em janelas de 4 anos *(fora do material: o [ps p.12] diz "renovado após 2 anos"; o correto é 4 anos pela regra do CMN que conheço)*; (d) **não** cobre debêntures, CRI/CRA, LF, fundos de investimento, ações [orama p.26], [cpa10 p.74], [produtos p.6]; (e) não cobre o Tesouro, que tem risco soberano, não é seguro privado. [produtos p.6] chama o FGC de "apólice de seguro privada": a analogia serve, e quebra no seguinte ponto: o FGC é financiado pelos próprios bancos, e o limite de R$ 250 mil vale também em crise sistêmica, não ilimitadamente. O limite de R$ 250 mil é fixado por resolução do CMN e já foi alterado no passado *(fora do material; confirmar se o valor ainda é R$ 250 mil)*.

**IR regressivo, só como ferramenta de comparação.** Tabela [orama p.25], [produtos p.5], [cpa10 p.79]: 22,5% até 180 dias; 20% de 181 a 360; 17,5% de 361 a 720; 15% acima de 720. Incide sobre o rendimento (não sobre o principal), no resgate, vencimento ou cupom, e quem recolhe é a instituição pagadora; no Tesouro o IR só aparece na venda, no vencimento ou em cada cupom [tesouro p.19]. IOF só abaixo de 30 dias [orama p.13]. No cupom semestral o prazo conta da compra, então os primeiros cupons pagam alíquota maior [orama p.19]. Come-cotas e a tabela detalhada ficam para 6.3 (o [tesouro p.20] já antecipa o come-cotas dos fundos: ignore aqui).

O gross-up é o coração da comparação: um produto isento rendendo r (em % do CDI) equivale a um tributado cujo rendimento bruto é r/(1−t), onde t é a alíquota do prazo. Derive com o exemplo da Órama [orama p.15]: LCI/LCA a 90% do CDI com prazo de 180 dias (alíquota 22,5%) equivalem a um CDB de 90/0,775 ≈ 116% do CDI, "difícil de achar no mercado". Os pontos que ensinam: a vantagem da isenção encolhe com o prazo (t cai de 22,5% para 15%, e o gross-up do mesmo 90% cai de 116% para ≈ 106%), então a LCI é mais forte no curto prazo; e é exatamente por isso que a regra de bolso "LCI sempre vence" é falsa. A aproximação em "% do CDI" tem um erro pequeno (o ganho não é linear na % do CDI por causa dos juros compostos): vale para diferenças acima de uns 2% relativos; abaixo disso, mande o aluno compor. O [orama p.7] também aproxima "90% do CDI de 10% por meio ano = 4,5%"; o valor composto é um pouco menor (≈ 4,4%): trivial, mas é um bom momento para lembrar que "% do CDI" se aplica à taxa diária.

**Prazos de LCI/LCA** *(fora do material)*: o [orama p.15] diz que os prazos giram entre 90 e 360 dias; em 2024 o CMN apertou os prazos mínimos de vencimento dessas letras, para além de poucos meses (confirmar o valor vigente). Consequência prática: resgatar uma LCI antes do vencimento é raro, e o investidor deve tratá-la como dinheiro preso. Há também discussão recorrente no Brasil sobre tributar LCI/LCA; quem analisa hoje precisa checar a regra em vigor *(fora do material)*.

**Misconceptions, com a forma de revelar cada uma:**
1. "Prefixado rende a taxa que contratei de qualquer jeito." Pergunte o que acontece se vender no meio do caminho depois que a taxa de mercado subiu (é o *Prediction* do milestone 1).
2. "Tesouro Selic não pode perder", ou o oposto, "Tesouro é arriscado porque o preço varia." Separe risco de crédito de risco de mercado: peça os dois riscos de um prefixado longo e de uma LFT.
3. "O FGC cobre R$ 250 mil por produto" ou "por banco, qualquer coisa que eu compre nele", incluindo debênture do banco. Surface com o caso do milestone 3 (várias linhas no mesmo grupo, uma delas sem cobertura).
4. "LCI/LCA são sempre melhores porque são isentas." Peça a conta para dois prazos.
5. Gross-up errado: somar 22,5 pontos a 90, ou multiplicar em vez de dividir. Quem faz 90 + 22,5% chega a 112,5; o correto é 116.
6. "Poupança é melhor porque é isenta." Com Selic alta, a conta depende de 0,5% a.m. + TR contra o líquido de um CDB a 100% do CDI: peça ao aluno que estime.
7. Confundir "liquidez diária" de um CDB (emissor recompra) com o mercado secundário do Tesouro (venda a preço de mercado, sujeita a oscilação).

**Errata e armadilhas do material.**
- [produtos p.6] diz que a poupança tem "Tabela Regressiva do IR": está errado, ela é isenta para PF [orama p.12], [cpa10 p.79]. Também a lista de [cpa10 p.79] inclui "Cadernetas de Poupança" entre os tributados e na frase seguinte as isenta: vale a isenção.
- [ps p.12] fala em renovar o teto do FGC "após 2 anos": o prazo correto é de 4 anos *(fora do material)*.
- [tesouro pp.11-12]: "liquidez semanal" e custódia de 0,3% a.a. são de 2013; hoje a venda é diária *(fora do material)* e a taxa da B3 caiu para 0,20% a.a., com isenção para Tesouro Selic até certo valor *(fora do material, confirmar)*.
- [orama p.20] escreve "LTF" onde quer dizer LFT, e a Órama (2014) trata a LFT como "risco zero": é a leitura de crédito soberano, não de preço (a LFT tem marcação, minúscula).
- [orama p.24]: tabela de 2014; poupança "0,5% + TR" é a regra para Selic acima de 8,5%. A seção do CRI do [cpa10 p.73] diz que só CRI com valor nominal mínimo de R$ 300 mil poderia ser oferta pública: regra antiga, não use.
- Os preços e as taxas de 2013 ([tesouro p.17]) e os números de investidores ([tesouro pp.36-40]) são só ilustração.

## Milestones

`node .claude/scripts/course.js milestone 2.2 <id>`:

- `matriz-do-tesouro`: o aluno monta, sem consulta, a matriz LTN/NTN-F/LFT/NTN-B/NTN-B Principal × (indexador, bullet ou cupom), liga cada uma ao nome comercial, e sabe que o Tesouro não tem FGC porque o risco de crédito é soberano. *Prediction, before:* "Você comprou um prefixado de três anos a 12% ao ano. Algumas semanas depois a taxa de mercado para o mesmo vencimento sobe para 14%. Se você precisasse vender hoje, o preço sobe, cai ou fica igual? E se segurar até o fim?" Hunts: a crença de que a taxa contratada vale em qualquer data de saída. Depois, peça um *Concept*: "para uma LFT, a mesma subida de juros também derruba o preço? por quê?" (separando risco de mercado de risco de crédito, e estacionando o mecanismo para 2.5).
- `produtos-bancarios`: o aluno diz, para CDB, LCI, LCA, poupança, LF e compromissada, quem emite, o que dá lastro ou garantia, como o produto remunera e quando se pode sair. *Concept, after:* "Por que o mesmo banco paga 90% do CDI numa LCI e mais numa CDB, e o que o investidor está trocando?" Hunts: a leitura de que isenção é "presente", sem entender que é o incentivo setorial que baixa o custo de captação, e a troca implícita por prazo e liquidez.
- `fgc`: o aluno enuncia o que o FGC cobre e o que não cobre, e aplica os três critérios (por CPF, por conglomerado, principal mais juros). *Application:* "Um investidor tem R$ 180 mil em CDB e R$ 120 mil em LCI do mesmo conglomerado, R$ 200 mil em debêntures de uma empresa e R$ 100 mil na poupança de outro banco. Quanto está protegido e por quê?" Hunts: o limite por produto, a cobertura de debêntures, ignorar o conglomerado.
- `ir-e-gross-up`: o aluno deriva o gross-up r/(1−t) a partir da tabela regressiva, reproduz o 90% de LCI ≈ 116% de CDB da Órama e explica como a vantagem da isenção muda com o prazo. *Concept, after:* "Se a vantagem da LCI existe por causa do IR, o que acontece com ela quando o prazo passa de 2 anos? e quando é de 4 meses?" Hunts: o raciocínio de que a isenção é uma vantagem fixa, e o erro de somar a alíquota ao percentual do CDI.
- `decisao-integrada`: o aluno propõe produto e justificativa para perfis diferentes cruzando prazo, liquidez, indexador, FGC e IR, sem fórmula fixa. *Application:* "Três pessoas: uma quer a reserva de emergência (sem prazo, acesso rápido), outra tem uma meta daqui a 6 anos corrigida pelo poder de compra, a terceira vive de renda e quer fluxo semestral. O que sugere a cada uma, e o que pode dar errado em cada caso?" Hunts: escolher só pelo maior número ("o mais rentável"), esquecendo liquidez, risco de preço antes do vencimento e limite do FGC.

## Fluency

A tarefa, para o tutor entregar sem alterações: **Marina tem R$ 400 mil que não vai usar por 420 dias corridos (cerca de 290 dias úteis). O CDI está em 14% ao ano e fica constante. Ela olha quatro opções: CDB do Banco Alfa a 110% do CDI; LCI do Banco Beta a 88% do CDI; LCA do Banco Gama a 94% do CDI; e Tesouro Selic, que rende 100% do CDI (ignore a taxa de custódia). Os três bancos pertencem a conglomerados diferentes. (a) Compare as quatro opções em rendimento líquido em % do CDI, expresse a LCI e a LCA no equivalente em CDB bruto (gross-up) e diga a ordem. (b) Ela quer manter todo o dinheiro coberto pelo FGC durante todo o prazo, **incluindo o juro acumulado**. Como você distribui os R$ 400 mil entre as opções para maximizar o líquido sem sair do FGC? Calcule os valores. (c) Marina descobre que o Banco Gama e o Banco Alfa pertencem ao mesmo conglomerado. Refaça a alocação da parte (b) e explique o que mudou.**

Feita sozinha pelo aluno, digitada ou em foto de contas à mão ou planilha. O tutor pode esclarecer o enunciado e a convenção (dias úteis, % do CDI aplicado à taxa diária, aproximação linear em % do CDI para o ranking), mas não dá a tabela do IR resolvida, nem a fórmula do gross-up, nem sugere qual produto ganha. Se o aluno pedir, o tutor mostra a tabela regressiva da unidade (já ensinada) mas não indica a faixa de 420 dias.

**Passes if:**
1. Aplica a alíquota correta do prazo (17,5% para 361 a 720 dias) a CDB, Tesouro Selic e (isenta) LCI/LCA, e chega ao líquido em % do CDI: CDB ≈ 90,75%, LCI 88%, LCA 94%, Tesouro Selic ≈ 82,5%. Mostra o gross-up como r/(1−t): LCI ≈ 106,7% e LCA ≈ 113,9% do CDI em CDB equivalente.
2. Conclui a ordem LCA > CDB > LCI > Tesouro Selic e a justifica pela conta, não por regra de bolso ("isento ganha").
3. Na alocação, respeita o limite de R$ 250 mil por conglomerado, reconhece que o juro acumulado conta contra o limite (então o principal na LCA precisa ficar abaixo de R$ 250 mil), coloca o máximo no melhor produto sob esse teto (LCA, em torno de R$ 215 mil de principal) e o resto no segundo melhor (CDB), checando que o CDB também termina sob o teto.
4. Na parte (c), reconhece que LCA e CDB passam a dividir um único teto de R$ 250 mil (principal mais juros), mantém o máximo na LCA, e manda o excedente para o próximo melhor produto sob outro conglomerado (a LCI Beta), não para o CDB.

**Doesn't pass if:** compara os percentuais brutos (110 > 94 > 88) sem descontar IR; soma 17,5 pontos ao percentual em vez de dividir por (1−t); responde "LCA e LCI porque são isentas" sem conta; na parte (c), ignora que o limite é por conglomerado e mantém LCA e CDB somando mais de R$ 250 mil; distribui R$ 250 mil nominais em um banco sem ver que o juro estoura o FGC; coloca o Tesouro Selic no FGC; ou chega aos números certos por cópia do enunciado sem mostrar a conta.

**Expected answer:**
(a) Faixa: 420 dias corridos → 17,5%. Líquido em % do CDI: CDB 110·(1−0,175) = 90,75; LCI 88; LCA 94; Tesouro Selic 100·0,825 = 82,5. Gross-up (equivalente em CDB): LCI 88/0,825 ≈ 106,7%; LCA 94/0,825 ≈ 113,9%; o CDB tem 110%, o Tesouro Selic tem 100%. Ordem: LCA (94) > CDB (90,75) > LCI (88) > Tesouro Selic (82,5). Conferência com a composição exata em 290 du e CDI de 14%: líquidos de ≈ 15,2% (LCA), 14,9% (CDB), 14,2% (LCI), 13,5% (Tesouro Selic): a mesma ordem; a aproximação linear não muda a ordem.
(b) Fator bruto da LCA em 290 du ≈ 1,152 (15,2%) → o principal máximo sob R$ 250 mil no vencimento é 250/1,152 ≈ R$ 217 mil; qualquer valor até cerca de R$ 215-217 mil é aceito (ex.: R$ 215 mil). O restante, cerca de R$ 185 mil, vai ao CDB (fator bruto ≈ 1,180 → ≈ R$ 218 mil no vencimento, abaixo de R$ 250 mil). Rotas alternativas aceitas: usar o CDB e a LCA em proporções diferentes que respeitem os dois tetos, desde que a LCA tenha o máximo permitido; deixar de lado o Tesouro Selic e a LCI (a LCI só entraria se faltasse espaço, e não falta). Observação válida: o Tesouro Selic não usa FGC e poderia absorver o excedente de qualquer teto, mas rende menos.
(c) O limite de R$ 250 mil passa a valer para LCA Gama e CDB Alfa juntos. A LCA continua com o máximo (≈ R$ 217 mil de principal, que chega a R$ 250 mil no vencimento), e o CDB não cabe mais sob o FGC; os ≈ R$ 183 mil restantes vão para a LCI Beta (fator bruto ≈ 1,142 → ≈ R$ 209 mil, sob o teto), o terceiro da ordem, em vez do CDB. O Tesouro Selic seria a alternativa fora do FGC, mas rende menos.

Segunda tentativa: mantenha o formato (três ou quatro produtos, um prazo na faixa de 361 a 720 dias, depois uma variação no agrupamento dos bancos e um limite do FGC), mas com taxas, valor e prazo que o tutor resolve antes. Escolha taxas em que a ordem pela conta linear e pela conta exata seja a mesma, com folga de pelo menos 2% relativos.

## Out of scope

Cálculo do PU, YTM, spot e forward: 2.3. Marcação a mercado como mecanismo, duration e por que uma NTN-B longa "perde dinheiro": 2.5 (aqui, só a direção). Debêntures, CRI/CRA e crédito privado em profundidade: 2.6. Tabela regressiva em detalhe, come-cotas, IR sobre fundos e renda variável: 6.3. Fundos de renda fixa (as pp.21-23 do [orama]) e ações (cpa10 pp.67-72): outras unidades. Estacione perguntas sobre "qual investir agora" (é recomendação de investimento, não conteúdo da aula).

## Next

Unit 2.3 — Preço e taxa: yield to maturity, spot e forward. Leave the learner with: "o Tesouro Prefixado de 3 anos tem preço, e a taxa de 12% foi contratada em cima desse preço; se o preço de hoje é um valor presente, como se calcula o preço exato, e que taxa é essa taxa de 12%?".
