---
name: lesson-3-2
description: Unit 3.2, Alocar entre o ativo livre de risco e o arriscado. Aversão a risco, utilidade média-variância, CAL e índice de Sharpe, posição ótima y*, taxas de captação e aplicação diferentes, estratégia passiva e CML. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 3.2 — Alocar entre o ativo livre de risco e o arriscado

## Goal

Ao final, o aluno mede a aversão a risco com a utilidade média-variância, traça a linha de alocação de capital (CAL, *capital allocation line*) de um portfólio arriscado dado e calcula quanto aplicar nele (y*) para um investidor com aversão A, inclusive quando a taxa de captação é maior que a de aplicação. Interpreta o índice de Sharpe como inclinação da CAL e reconhece a estratégia passiva (CML) como um caso particular da CAL.

O portfólio arriscado P é sempre dado nesta unidade; como montá-lo a partir de ativos é a 3.3.

Fluência: sim — um problema novo de alocação, julgado ao final.

## Sources

- [bkm pp.196-217] — texto do capítulo 6 (Capital Allocation to Risky Assets): fonte primária; definições, notação e exemplos 6.1-6.4 vêm daqui.
- [bkm pp.217-221] — Problem Sets regulares (1-29): material de prática e de segunda tentativa. A seção "CFA Problems" (pp.220-221) pertence à P3: **não use**.
- [bkm pp.222-224] — soluções dos Concept Checks 6.1-6.7 (uso do tutor; não entregue antes de o aluno tentar).
- [bkm pp.225-229] — apêndices (paradoxo de São Petersburgo, utilidade esperada): só se o aluno perguntar por que assumimos aversão a risco.

Páginas lidas pelo redator: nenhuma visualmente. A Tabela 6.2 (p.199) está embaralhada no extract; os valores corretos estão reproduzidos abaixo (recalculados). Atenção: o extract de pp.219-220 perdeu a letra (a) do Problema 17 e o enunciado dos Problemas 20-22.

## Background for the tutor

**Espinha.** A unidade responde a "quanto do meu patrimônio devo pôr no arriscado?" em quatro passos, nesta ordem (que é a do livro, e funciona): (1) o que significa ser avesso a risco, e como transformar isso em um número, A, via utilidade; (2) o que o mercado oferece, a CAL, cuja inclinação é o Sharpe; (3) o casamento entre os dois: o y* em que a curva de indiferença tangencia a CAL; (4) duas realidades: captar custa mais que aplicar (CAL com quina) e a escolha do arriscado pode ser passiva (CML). Deixe o aluno derivar y* da condição de primeira ordem em vez de recebê-lo pronto; o aluno da ITA tem cálculo.

**Aversão a risco e utilidade.** Especulação é assumir risco considerável por um ganho proporcional, isto é, prêmio de risco positivo; apostar (*gamble*) é assumir risco sem prêmio, um *fair game* (prêmio zero) [bkm p.197]. O avesso a risco recusa *fair games* ou pior, mas não recusa posições especulativas [bkm p.197]. Utilidade: U = E(r) − ½Aσ² (Eq. 6.1), com retornos em decimais; o ½ é só convenção de escala [bkm p.198]. Um ativo sem risco tem U = taxa. A = 0 é neutro a risco, A < 0 amante do risco [bkm p.199]. O **equivalente certo** (*certainty equivalent rate*) é a taxa sem risco que dá a mesma utilidade, portanto o próprio U da carteira; o portfólio só vale a pena se U > rf [bkm pp.198-199]. Exemplo 6.1 (rf = 2%; L: E=4%, σ=5%; M: 6%, 10%; H: 10%, 20%; recalculado): A=2 → .0375, .0500, .0600 (escolhe H); A=3,5 → .0356, .0425, .0300 (escolhe M); A=5 → .0338, .0350, .0000 (escolhe M; H vale 0, abaixo dos .02 do ativo livre de risco, que por sua vez perde de L e de M) [bkm pp.198-199]. Observação *(fora do material, derivada da Tabela 6.1)*: L, M e H têm o mesmo Sharpe (2/5 = 4/10 = 8/20 = 0,4), isto é, estão sobre a mesma CAL; o que muda a escolha é só A. Boa abertura de aula.

**Curvas de indiferença.** Pontos (σ, E(r)) de mesma utilidade; intercepto = U (a taxa livre de risco equivalente). Para A = 4 e U = .02: E(r) = .02 + ½·4·σ²; em σ = 1% pede-se .0202 [bkm pp.200-202, 210-211]. Mais avesso = curva mais íngreme e mais alta no mesmo σ (Tabela 6.5, Fig. 6.6); a preferência aponta para noroeste; critério média-variância: A domina B se E(rA) ≥ E(rB) e σA ≤ σB com pelo menos uma estrita [bkm p.200].

