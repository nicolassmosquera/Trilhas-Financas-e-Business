---
name: lesson-2-4
description: Unit 2.4, A estrutura a termo dos juros. Teorias da curva (expectativas, preferência por liquidez, segmentação e habitat), inclinação e formas, curva DI e curva de NTN-B, inflação implícita. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 2.4 — A estrutura a termo dos juros

## Goal

Ao final, o aluno lê uma curva de juros como um conjunto de taxas forward e decide o que ela diz e o que não diz. Dada uma curva, ele (i) classifica a forma e liga a inclinação às forwards, (ii) distingue o que cada teoria (expectativas, preferência por liquidez, segmentação/habitat) prevê para a mesma curva e por que uma curva ascendente não prova expectativa de alta, (iii) lê as curvas DI e de NTN-B no contexto brasileiro e (iv) calcula a inflação implícita (breakeven) entre o pré e a NTN-B e diz o que ela contém além de expectativa de inflação.

Fluência: sim — uma tarefa de transferência julgada no fim.

## Sources

- [bkm pp.510-537] — primário: cap. 15 do BKM. A notação da unidade vem daqui (y_n, f_n, r_n; E(r_n); prêmio de liquidez). pp.517-519 forwards e incerteza; pp.519-524 as três teorias; pp.524-527 interpretação da curva (real × inflação); pp.527-529 forward como contrato; pp.530-537 resumo e problemas.
- [fab pp.218-247] — Fabozzi, cap. 8: formas e inclinação da curva (pp.219-222), curva swap/LIBOR como curva de mercado (pp.226-229), teorias com suas falhas (pp.229-237: expectativas puras, preferência por liquidez, habitat preferido). Só essas partes; volatilidade de juros (pp.240-247) fica para 2.5.
- [hull pp.108-136] — Hull (PT): taxas forward e a ideia de "média" em capitalização contínua (pp.118-119); teorias e o exemplo do banco com depósitos curtos e hipotecas longas (pp.128-130), que dá a intuição *concreta* da preferência por liquidez. Contratos a termo, duration e convexidade do capítulo ficam em outras unidades.
- [macro-ap pp.6-7] — slides da ITA Finance: formato da ETTJ e leitura da curva pré brasileira (ponta curta, "ventre", ponta longa). Os números são de uma data específica; use como exemplo de leitura, não como dado atual.

Nenhuma página precisa de leitura visual; o texto dos extratos estava coerente. Os gráficos (Figura 15.4 do BKM, exhibits do Fabozzi, gráficos dos slides) não vêm no texto: descreva-os ou desenhe com o aluno.

## Background for the tutor

**O que o aluno já traz.** Da 2.3 ele calcula yield, taxa spot e forward e faz bootstrapping; não reensine a conta. Da 1.3 ele leu a curva DI intuitivamente como "expectativa de Selic". Esta unidade pergunta: *o quanto essa leitura é justificada?* A espinha: a curva é um vetor de taxas spot; cada spot é uma média das forwards; a forward é a taxa de *equilíbrio* (break-even); a questão das teorias é o que está dentro da forward além de expectativa; depois aplicamos ao Brasil (DI, NTN-B) e à inflação implícita, que é uma forward/spot *real × nominal*.

**1. Curva, média e inclinação.** Defina com o aluno (derive, não recite): 1 + y_n = [(1+r_1)(1+f_2)...(1+f_n)]^(1/n) [bkm p.524, eq. 15.7]. Consequência que o aluno deve descobrir: a curva sobe em n se e somente se a forward f_{n+1} > y_n (a nova nota que sobe a média da turma) [bkm pp.524-525, Exemplo 15.6, Concept Check 15.8]. A inclinação é uma *comparação de forwards com spots*, não a "taxa futura". Formas [fab pp.219-220]: normal/positiva, plana, invertida/negativa, com "corcova" (humped); inclinação = spread entre dois vértices (30a-2a, ou 10a-2a; não há convenção única). No Brasil: vértices usuais são o curto (até 1 ano), o "ventre" e o longo [macro-ap p.7]; o spread 1a×3a ou 2a×5a... é uma escolha de quem fala, diga qual. Deslocamentos: paralelo, twist (achatamento/inclinação) e butterfly [fab pp.221-222]; aqui só nomeie; o efeito em preços é da 2.5.

