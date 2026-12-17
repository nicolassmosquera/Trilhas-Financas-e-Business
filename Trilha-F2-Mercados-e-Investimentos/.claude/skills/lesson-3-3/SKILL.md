---
name: lesson-3-3
description: Unit 3.3, Diversificação eficiente. Risco sistemático e diversificável, carteira de dois ativos (covariância, correlação, variância), carteira de variância mínima, fronteira eficiente de Markowitz, carteira ótima de risco (tangente) com o ativo livre de risco e a propriedade de separação. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 3.3 — Diversificação eficiente

## Goal

Ao final, o aluno calcula retorno esperado e desvio-padrão de uma carteira de dois ativos de risco a partir de covariância ou correlação, explica por que o risco da carteira não é a média dos riscos, encontra a carteira de variância mínima e a carteira ótima de risco (a tangente, de maior Sharpe) com o ativo livre de risco, e explica por que a mesma carteira de risco serve a investidores com aversões a risco diferentes (separação). Também distingue risco diversificável de risco sistemático e sabe dizer o que a fronteira eficiente é e o que não é.

Fluência: sim — uma tarefa de transferência julgada no fim.

## Sources

- [bkm pp.231-233] — 7.1 e início de 7.2: diversificação e risco (Figuras 7.1 e 7.2, risco sistemático × único) e retorno/variância da carteira de dois ativos (Eqs. 7.1-7.3, Tabela 7.1). Primary.
- [bkm pp.234-239] — matriz de covariância com bordas (Tab. 7.2, Ex. 7.1), correlação (Eqs. 7.6-7.12), Exemplo 7.2, Tabela 7.3 (σ para ρ = −1, 0, 0,30, 1 e carteira de variância mínima), conjunto de oportunidades (Fig. 7.5). Primary.
- [bkm pp.240-243] — 7.3: carteira ótima de risco com dois ativos e T-bills (Eq. 7.13, Exemplos 7.3 e 7.4). Primary.
- [bkm pp.245-251] — 7.4: modelo de Markowitz, fronteira de variância mínima × fronteira eficiente, restrições (venda a descoberto), separação (Figs. 7.10-7.13), Concept Checks 7.4, ruído nas estimativas (p.250). Primary.
- [bkm pp.251-253] — "The Power of Diversification": carteira igualmente ponderada, variância = média das variâncias/n + média das covariâncias. Primary.
- [bkm p.258] — resumo com todas as fórmulas; [bkm pp.258-260] Problem Sets 1-19 e 22-27 (os problemas regulares são desta unidade; a seção CFA Problems NÃO é: é da P3, nunca usar).
- [bkm pp.272-278] — Apêndice B, revisão de estatísticas (covariância, correlação, variância da carteira), se o aluno travar na estatística.
- [bkm pp.267-271] — Apêndice A, Solver para a fronteira com muitos ativos; só se o aluno pedir.
- [berk pp.385-393] — Berk 11.1-11.3: a mesma teoria com outra notação (x_i, R_i), covariância/correlação (p.387-388), variância de carteira de duas ações (p.391), grande carteira (pp.392-393, Eq. 11.12). Alternativo, bom para a intuição de covariância.
- [berk pp.396-403] — 11.4: carteiras eficientes com duas ações, efeito da correlação, venda a descoberto, Figs. 11.3-11.7.
- [berk pp.404-408] — 11.5: poupança/empréstimo livre de risco e a carteira tangente. A partir de 11.6 (p.408 em diante: beta e retorno exigido, CAPM) é da 3.5.
- Problemas de fim de capítulo do Berk sobre 11.1-11.5 pertencem a esta unidade (podem servir à segunda tentativa); os de 11.6 em diante, não.

Nenhuma página precisou ser lida visualmente. Traços do extract do BKM: tabelas 7.3 e 7.2 saem achatadas (os valores acima foram conferidos por script). Notação: o BKM escreve w_D, w_E, Cov(r_D, r_E), σ em %; o Berk escreve x_i, R_i, SD(R). Na Tabela 7.1 do BKM a covariância é 72 (em %², ou seja 0,0072), e o BKM usa retornos em % nas Eqs. 7.2-7.13 mas em decimais na Eq. 7.14 (nota 6, p.243).

## Background for the tutor