**Portfólio completo e CAL.** O arriscado P (E(rP) = 10%, σP = 22%) e o ativo livre F (rf = 2%) são o exemplo corrido do capítulo. Mover riqueza entre P e F não muda as proporções dentro de P: P é tratado como um único ativo [bkm pp.203-204]. Com fração y em P: E(rC) = rf + y[E(rP) − rf] (6.3), σC = yσP (6.4); logo E(rC) = rf + S·σC, uma reta (a CAL) de inclinação S = [E(rP) − rf]/σP = 8/22 ≈ 0,36 (6.5, 6.6) [bkm pp.205-207]. Pausa para pergunta: por que σC é linear em y? (σ de uma constante vezes uma variável; sem correlação nenhuma a descrever, pois F não varia.) y > 1 é alavancagem (Exemplo 6.3: y = 1,4, E = 13,2%, σ = 30,8%, S = 0,36 de novo) [bkm p.207]. O Sharpe é o mesmo em todo ponto da CAL (CC 6.4, solução [bkm pp.222-223]); logo reduzir y para "baixar o risco" não piora a relação retorno-risco, só desloca a posição na reta.

**O ativo livre de risco.** Em termos nominais e para o horizonte curto, letras do Tesouro (T-bills) e fundos de mercado monetário; em termos reais, só um título indexado de vencimento igual ao horizonte, e mesmo ele tem risco de taxa de juros real [bkm p.205]. *(Fora do material, para o contexto brasileiro:)* o análogo é o Tesouro Selic / CDI de curto prazo; o Tesouro IPCA+ é livre de risco real só se mantido ao vencimento que casa com o horizonte. Sinalize isso como tradução do tutor, não do livro.

**Posição ótima.** max_y U = rf + y[E(rP) − rf] − ½Ay²σP². Derivada: E(rP) − rf − yAσP² = 0 ⇒ **y\* = [E(rP) − rf]/(AσP²)** (6.7) [bkm p.210]. Proporcional ao prêmio, inversamente proporcional a A e à variância. Exemplo 6.4: A = 4 ⇒ y* = .08/(4·.0484) = 0,41 (exato .4132), E(rC) = 5,28%, σC = 9,02%, prêmio 3,28%, 3,28/9,02 = 0,36 [bkm p.210]. A Tabela 6.4 (p.209) mostra U em função de y, com pico em y ≈ 0,4 e U ≈ .0365; Fig. 6.5. Geometria: a curva de indiferença mais alta que ainda toca a CAL é tangente a ela; escolha de y* = inclinação da curva (aversão) contra inclinação da CAL (Sharpe) [bkm p.212]. Conferência útil para o aluno: o Sharpe do portfólio ótimo continua 0,36, e a utilidade ótima (equivalente certo) é .0365, acima dos 2% do ativo livre. Para A = 3, y* = 0,55 [bkm p.223]. Corte entre aplicar e captar: y* = 1 quando A = prêmio/σ² = 1,65 (CC 6.6b) [bkm p.223]; A menor que isso implica y* > 1.

**Taxas diferentes.** Instituições privadas não captam a rf; com rB = 4% > rf = 2% a inclinação é 8/22 = 0,36 para y ≤ 1 e 6/22 = 0,27 para y > 1: a CAL tem uma quina em P [bkm p.208]. Se E(rP) vai a 12%, as inclinações viram 10/22 e 8/22 (CC 6.5) [bkm p.223]. Investidores que já aplicam (y* ≤ 1 com a taxa rf) não são afetados por rB; os mais tolerantes ao risco, que captariam, são afetados e captam menos: A = 1,1 passa de y = 1,50 (rB = 2%) a 1,13 (rB = 4%) [bkm pp.223-224]. Nota sobre corretoras: compra a margem, limite de 50%, chamadas de margem [bkm p.208 e nota 5].

**Estratégia passiva e CML.** Passiva = nenhuma análise de títulos, direta ou delegada; o arriscado é um índice amplo ponderado por valor de mercado e o ativo livre é o T-bill/monetário. A CAL resultante chama-se CML (*capital market line*) [bkm pp.214-215]. Razões: custo muito menor e *free rider* (se muitos ativos bem informados deixam os preços quase justos, o índice não é inferior à média dos ativos ativos) [bkm p.215]. Tabela 6.7: 1927-2021, prêmio 8,87%, σ = 20,25%, Sharpe 0,44; por subperíodos o Sharpe varia de 0,33 a 0,76: humildade com estimativas históricas [bkm pp.214-215]. Cálculo do A implícito: y* = 0,693 (parcela de patrimônio em arriscados) ⇒ A = .0887/(.693 × .2025²) ≈ 3,12, dentro do intervalo de estudos (2 a 4); é uma conta especulativa, pois assume que o investidor médio usa a média histórica como expectativa [bkm p.216]. CC 6.7: mais caixa com as mesmas expectativas só se explica por mais aversão (ou expectativas diferentes) [bkm pp.222, 224].