**2. Teoria das expectativas.** Enunciado [bkm p.520]: a forward é a expectativa consensual da taxa curta futura, f_2 = E(r_2), prêmio de liquidez zero. Implicação: curva ascendente = o mercado espera alta dos juros curtos; descendente = queda; plana = constância [fab p.230]. É o modelo que dá sentido à leitura "DI = expectativa de Selic". Falha qualitativa [fab p.231]: ignora risco — de preço (vender título longo antes do vencimento) e de reinvestimento (rolar curtos). Duas leituras da forward [fab p.236]: taxa de *travamento* (lock-in) e "ponto de indiferença"; empiricamente as forwards são preditores fracos, mas servem para decidir: se minha expectativa é menor que a forward, travo a taxa agora. Isso é o uso correto: a forward diz *o quanto minha expectativa precisa diferir da do mercado* para eu preferir uma estratégia.

**3. Preferência por liquidez.** A ponte é o exemplo numérico do BKM [pp.518-519, Exemplo 15.5]: r_1 = 5%, E(r_2) = 6% → zero de 2 anos valeria 898,47; mas o investidor de horizonte curto carrega risco de preço, e só aceita o título se o preço cair a 881,83 (retorno esperado 7% contra 5% livre de risco). Então y_2 = 6,49% e f_2 = 8% > E(r_2) = 6%; prêmio de liquidez = f − E(r) = 2 p.p. [bkm p.519; fórmula-chave p.530]. Contra-caso (p.520): investidor de horizonte longo exige E(r_2) > f_2, prêmio negativo. A teoria da preferência por liquidez *aposta* que os investidores de horizonte curto dominam (e emissores preferem prazos longos para travar custo, Concept Check 15.7), logo prêmio positivo e crescente com o prazo [bkm p.521; fab p.236]. Consequência essencial: com E(r) constante em 5% e prêmio de 1%, y_2 = 5,5% e a curva *sobe sem que ninguém espere alta* [bkm pp.521-522, Fig. 15.4A]. Os painéis B-D mostram combinações (juros esperados caindo e prêmio crescente ainda dá curva ascendente; esperados em queda com prêmio constante dá corcova) [bkm p.523]. Intuição bancária [hull pp.128-130]: depositantes preferem 1 ano, tomadores preferem 5 anos; para o banco casar prazos precisa pagar mais nos prazos longos — o prêmio nasce do descasamento. Limite da teoria [bkm p.526]: não dá para estimar o prêmio de modo confiável nem supor que seja constante; por isso "forward − prêmio típico = expectativa" tem pouco valor prático.

**4. Segmentação e habitat.** Segmentação [bkm pp.523-524; hull p.128]: mercados de prazos distintos, cada um com seu equilíbrio. É menos aceita, mas há restrições reais (fundos de caixa só compram curto). Habitat preferido [fab p.237]: um meio-termo; instituições têm horizontes ditados pelo passivo, mas migram de prazo se pagas, e o prêmio pode ser positivo *ou negativo* e não crescente com o prazo; qualquer forma é possível. Quadro de comparação para o aluno montar: o que cada teoria diz que há dentro da forward e que formas a curva pode ter. *(fora do material)* No Brasil, o exemplo canônico de habitat é a demanda de fundos de previdência por NTN-B longas (casam passivo atuarial indexado à inflação), o que tende a comprimir o juro real longo; apresente como hipótese de mercado conhecida, não como teorema.

**5. Interpretar sem se enganar.** Nominal ≈ real + inflação [bkm p.527]. Uma mesma curva ascendente tem ao menos quatro histórias: expectativa de alta da Selic; prêmio de prazo (liquidez); expectativa de inflação maior; prêmio de risco fiscal/país. Curvas invertidas costumam preceder queda de juros e recessão (BKM cita 1980-81 e a exceção de 2020 [bkm pp.526-527]) — mas é associação, não lei; no Brasil, a inversão no curto tem uma causa mais imediata: Selic alta (contracionista) com expectativa de cortes [macro-ap p.7].