**A espinha.** O aluno chega da 3.2 sabendo que dada uma carteira de risco P, a CAL tem inclinação S = (E(r_P) − r_f)/σ_P e que y* = (E(r_P) − r_f)/(Aσ_P²). Lá, P era um dado. Esta aula responde de onde P vem. A ordem que recomendo, e que difere um pouco do livro: (1) abra com a pergunta de intuição, "o que acontece com o risco ao pôr mais ações na carteira?", e deixe o aluno separar riscos que se cancelam dos que não se cancelam; (2) derive a variância de dois ativos e descubra que o termo cruzado é onde mora a diversificação; (3) com a correlação, varra ρ de 1 a −1 e veja a curva do conjunto de oportunidades se curvar; (4) variância mínima; (5) a fronteira com muitos ativos (qualitativamente) e o corte da metade de baixo; (6) junte o ativo livre de risco, tangente, e separação. Isso reutiliza o que a 3.2 já deu (CAL e Sharpe): a carteira tangente é só "a CAL mais inclinada".

**Risco sistemático × diversificável [bkm pp.231-232].** Duas fontes: macro (ciclo, juros, câmbio, inflação; afeta todas) e específicas da empresa. Com n ações a específica some (ela é "independente" entre empresas), a macro não: o risco que sobra é *market risk*, *systematic* ou *nondiversifiable*; o que some é *unique*, *firm-specific*, *nonsystematic* ou *diversifiable*. Dados: o desvio-padrão médio de uma ação da NYSE é 27,8% na década até 2017 e cai para 17,4% no limite de carteiras bem diversificadas (Fig. 7.2). Quantificação do Berk [berk p.393]: com σ = 40% por ação e correlação 0,28 entre elas, σ(n) = √[(1/n)·0,40² + (1 − 1/n)·0,28·0,40²]: n=1 → 40%; n=2 → 32%; n=10 → 23,7%; n=30 → 22,1%; n=100 → 21,4%; n→∞ → 21,2% (= √0,28 × 40%). *Fora do material (verificação numérica minha, mas a fórmula é a Eq. 11.12 do Berk):* quase todo o ganho vem das primeiras 10-30 ações, e o piso é a covariância média, não a variância média. Ponto-chave: diversificar elimina variância *própria*; o que fica depende de quanto as ações se movem juntas.

**Carteira de dois ativos [bkm pp.233-235].** Retorno: r_p = w_D r_D + w_E r_E; E(r_p) = w_D E(r_D) + w_E E(r_E) (Eqs. 7.1-7.2, média ponderada). Variância (7.3): σ_p² = w_D²σ_D² + w_E²σ_E² + 2 w_D w_E Cov(r_D, r_E); com Cov = ρσ_Dσ_E (7.6), σ_p² = w_D²σ_D² + w_E²σ_E² + 2 w_D w_E σ_Dσ_E ρ_DE (7.7). Dados do livro (Tabela 7.1): Dívida D: E=8%, σ=12%; Ações E: E=13%, σ=20%; Cov=72 (%²), ρ=0,30. Passo para o aluno derivar: peça que ele escreva a variância de w_D r_D + w_E r_E usando que Var(a+b) = Var(a) + Var(b) + 2Cov(a,b); depois pergunte quando o termo cruzado some, quando aumenta e quando diminui a variância. A matriz de covariância com bordas (Tab. 7.2) generaliza para n ativos (Eq. 7.16) e o Ex. 7.1 do livro (três ativos, variância 7,096) serve de exercício extra de mecânica. *Concept Check 7.1(b) [bkm p.235]*: com pesos .20, .30, .50 do mesmo exemplo, a variância dá 10,65 (conferido por script) — ok para uso em aula.

**Correlação [bkm p.235, berk pp.387-388].** ρ=1: perfeito quadrado, σ_p = w_Dσ_D + w_Eσ_E, média ponderada dos desvios, sem ganho (7.8-7.9); só neste caso o desvio-padrão da carteira é a média. ρ<1: σ_p estritamente menor que a média ponderada (diversificação sempre dá algum benefício). ρ=−1: σ_p = |w_Dσ_D − w_Eσ_E|, e zera com w_D = σ_E/(σ_D+σ_E) (7.12): no exemplo, 20/32 = 0,625 em D, risco zero e retorno 9,875%. Observação-chave: o retorno esperado não depende de ρ; só o risco. Daí ativos de correlação baixa ou negativa (*hedge*) "pagam" na carteira sem custar retorno. Tabela 7.3 (σ_p em %, w_D de 0 a 1): para ρ=0,30, 20,00; 18,04; 16,18; 14,46; 12,92; 11,66; 10,76; 10,32; 10,40; 10,98; 12,00. Com ρ=1 vai de 20 a 12 em linha reta; com ρ=0 vai a 10,29% no mínimo; com ρ=−1, a 0 (W_D = 0,625). Todos conferidos.