**Concepções erradas a caçar.**
1. "Reduzir o risco reduz o Sharpe" ou "alavancar melhora o Sharpe": ambos falsos na mesma taxa; sobre a CAL o Sharpe é constante. Surfaceie perguntando: um portfólio 50/50 de P e F tem Sharpe maior ou menor que P?
2. Confundir A com y ou com o Sharpe: A é preferência do investidor, S é oportunidade do mercado. Pergunta: dois investidores com A diferentes na mesma CAL têm Sharpe diferente no portfólio ótimo?
3. Esquecer decimais: com U = E − ½Aσ², σ = 22 (em %) quebra a conta. Peça U com os dois formatos e veja o resultado absurdo [bkm p.198, nota 1].
4. Achar que y* > 1 é impossível ou "erro". Só exige poder captar.
5. Usar σ no denominador de y* em vez de σ²; peça a unidade do resultado (y é adimensional).
6. Achar que um risco-avesso nunca investe em arriscado: o prêmio positivo compensa; só *fair game* é rejeitado [bkm p.197].
7. "Mais aversão = curva mais baixa/plana": é mais íngreme (CC 6.2) [bkm p.202].

**Analogias.** O ajuste "retorno menos penalidade pelo risco" lembra o desconto de um fluxo por um spread: o aluno de F1 reconhece o equivalente certo como "taxa sem risco que me deixa indiferente". A CAL como "cardápio de misturas": o mercado vende a mistura; o aluno escolhe o ponto pela sua preferência. Limite: o cardápio só tem um prato (P); misturar P com F nunca melhora o Sharpe, só a diluição.

**Erratas e armadilhas do livro.** Tabela 6.2 embaralhada no extract; valores no parágrafo do Exemplo 6.1 acima. Na p.209 o texto escreve E(rC) = .02 + y(.10 − .08); o correto é .02 + y(.10 − .02). Em "Key equations" (p.217) aparece E(rC) = yE(rC) + (1−y)rf; o correto é yE(rP) + (1−y)rf. O texto diz que a utilidade máxima ocorre em y = .41; a Tabela 6.4 (passo 0,1) mostra o máximo na linha y = .4 (U = .0365), o .41 vem da fórmula. O livro usa a mesma letra S para inclinação da CAL e Sharpe. A solução do CC 6.1 usa A = 4 e A = 2 (U = −.03 e .06 [bkm p.222]).

**Prática extra do livro (apenas para segunda tentativa ou reforço):** Problem Sets regulares 1-12 (conceito, curvas de indiferença, utilidade) e 13-19, 21-29 (CAL, y*, taxas diferentes, CML) [bkm pp.217-220]. Use-os depois do aluno tentar; os Problemas 20-22 estão truncados no extract.

## Milestones

`node .claude/scripts/course.js milestone 3.2 <id>`:

- `aversao-e-utilidade`: o aluno calcula U = E(r) − ½Aσ² e o equivalente certo, e decide entre o ativo livre e um portfólio arriscado conforme A. *Concept, after:* com rf = 2%, o portfólio H da Tabela 6.1 (E = 10%, σ = 20%) é escolhido por quem tem A = 2 e rejeitado por quem tem A = 5; peça o equivalente certo dos dois e a razão intuitiva (o que a penalidade ½Aσ² faz). Hunts: confundir aversão a risco com recusar qualquer risco; esquecer que um *fair game* é recusado mas um prêmio positivo pode ser aceito.
- `cal-e-sharpe`: o aluno constrói E(rC) e σC para qualquer y, vê que é uma reta de inclinação S e que S é constante ao longo dela. *Prediction, before:* com P (E = 10%, σ = 22%, rf = 2%), se você coloca metade do patrimônio em P e metade em F, o Sharpe da carteira será maior, menor ou igual ao de P? Hunts: a crença de que diluir com caixa piora (ou melhora) a relação retorno-risco.
- `posicao-otima`: o aluno deriva y* maximizando U, interpreta cada fator da fórmula e acha o ponto de tangência. *Application:* para P (10%, 22%, rf 2%) e um investidor com A = 3, pergunte y*, E(rC), σC e o que muda quando a volatilidade do mercado dobra (σ² quadruplica). Hunts: usar σ em vez de σ²; achar que A altera o Sharpe; esquecer que y é uma fração do patrimônio total.
- `taxas-diferentes`: o aluno desenha a CAL com quina, diz qual inclinação vale em cada trecho e quem é afetado pela taxa de captação. *Concept, after:* com rf = 2% e rB = 4%, quem não é afetado por rB e por quê? Hunts: usar a taxa errada no prêmio; achar que todos captam.
- `estrategia-passiva-cml`: o aluno liga o índice amplo e a CML ao arcabouço, recupera o A implícito (≈ 3,12) e discute por que o Sharpe histórico é impreciso. Hunts: tratar a média histórica de 1927-2021 como previsão exata; achar que passivo é "sem estratégia".