**6. Brasil: curva DI e curva de NTN-B.** *(parte conceitual fora do material; o slide dá o formato)* A curva DI (taxas pré dos contratos de DI futuro, em % a.a., base 252 dias úteis, composição exponencial) é a curva spot-pré de referência: cada vértice é o CDI médio esperado até o vencimento mais prêmio. É análoga à curva swap/LIBOR do Fabozzi [fab pp.226-229] — uma curva de mercado "interbancária", não do Tesouro. A curva pré do Tesouro (LTN/NTN-F) fica acima ou abaixo da DI conforme o prêmio de risco soberano e a liquidez. A curva de NTN-B é a curva de juros *reais* (IPCA + cupom, o "cupom de IPCA"): título pago em VNA corrigido pelo IPCA, com cupons semestrais; como é título com cupom, a curva real vem de spots (ANBIMA divulga as ETTJ pré e IPCA diariamente; use o Tesouro Direto e a B3 como fonte de verificação). Aqui a curva é *taxa*; o contrato de DI1 (PU, ajuste) é da 4.4. O slide de macro dá a leitura de formato: ponta curta ~14,5% (Selic contracionista), ventre 2-3 anos ~13,3% (precifica alívio, Selic caminhando a 12,5%), ponta longa ~13,9% (prêmio de risco fiscal e externo) [macro-ap p.7]. Conta de verificação (aproximada, os vértices do slide são faixas, não pontos): a forward de 1 a 3 anos entre 14,5% e 13,3% é ≈ 12,7%, coerente com os 12,5% de Selic que o slide menciona — e a forward de 3 a 5 anos entre 13,3% e 13,9% é ≈ 14,8%: ali já não é "expectativa de Selic", é prêmio. Boa pergunta para o aluno separar os dois. Fatores de formato [macro-ap p.6]: prêmio de liquidez, incerteza/risco fiscal, recessões.

**7. Inflação implícita.** Fisher exato: 1 + nominal = (1 + real)(1 + inflação) [bkm p.527]. Inflação implícita para um prazo n: (1 + pré_n)/(1 + real_n) − 1, com pré (DI ou NTN-F/LTN zero) e real (NTN-B zero, taxa de cupom de IPCA) do *mesmo prazo*. Mesma lógica do BKM com TIPS: o spread entre forward nominal e real é uma "forward de inflação" [bkm p.521, Words from the Street]. Exemplo de uma linha (para o aluno derivar): pré a 10% e NTN-B a IPCA + 5% dão 1,10/1,05 − 1 = 4,76%, e não 5%. Cuidados: (a) é um *breakeven*: igual à expectativa só sem prêmios; contém prêmio de risco de inflação e diferenças de liquidez entre NTN-B (menos líquida) e pré; (b) compare títulos de mesmo prazo/duration — NTN-B paga cupom, o pré (LTN) não; use zeros; (c) indexação com defasagem do IPCA; (d) o prêmio fiscal entra no pré mas pode não entrar igual no real. Interpretação operacional: se acho que a inflação média será menor que a implícita, o pré é melhor que a NTN-B (e vice-versa), mesma lógica "minha expectativa × break-even" da forward.

**Equívocos a caçar (com a pergunta que os expõe).**
1. "Curva ascendente = mercado espera alta de juros." Pergunta: se r_1 = 5% e todos esperam 5% para sempre, e há prêmio de 1% na forward, que curva você vê? (y_2 = 5,5%; y_3 ≈ 5,67%.) Só vale sob expectativas puras.
2. "Forward = previsão." Pergunta: o BKM diz que f_2 > E(r_2) se domina o horizonte curto; então quem está errado, a forward ou a expectativa? Nenhum: dizem coisas diferentes (break-even × valor esperado).
3. "Curva invertida = recessão garantida" ou "inversão = juros vão cair com certeza". Peça o que mais pode inverter a curva (Selic alta com credibilidade, prêmio de curto negativo).
4. "Inflação implícita = inflação esperada." Peça: o que acontece com a implícita se o aluno de repente exige mais prêmio para carregar inflação? (sobe, sem que a expectativa mude.)
5. "Curva DI = curva do governo / Selic de 5 anos." Peça a diferença entre DI, Selic meta e NTN-F.
6. Confundir *nível* e *forma*: um deslocamento paralelo não muda a inclinação; sobe a curva toda ≠ ficou mais inclinada.
7. Segmentação × habitat tratadas como a mesma coisa: em segmentação não existe arbitragem entre prazos; em habitat existe, mas com preço.
8. Taxa "média" em Hull: a soma/média das forwards é exata só com capitalização contínua [hull p.118]; com composição anual (BKM) é média *geométrica* (eq. 15.7). Não use a média aritmética no cálculo.

**Analogias.** Média da turma e nova nota (BKM p.525): quando a média sobe, a nota que entra é maior que a média — funciona; quebra porque notas não se acumulam geometricamente. O depositante que prefere 1 ano e o tomador que prefere 5 (Hull) para o prêmio de liquidez; quebra porque o prêmio do BKM vem de risco de preço, não só de flexibilidade. Para o aluno de engenharia: spot como valor médio e forward como derivada discreta da curva de custo acumulado y_n·n — a forward é o "custo marginal" do prazo adicional; quebra porque há risco e prêmios.