**Variância mínima [bkm p.238, nota 3].** Derivando σ_p² em w_D com w_E = 1 − w_D: w_Min(D) = (σ_E² − Cov)/(σ_D² + σ_E² − 2Cov). No exemplo: (400 − 72)/(144 + 400 − 144) = 328/400 = 0,82 em D e 0,18 em E; E(r) = 8,90%, σ = 11,45% (menor que 12% do ativo menos arriscado). Detalhe da nota 2: ao sair do ativo de menor σ rumo ao outro, a volatilidade só *cai* inicialmente se ρ < σ_D/σ_E (aqui 0,6). Para ρ ≥ σ_D/σ_E, a carteira de variância mínima é 100% no ativo menos volátil (peso do outro seria negativo); é o único caso em que um ativo individual é o GMV. Vale perguntar ao aluno: o que o numerador diz se Cov = σ_E²? (peso do outro cai a zero.)

**Conjunto de oportunidades e eficiência [bkm pp.238-239; berk pp.397-399].** O conjunto de oportunidades (*portfolio opportunity set*) é o lugar, no plano (σ, E), de todas as carteiras feitas com os dois ativos; para ρ<1 é uma curva que se arqueia para a esquerda. O trecho abaixo do ponto de mínima variância é *dominado*: para cada σ há outra carteira com mais retorno. Venda a descoberto: pesos negativos estendem a curva para além dos dois ativos (BKM pp.237-238, ex.: w_D=2, w_E=−1 dá 3%); Berk p.400.

**Quadro de muitos ativos [bkm pp.245-248].** Fronteira de variância mínima = menor variância para cada retorno-alvo; fronteira eficiente = a parte dela acima do GMV. Com vendas a descoberto permitidas, ativos individuais ficam *dentro* (à direita da) fronteira: diversificar domina; sem vendas, o ativo de maior retorno está na fronteira (nota 7). Duas formas equivalentes de construir a fronteira: fixar retorno e minimizar σ, ou fixar σ e maximizar E. A lista de entrada (*input list*) para n ativos: n retornos, n variâncias, n(n−1)/2 covariâncias (50 ativos: 1.225 covariâncias, p.246). Restrições (sem vendas, dividendos mínimos, ESG/SRI) reduzem o Sharpe: o custo da restrição. Sem calcular nada à mão: o Solver do Apêndice A resolve (n=7 no livro).

**Carteira ótima de risco com ativo livre [bkm pp.240-243, 249; berk pp.404-408].** A melhor carteira de risco é a de maior Sharpe, a CAL mais inclinada, que toca a fronteira em um ponto de tangência P. Com dois ativos, maximizar S_p em w_D sujeito a w_D + w_E = 1 dá a Eq. 7.13 com retornos em *excesso* sobre r_f: w_D = [E(R_D)σ_E² − E(R_E)Cov] / [E(R_D)σ_E² + E(R_E)σ_D² − (E(R_D)+E(R_E))Cov]. Exemplo 7.3 (r_f=5%): numerador (3)(400) − (8)(72) = 624; denominador (3)(400) + (8)(144) − (11)(72) = 1560; w_D = 0,40; w_E = 0,60; E = 11%; σ = 14,2%; S = 0,42 (vs 0,34 do GMV A e 0,38 do ponto B com 70/30, p.240). Passo-chave para o aluno: antes da fórmula, que ele teste carteiras (GMV, 70/30, 40/60) e veja o Sharpe crescer até o pico; só então a fórmula. Exemplo 7.4: A=4 → y = 0,11−0,05 / (4 × 0,142²) = 0,7439 (usar decimais!). Cuidado com a Eq. 7.13: nela o mesmo "Cov" é entre os retornos em excesso (igual à de retornos totais, pois r_f é constante). *Nota de prática (fora do material):* a tangente não é o GMV, e só faz sentido como carteira de risco a manter se seu prêmio E(r_P) − r_f for positivo; se algum ativo tiver E < r_f, a fórmula pode dar pesos negativos (interprete como venda a descoberto). Forma geral para n ativos: w ∝ Σ⁻¹(μ − r_f), normalizado para somar 1.