## Fluency

Dê ao aluno, sem ajuda na solução (o tutor só esclarece o enunciado e confere unidades), este problema, que é novo:

> Um fundo de ações X (o portfólio arriscado dado) tem retorno esperado de 17% a.a. e desvio-padrão de 20% a.a. O ativo livre de risco rende rf = 10% a.a. (pense em Tesouro Selic/CDI de curto prazo, *fora do material*) e o investidor só consegue captar a rB = 12% a.a.
> (a) Qual a inclinação da CAL em cada trecho (y ≤ 1 e y > 1)?
> (b) Para um investidor com A = 4, qual y*? Dê E(rC), σC, a utilidade e o equivalente certo da carteira ótima.
> (c) Para um investidor com A = 1,5, qual a posição ótima? Justifique e confira por utilidade.

Feito por escrito no chat (digitado) ou em foto de contas à mão. Não dê a fórmula nem diga qual trecho se aplica; se o aluno travar, o tutor pode perguntar "qual é a utilidade em cada trecho da CAL?".

**Passes if:**
1. (a) dá 0,35 (7/20) para y ≤ 1 e 0,25 (5/20) para y > 1, justificando que a inclinação é o prêmio sobre a taxa relevante dividido por σ.
2. (b) obtém y* = 0,07/(4 × 0,04) = 0,4375, E(rC) = 13,06%, σC = 8,75%, U = .1153 (equivalente certo 11,53%, acima dos 10% do ativo livre), com decimais corretos e a unidade de y* percebida como fração do patrimônio.
3. (c) testa os dois trechos: com rf, y = .07/(1,5 × .04) = 1,167 > 1 (incoerente, pois acima de 1 vale rB); com rB, y = .05/(1,5 × .04) = 0,833 < 1 (incoerente); conclui y* = 1 (todo o patrimônio em X, sem captar nem aplicar), E = 17%, σ = 20%, U = .14, e verifica por utilidade (por exemplo, U(1,167) ≈ .1375 e U(0,833) ≈ .1375, ambas abaixo de .14, ou um argumento gráfico equivalente de tangência na quina).

**Doesn't pass if:** acerta (a) e (b) mas em (c) aplica y* = 1,167 com a taxa sem risco, sem notar que acima de 1 a taxa relevante é rB; dá 0,833 sem checar o outro trecho; trabalha com σ em % e σ² incoerente; confunde o Sharpe da carteira ótima com o de X (os dois são 0,35 em (b), e a carteira em (c) coincide com X); recita a fórmula sem substituir ou sem a verificação em (c).

**Expected answer:** (a) 0,35 e 0,25. (b) y* = 0,4375; E(rC) = 10% + 0,4375 × 7% = 13,0625%; σC = 8,75%; U = 0,130625 − ½ × 4 × 0,0875² = 0,11531 (equivalente certo ≈ 11,53%). (c) Candidatos: 1,167 (rf) e 0,833 (rB); nenhum é coerente com seu trecho, então o ótimo está na quina: y* = 1; U = 0,17 − ½ × 1,5 × 0,04 = 0,14. Rotas alternativas aceitas: comparar as utilidades em y = 0,833, 1 e 1,167 numericamente, ou argumentar que a inclinação da curva de indiferença em P fica entre as inclinações 0,35 e 0,25 da CAL. Valores conferidos por script.

Segunda tentativa: mantenha a estrutura (duas inclinações, um investidor interior, um investidor na quina) com outros números, escolhidos pelo tutor e conferidos antes (a quina exige y(rf) > 1 e y(rB) < 1, isto é, A entre (E − rB)/σ² e (E − rf)/σ²); ou use os Problem Sets 19, 24 ou 29 de [bkm pp.219-220].

## Out of scope

Como montar P a partir de ativos, covariância e fronteira eficiente (3.3); CAPM e SML (3.5); modelos de índice e beta (3.4); VaR/expected shortfall além da menção; o apêndice de utilidade esperada só se perguntado. A seção CFA Problems é da P3. Estacione perguntas sobre "qual é o portfólio arriscado ótimo" para a 3.3.

## Next

Unit 3.3 — Diversificação eficiente. Leve a pergunta: aqui P veio dado; se você mistura duas ações, o risco da carteira é a média dos riscos? Por que um fundo diversificado pode ter Sharpe maior que qualquer ação dentro dele?