**Erros e armadilhas do material.** O BKM é de dados dos EUA e de taxas anuais (composição anual), o Hull usa capitalização contínua e "taxa zero", o Fabozzi fala em spot rate e forward rate sem fixar símbolo único; confira a notação antes de citar fórmulas entre fontes (BKM y_n, f_n, r_n; Hull taxa zero). Os exemplos do BKM (1,2,3 anos: 5%, 6%, 6,5% ...) usam forwards em taxas efetivas. No Fabozzi o "liquidity preference" tem a nuance de que o prêmio *cresce com o prazo*, o que o habitat nega [fab p.236-237]. No extrato do BKM p.510 a frase sobre Treasuries de mid-2021 com "around .4%" parece truncada; não a use como dado. O slide de macro mistura vértices ("ponta curta até 1 ano", "ventre 2 a 3 anos") com um gráfico que o texto não traz: peça ao aluno os números atuais da curva ANBIMA/DI para qualquer dado numérico, não confie nos do slide como atuais.

**O que é seu (fora do material).** Convenções brasileiras da curva DI (base 252, composição exponencial), o "cupom de IPCA", a curva swap como análoga à DI, a demanda de previdência por NTN-B longa e as ressalvas sobre o breakeven vêm do conhecimento do builder (política `moderate`): sinalize-as.

## Milestones

`node .claude/scripts/course.js milestone 2.4 <id>`:

- `inclinacao-e-formas`: o aluno nomeia as formas da curva, define inclinação como spread entre vértices, e sabe que y_n é a média geométrica das forwards, de modo que a curva sobe em n se e somente se f_{n+1} > y_n. *Concept, after:* dada uma curva com spot de 3 anos em 7% e uma forward do ano 4 de 7%, o que acontece com o spot de 4 anos? E se a forward for de 8%? Hunts: a confusão entre inclinação e "taxa futura", e entre nível e forma.
- `teoria-das-expectativas`: o aluno enuncia f_n = E(r_n) como hipótese, extrai a leitura de que a curva ascendente anuncia alta dos juros curtos, e aponta a falha (risco de preço e de reinvestimento) e o bom uso da forward como break-even. *Application:* o aluno tem uma expectativa de Selic média para os próximos dois anos abaixo da forward correspondente: o que faz e por quê? Hunts: forward tratada como previsão em vez de ponto de indiferença.
- `preferencia-por-liquidez-e-habitat`: o aluno mostra, com o exemplo de r_1 = 5% e E(r) constante, que uma curva ascendente não exige expectativa de alta (prêmio de liquidez f − E(r)), e compara segmentação e habitat. *Prediction, before:* se todos esperam juro curto constante em 5% para sempre e os investidores são de horizonte curto, qual é a forma da curva? Hunts: a crença de que curva ascendente sempre significa expectativa de alta.
- `curvas-di-e-ntnb`: o aluno diz o que são a curva DI (pré, base 252) e a curva de NTN-B (juros reais), separa expectativa de prêmio ao ler a curva brasileira (curto contracionista, ventre com alívio, longo com prêmio fiscal) e sabe onde achá-las hoje. *Concept, after:* com os vértices do slide (14,5% e 13,3%), o que a forward implícita diz, e o que a diferença entre a forward do longo e a Selic esperada sugere? Hunts: tomar o DI longo como "Selic esperada" pura.
- `inflacao-implicita`: o aluno calcula a inflação implícita (1+pré)/(1+real) − 1 em um prazo, explica por que não é 5% quando pré = 10% e real = 5%, e lista o que ela contém além de expectativa (prêmio de risco de inflação, liquidez, defasagem). *Concept, after:* se o prêmio de inflação sobe e a expectativa não mudou, o que acontece com a implícita e com a escolha entre pré e NTN-B? Hunts: breakeven = inflação esperada; subtrair em vez de dividir.

## Fluency

Dê ao aluno o caso abaixo (use exatamente estes números; é um caso novo, não o da aula).

Curvas zero (taxas efetivas, a.a.) em um dia hipotético:

| Prazo | Pré (DI), % a.a. | NTN-B (juro real), % a.a. |
|---|---|---|
| 2 anos | 13,40 | 7,80 |
| 4 anos | 13,60 | 7,70 |