**Separação (Tobin) [bkm p.249].** Dada a lista de entrada, P é a mesma para todo cliente; a aversão a risco só entra na escolha de y (quanto vai a P e quanto ao ativo livre). Duas tarefas: a técnica (achar P) e a de preferência (achar y). Consequência prática: dois fundos (monetário e P) atendem todos; é a base teórica da indústria de fundos. Qualificações: gestores diferentes têm listas de entrada diferentes; e o ruído de estimativa é enorme (a média amostral de 10 anos de uma ação com σ=30% tem erro padrão de 9,5%, p.250), de modo que a "ótima" de ontem é frágil. GIGO: com má análise, um índice passivo tem Sharpe maior. Esse último ponto fecha a aula: a teoria é exata, os insumos não.

**Ponto de parada.** Aqui termina o problema do investidor individual com insumos dados. Que P seja *a carteira de mercado* (todos veem as mesmas estimativas) é o passo do CAPM, da 3.5. Como estimar a matriz de covariância com 50 ou 500 ativos sem 1.225 ou 125.000 estimativas é a 3.4 (modelo de índice).

**Concepções erradas a caçar.**
1. "A variância da carteira é a média ponderada das variâncias" (ou o desvio-padrão). Caso que revela: peça σ_p de 50%/50% com σ=30% cada e ρ=0,5 (resposta: 26,0%, não 30%); depois com ρ=1 (30%) e ρ=−1 (0%). O aluno que diz 30% nos três ainda não vê o termo cruzado.
2. "Diversificar significa mais ativos, e com ativos suficientes o risco some." Cai quando se pergunta o que o limite de n→∞ vale (Berk Eq. 11.12: média das covariâncias). Contraexemplo: n ações com ρ=1, nada se ganha.
3. Confundir covariância com correlação (escala: Cov em %², ρ adimensional) e achar que ρ negativo é necessário para diversificar (basta ρ<1).
4. "O mínimo da curva (GMV) é a melhor carteira." Pergunte: com r_f = 5% qual dá o maior Sharpe, GMV (0,34) ou o 70/30 (0,38)? o GMV só seria a escolha de um investidor com aversão infinita e sem acesso ao ativo livre (com o ativo livre, a tangente é sempre melhor que o GMV, salvo se ambas coincidirem).
5. "A parte de baixo da fronteira também é eficiente" ou "a eficiente é onde o investidor se sente confortável". Pergunte: para o mesmo σ, qual é preferível, o de cima ou o de baixo?
6. "Carteiras mais arrojadas (aversão baixa) têm uma carteira de risco diferente." Cai com a separação: o que muda é y; use dois investidores de aversões bem diferentes para o mesmo P (não reutilize os números da fluência).
7. Usar retornos em % na Eq. 14 do y*, ou esquecer que Eq. 7.13 usa excessos sobre r_f (não retorno bruto).
8. Interpretar peso negativo como erro: é venda a descoberto, financiada pelo outro ativo (p.237).
9. "Correlação medida em amostra pequena é fato": pergunte quanto a lista de entrada pode errar e o que isso faz com os pesos (cuidado com GIGO, p.250).

**Analogias.** Para o aluno de engenharia: sinais com ruído independente, promediados, reduzem o desvio (σ/√n), mas um viés comum a todos não some; é a mesma coisa que covariância média. Onde quebra: ruído de medição tem média zero, os retornos têm prêmio; e correlação entre ativos muda em crise (aviso *fora do material*: em crises as correlações sobem, o que reduz o ganho observado de diversificação). Para o brasileiro: carteira de fundos (renda fixa + ações) é o D+E do livro.

**Errata e traps.** O extract do BKM mostra a Tabela 7.3 e a 7.2 achatadas e as equações em LaTeX com espaços; os valores foram conferidos. Cov no Ex. 7.3 vem em %² (72); em decimais é 0,0072 (planilha do Excel box, p.244). No Berk, "Corr" e "SD" são as notações. Na Eq. 7.14, a nota 6 pede decimais. Na Figura 7.2 o 17,4% é o limite estimado, não zero. O Berk estima a covariância de dados históricos com 1/(T−1) (Eq. 11.5, [berk p.420]); o BKM usa cenários com probabilidades; aqui tanto faz.

## Milestones

`node .claude/scripts/course.js milestone 3.3 <id>`:

- `risco-sistematico-e-diversificavel`: o aluno separa o risco de uma ação em parte que a diversificação elimina (específico) e parte que não (sistemático), e sabe que o piso depende da covariância média. *Prediction, before:* "você tem uma ação; coloca mais uma, depois mais dez. O que acontece com o risco? Vai a zero com 100 ações?" Hunts: a crença de que diversificar é só contar ativos, sem olhar como se movem juntos.
- `variancia-de-dois-ativos`: o aluno deriva σ_p² = w_D²σ_D² + w_E²σ_E² + 2w_Dw_Eσ_Dσ_Eρ, sabe que o retorno esperado é média ponderada mas o risco não, e calcula σ_p em um caso numérico. *Concept, after:* com os mesmos dois ativos, quanto vale σ_p para ρ = 1, 0 e −1, e por que o retorno esperado não muda? Hunts: tomar a média dos desvios; achar que baixo ρ custa retorno.
- `variancia-minima-e-conjunto-de-oportunidades`: o aluno acha os pesos da carteira de variância mínima, mostra por que ela tem σ menor que qualquer um dos dois ativos (quando ρ < σ_menor/σ_maior), e sabe qual parte da curva é eficiente. *Application:* dados dois ativos com σ=10% e σ=25% e ρ=0,5, o GMV é uma mistura ou é 100% no ativo de 10%? (resposta: ρ=0,5 ≥ 0,4, logo 100% no menos volátil; confira w_Min(D) = (625−125)/(100+625−250) = 1,05 > 1.) Hunts: acreditar que mistura sempre ganha; esquecer a condição da nota 2 de [bkm p.238].
- `fronteira-eficiente`: o aluno descreve a fronteira de variância mínima com muitos ativos, por que a parte baixa é ineficiente, por que ativos individuais ficam dentro dela e quantas estimativas ela exige. *Concept, after:* por que a fronteira eficiente é o ramo de cima da fronteira de mínima variância, e o que uma restrição de venda a descoberto faz com ela? Hunts: confundir "fronteira de variância mínima" com "eficiente"; achar que restrições são gratuitas.
- `carteira-otima-e-separacao`: o aluno acha a tangente com o ativo livre (por teste de Sharpe e pela Eq. 7.13), explica por que independe da aversão a risco e monta a carteira completa de dois investidores. *Application:* com os dados da Tabela 7.1 do livro e r_f = 5%, dois investidores, A=3 e A=8; que carteira de risco cada um usa e quanto de cada ativo (incluindo o livre) cada um tem na carteira final? (P = 40/60; y = 0,06/(A × 0,142²): A=3 → 0,9918, A=8 → 0,3719.) Hunts: achar que a carteira de risco muda com A; usar % em vez de decimais; esquecer que a carteira final tem pesos em D, E e r_f.

## Fluency

**A tarefa (dê ao aluno apenas o enunciado):**

Um investidor brasileiro dispõe de dois fundos de risco e de um ativo livre. Fundo M (multimercado): retorno esperado 11%, desvio-padrão 16%. Fundo Z (ações): retorno esperado 17%, desvio-padrão 28%. A correlação entre os dois é 0,25. O ativo livre rende 6%.

(a) Ache a carteira de variância mínima dos dois fundos (pesos, retorno esperado e desvio-padrão).
(b) Ache a carteira ótima de risco (a tangente): pesos, retorno esperado, desvio-padrão e Sharpe. Mostre que ela tem Sharpe maior que o da carteira do item (a) e explique, em duas frases, por que o item (a) não é a carteira que se oferece a todo mundo.
(c) Um investidor com A = 5 usa a carteira do item (b) e o ativo livre. Que fração da riqueza vai a M, a Z e ao ativo livre?
(d) Um segundo investidor, mais tolerante a risco (A = 2), usa o mesmo fundo de risco. A carteira de risco dele muda? O que muda, e o que isso mostra?

Feito sozinho, em papel com foto ou digitado/planilha. O tutor não resolve nem confere etapas antes de o aluno entregar; pode esclarecer o enunciado e só indicar, se o aluno pedir, em qual seção do livro está a fórmula ([bkm pp.238 e 242]), nunca a aplicar. Use decimais em y*, e pode usar planilha.