Um gestor diz: "a curva pré é ascendente entre 2 e 4 anos, logo o mercado espera que a Selic suba, e a inflação implícita de 4 anos é a inflação que o mercado espera para o período". Tarefa: (a) calcule a inflação implícita (breakeven) em 2 e em 4 anos; (b) calcule a forward pré e a forward real entre o ano 2 e o ano 4 (em % a.a.) e, com elas, a inflação implícita *forward* nesse intervalo; (c) avalie as duas afirmações do gestor: dado um prêmio de liquidez de 0,8 p.p. embutido na forward pré do intervalo, e um prêmio de risco de inflação de 0,5 p.p. embutido na inflação implícita forward, diga o que o mercado de fato "espera" (taxa curta média e inflação média no intervalo) e se cada afirmação do gestor se sustenta.

Feita pelo aluno sozinho, por texto ou foto de contas à mão (calculadora e planilha permitidas). O tutor pode lembrar fórmulas já ensinadas (forward, Fisher), mas não deve combiná-las nem dizer qual aplicar em cada passo, nem comentar a resposta parcial antes da entrega.

**Passes if:**
1. Calcula as duas inflações implícitas dividindo (1+pré)/(1+real) − 1: ≈ 5,19% (2 anos) e ≈ 5,48% (4 anos).
2. Obtém as forwards no intervalo 2→4 por composição, não por média simples: pré ≈ 13,80% a.a., real ≈ 7,60% a.a., e a implícita forward por razão, (1,1380/1,0760) − 1 ≈ 5,76% a.a. (aceita aproximações de 0,05 p.p.).
3. Subtrai o prêmio de liquidez da forward para obter a taxa curta média esperada (≈ 13,0% a.a., abaixo dos 13,4% do spot de 2 anos) e conclui que a leitura "o mercado espera alta" não se sustenta: sob preferência por liquidez a curva ascendente é compatível com juros curtos esperados em queda.
4. Diz que a inflação implícita é um breakeven que contém prêmio: com prêmio de 0,5 p.p. a inflação esperada no intervalo fica em ≈ 5,2-5,3% (subtração aproximada ou divisão por 1,005), e não 5,76%; e sabe que, em expectativas puras, a afirmação do gestor sobre a Selic seria válida, então distingue as duas teorias.

**Doesn't pass if:** subtrai pré − real em vez de dividir sem notar a diferença; faz média aritmética das taxas em vez de composição; copia a conclusão do gestor ("sobe, então o mercado espera alta") sem a ressalva do prêmio; cita "prêmio de liquidez" mas não o aplica ao número; calcula só uma das inflações implícitas; chega à resposta sem mostrar as contas (não dá para verificar).

**Expected answer:** (a) 1,134/1,078 − 1 = 5,19% (2a); 1,136/1,077 − 1 = 5,48% (4a). (b) f_pré = (1,136⁴/1,134²)^(1/2) − 1 = 13,80%; f_real = (1,077⁴/1,078²)^(1/2) − 1 = 7,60%; breakeven forward = 1,1380/1,0760 − 1 = 5,76%. (c) Pré: E(taxa curta média) = f − prêmio = 13,80 − 0,8 = 13,0% a.a., abaixo dos 13,4% do spot de 2 anos — a curva sobe porque a forward é maior que o spot, mas a forward embute prêmio, logo a Selic média esperada *pode cair*. Inflação: 5,76% é breakeven; retirando o prêmio de 0,5 p.p., ≈ 5,23% (ou ≈ 5,26% por subtração simples), abaixo do que o gestor diz. A rota por spots (taxa média esperada de curto até 4 anos) também é aceita se explicada. Resposta que mostra só números sem interpretar a parte (c) não passa.

Para uma segunda tentativa, escolha outro problema do cap. 15 do BKM (problemas 9, 10 ou 11 [bkm pp.531-532]) e peça só a parte de teoria da curva, ou monte um novo caso brasileiro com outros vértices, mantendo o mesmo padrão de três partes (breakeven, forward composta, crítica com prêmio).

## Out of scope

Mecânica de spot/forward e bootstrapping (2.3); duration, convexidade, marcação a mercado e efeito de deslocamentos da curva no preço (2.5); contrato de DI1, PU e ajuste, FRAs e futuros de taxa (4.4 e módulo 4); modelos paramétricos (Nelson-Siegel, Svensson) e volatilidade de juros: reconheça, não derive. Estacione perguntas sobre "qual o preço do DI futuro" e "como se imuniza uma carteira" (4.4, 2.5).

## Next

Unit 2.5 — Risco de juros: duration, convexidade e marcação a mercado. Deixe o aluno com: se a curva se desloca 1 p.p. em paralelo, o preço de um título de 2 anos e o de um de 10 anos mudam igual? Qual dos dois a curva e o prêmio de prazo "pagam" mais por carregar?