**Passes if:**
1. Item (a): usa w_Min = (σ_Z² − Cov)/(σ_M² + σ_Z² − 2Cov) (ou minimiza a variância), com Cov = ρσ_Mσ_Z = 112 (em %², 0,0112) e acha w_M ≈ 0,82, w_Z ≈ 0,18, E ≈ 12,06% e σ ≈ 15,19% (tolera arredondamento de 0,01 nos pesos e 0,1 pp nos demais).
2. Item (b): aplica a Eq. 7.13 (ou maximiza o Sharpe) usando prêmios sobre 6%, acha w_M ≈ 0,544 e w_Z ≈ 0,456, E ≈ 13,74%, σ ≈ 17,16%, S ≈ 0,45, compara com o Sharpe do GMV (≈ 0,40) e dá uma justificativa correta (a tangente é a CAL mais inclinada; o GMV minimiza risco sem olhar o retorno).
3. Item (c): usa y* = (E_P − r_f)/(Aσ_P²) em decimais, y* ≈ 0,526, e chega a ≈ 28,6% em M, ≈ 24,0% em Z e ≈ 47,4% no ativo livre.
4. Item (d): afirma que a carteira de risco é a mesma (separação), muda só y (≈ 1,31, ou seja, toma emprestado ≈ 31% da riqueza à taxa livre e aplica 131% na carteira de risco: ≈ 71,4% em M e ≈ 60,0% em Z, −31,4% no ativo livre) e liga isso à propriedade de separação.

**Doesn't pass if:** usa % no lugar de decimais em y* (dando valor absurdo) sem notar; calcula a tangente com retornos totais em vez de excessos sobre r_f; confunde GMV com a ótima de risco; escreve o desvio-padrão da carteira como média ponderada; acerta os números sem justificar (b) ou (d); no (d) diz que a carteira de risco muda; ignora que y* > 1 implica tomar emprestado (se aceitar y*=1 por "limite", só passa se declarar a restrição e explicar).

**Expected answer.** Cov = 0,25·16·28 = 112. (a) w_M = (784 − 112)/(256 + 784 − 224) = 672/816 = 0,8235; w_Z = 0,1765; E = 12,06%; σ = 15,19%; Sharpe do GMV = (12,06 − 6)/15,19 = 0,399. (b) Prêmios: M 5%, Z 11%. w_M = (5·784 − 11·112)/(5·784 + 11·256 − 16·112) = (3920 − 1232)/(3920 + 2816 − 1792) = 2688/4944 = 0,5437; w_Z = 0,4563; E = 13,74%; σ = 17,16%; S = 7,74/17,16 = 0,451. O GMV tem o menor risco mas não o maior prêmio por unidade de risco; um investidor com qualquer A que aceite algum risco prefere a CAL mais inclinada. (c) y* = 0,0774/(5 × 0,1716²) = 0,5255; M = 0,5255 × 0,5437 = 28,6%; Z = 0,5255 × 0,4563 = 24,0%; livre = 47,4%. (d) y* = 0,0774/(2 × 0,1716²) = 1,314; M = 71,4%, Z = 60,0%, livre = −31,4% (empréstimo). A proporção M:Z dentro da carteira de risco é a mesma 54,4:45,6 nos dois investidores; só a posição na carteira de risco muda — é a separação. Rotas alternativas aceitas: planilha com Solver para o Sharpe e para a variância mínima; derivada de σ_p² em w.

Segunda tentativa: um dos problemas BKM 4-10 [bkm p.258-259] (fundo de pensão com fundos de ações e de bonds e um monetário; 4 e 7 são o equivalente de (a) e (b)); ou o Problema 23-24 [bkm p.260] (Greta). Escolha o que o aluno ainda não viu e peça (variância mínima + tangente + alocação).

## Out of scope

CAL, utilidade e aversão a risco (y*) e a escolha da fração em risco são da 3.2: aqui só se usa a fórmula. Modelo de índice, beta e a estimação da matriz de covariância com muitos ativos são da 3.4. CAPM, SML e carteira de mercado (equilíbrio) são da 3.5; se o aluno perguntar "e se todos investirem assim?", estacione a resposta ("é a carteira de mercado, na 3.5"). Eficiência de mercado, mensuração de desempenho e a seção CFA Problems do cap. 7 não entram. Risk pooling e diversificação no tempo (BKM 7.5) ficam fora; se perguntarem, resuma em uma frase e não desenvolva.

## Next

Unit 3.4 — Modelos de índice e beta. Deixe o aluno com: se a fronteira exige uma matriz de covariância de n(n−1)/2 estimativas, como estimar o risco de 500 ações sem 124.750 números, e o que pode o retorno de um índice nos dizer sobre o quanto cada ação se move com o mercado?
