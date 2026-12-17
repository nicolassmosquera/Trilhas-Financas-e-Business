---
name: lesson-3-10
description: Unit 3.10, Avaliar o desempenho de uma carteira. Retorno ponderado pelo tempo e pelo dinheiro, Sharpe, M², Treynor, alfa de Jensen, information ratio e qual usar em cada papel da carteira; style analysis, market timing, atribuição de desempenho e benchmarks no Brasil (CDI, Ibovespa, IMA). Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 3.10 — Avaliar o desempenho de uma carteira

## Goal

Ao fim da aula o aluno consegue, dado um conjunto de fundos ou carteiras com retorno, desvio-padrão, beta e risco residual: calcular Sharpe, M², Treynor, alfa de Jensen e information ratio; escolher a medida certa conforme o papel do fundo na carteira do investidor (única carteira de risco, uma entre vários gestores, ou satélite ativo sobre um núcleo indexado); explicar por que um alfa maior não garante o melhor fundo; separar retorno ponderado pelo tempo de retorno ponderado pelo dinheiro; decompor o excesso de retorno sobre um benchmark em alocação e seleção; e dizer qual benchmark brasileiro (CDI, Ibovespa, IMA) cabe a cada tipo de fundo.

Fluência: sim — uma tarefa de transferência feita no fim.

## Sources

- [bkm pp.856-895] — primário. Cap. 24, "Portfolio Performance Evaluation": retornos (pp.856-858), medidas ajustadas ao risco (pp.859-867), seleção/sobrevivência (p.868), style analysis (pp.868-871), mudança de composição e manipulação (pp.870-874), market timing (pp.874-879), atribuição (pp.879-883), resumo e equações-chave (p.884), problemas (pp.885-893), soluções dos Concept Checks (p.894+).
- [cpa20 pp.109-120] — como a Anbima/CPA-20 apresenta o tema: rentabilidade absoluta × relativa (p.109), tracking error e erro quadrático médio (p.112), Sharpe, Sharpe modificado e Treynor (pp.113-114), beta (p.114). As pp.115-119 são duration, crédito e VaR (outras unidades). A p.120 não tem camada de texto (é só o fim do módulo; não leia).
- [cpa20 pp.27-28] — complemento (fora da faixa citada no mapa): benchmarks da renda variável e da renda fixa e a família IMA/IDkA/IHFA/IDA.

## Background for the tutor

**A espinha.** A pergunta da aula é "este gestor foi bom?", e ela tem três camadas: (1) qual foi o retorno, medido sem enganar; (2) quanto risco foi preciso para obtê-lo, e *qual* risco importa; (3) de onde veio a diferença para o benchmark. Conduza nessa ordem. O aluno já tem as ferramentas das aulas 3.2 (Sharpe é a inclinação da CAL), 3.4 (alfa é o intercepto do modelo de índice, σ(e) é o risco residual), 3.5 (CAPM, SML) e 3.7 (evidência de que gestores ativos em média não batem o índice); não reensine, peça que reconstruam. Em particular, a razão de informação e S²_P = S²_M + IR² (Eq. 24.2; Treynor-Black, eq. 8.26) já foram vistos na 3.4: peça ao aluno que reconstrua o IR e a equação antes de usá-los. O novo aqui é escolher a medida pelo papel do fundo na carteira.

**Retorno: tempo × dinheiro** [bkm pp.856-858]. A média geométrica é o retorno constante que dá o mesmo valor final: 1 + r_G = [(1+r₁)…(1+r_n)]^(1/n); cada período pesa igual, por isso se chama retorno *ponderado pelo tempo* (time-weighted). O retorno *ponderado pelo dinheiro* (dollar-weighted) é a TIR dos fluxos de caixa do investidor, e dá mais peso aos períodos em que havia mais dinheiro aplicado. Exemplo do livro: uma ação a $50 paga $2, vai a $53 (compra-se uma segunda ação), paga $2 por ação e vai a $54; time-weighted 7,81%, dollar-weighted 7,117%, menor porque o segundo ano, com mais dinheiro, rendeu menos (5,66% contra 10%). Ideia-chave para o tutor: quem avalia o *gestor* quer o retorno ponderado pelo tempo, porque o gestor não controla quando o cliente aplica ou resgata; quem avalia o *resultado do investidor* quer o ponderado pelo dinheiro. Aqui o aluno pode errar achando que um é "o certo". Use uma previsão (ver milestones). *(fora do material: no Brasil, a rentabilidade divulgada de um fundo é a variação da cota, ou seja, naturalmente ponderada pelo tempo; o investidor que aplicou e resgatou em datas diferentes tem a sua própria TIR.)* O livro menciona XIRR no Excel [bkm p.857, nota 1].

**Rankings e universos de comparação** [bkm pp.858-859]. A comparação por percentil dentro de um universo de fundos "parecidos" é o primeiro filtro, mas tem dois defeitos: os fundos do universo não são de fato comparáveis em risco (um gestor pode concentrar em beta alto, durations diferentes), e a mediana do universo não é uma estratégia que um investidor passivo possa comprar; um índice, sim. Por isso o benchmark natural é um índice investível.

**As medidas** [bkm pp.859-864]. Com média amostral r̄_P, taxa livre de risco r̄_f, beta β_P, risco residual σ(e_P) (o livro também o chama "tracking error", p.860):

- Sharpe = (r̄_P − r̄_f)/σ_P: prêmio por unidade de risco *total*.
- Treynor = (r̄_P − r̄_f)/β_P: prêmio por unidade de risco *sistemático*.
- Alfa de Jensen α_P = r̄_P − [r̄_f + β_P(r̄_M − r̄_f)]: retorno acima do que o CAPM prevê dado o beta.
- Information ratio = α_P/σ(e_P): alfa por unidade de risco diversificável que o gestor assume ao se afastar do índice. O livro avisa que na indústria "information ratio" às vezes é retorno excedente (não o alfa) sobre σ(e), e que chama de *appraisal ratio* o α/σ(e); o livro usa a definição acima de forma consistente.
- M² (Modigliani-squared) [bkm pp.860-861]: mistura-se P com letras do Tesouro (ou alavanca-se com empréstimo à taxa livre de risco) até que a volatilidade seja a do índice; M²_P = r_P* − r_M (Eq. 24.1), equivalentemente M² = σ_M(S_P − S_M). É o Sharpe traduzido em pontos percentuais de retorno, mais fácil de interpretar. O livro ilustra com P (35%, σ 42%, β 1,2) e M (28%, σ 30%) com r_f = 6%: S_P = 0,69 < S_M = 0,733; peso 30/42 = 0,714 em P, retorno de P* = 26,7%; M² = −1,3% (pelas contas exatas, −1,29%). Ponto pedagógico: P tem o maior retorno e *mesmo assim* M² negativo. O alfa de P nessa mesma amostra é 35 − [6 + 1,2×22] = +2,6%: alfa positivo, Sharpe pior que o do mercado (Concept Check 24.2, solução p.894). Esta é a prova de que alfa positivo é necessário, não suficiente (p.865).
- T² (equivalente do M² para o Treynor): mistura-se com T-bills para que o *beta* seja 1. No exemplo [bkm pp.862-863]: Q (retorno 22%) com w_Q = 1/1,25 = 0,8 dá Q* = 18,8%, 2,8% acima do mercado (16%); U (beta 0,8, retorno 17%) precisa de alavancagem w_U = 1,25 e dá U* = 19,75%, 3,75% acima. Q tem alfa maior (3,5% contra 3%), mas U tem Treynor maior (13,75 contra 12,8) e é o preferido.

**Qual medida para qual papel** [bkm p.864 e resumo p.884]. Esta é a tese da aula. Sharpe: quando o fundo *é* toda a carteira de risco do investidor (o critério é a inclinação da CAL; o benchmark é o Sharpe do índice, que o investidor obtém com um fundo indexado). Treynor: quando o fundo é uma entre muitas subcarteiras (o risco não sistemático de cada uma se dilui, só o beta importa; exemplo do livro: um grande fundo de pensão que distribui o patrimônio entre vários gestores). Information ratio: quando o fundo é uma carteira ativa a ser misturada a um núcleo passivo diversificado; pela Eq. 24.2, S²_P = S²_M + [α_H/σ(e_H)]², o ganho de Sharpe da carteira combinada depende do quadrado do IR. Alfa: nenhuma decisão é tomada só por ele, mas todas as medidas exigem α > 0 para vencer o índice, e o livro dá a relação de cada medida com o alfa (tabela p.864: T_P = α_P/β_P + T_M; S_P = α_P/σ_P + ρS_M).

Exemplo numérico do livro para o tutor usar como material de discussão [bkm pp.865-866]: dois fundos P e Q, 12 meses (Tabela 24.3). Q tem Sharpe maior (0,49 contra 0,43) e Treynor maior (5,38 contra 3,97), então Q ganha como carteira única e como subcarteira. Mas P tem IR maior (0,81 contra 0,54), então P é o melhor para misturar a um núcleo indexado: P é bem diversificado (σ(e) = 2,02%), Q carrega 9,81% de risco residual. Confira: IR_P = 1,63/2,02 = 0,81.

**Realizado × esperado, e ruído** [bkm pp.866-868]. Só se observa o desempenho passado; ele mistura habilidade e sorte. Com α̂ = 0,2% ao mês e σ(e) = 2%, o t-stat é α̂√N/σ̂(e) (Eq. 24.3), e precisa de N = 384 meses (32 anos) para chegar a 1,96. Mensagem: avaliar gestores com poucos anos de dados é estatisticamente frágil. Viés de seleção (olhar só quem foi bem) e viés de sobrevivência (excluir fundos que fecharam) inflam o desempenho aparente [bkm p.868].

**Quando o risco muda: Sharpe quebrado** [bkm pp.870-872]. As medidas assumem risco constante. No Exemplo 24.3, um gestor tem Sharpe 0,5 nos dois anos (retorno excedente 1%/σ 2% e depois 9%/18%), mas os oito trimestres juntos dão média 5% e σ 13,42%, Sharpe 0,37, abaixo do índice (0,4). A mudança de estratégia foi lida como volatilidade. Gestores também podem manipular o Sharpe aumentando a alavancagem no fim do período depois de ver o resultado parcial; o Morningstar Risk-Adjusted Rating é a medida resistente a isso [bkm pp.872-873] (basta saber que existe e por quê).

**Style analysis** [bkm pp.868-871]. Sharpe: regressão do retorno do fundo contra índices de classes de ativos, com coeficientes ≥ 0 somando 100%, ou seja, uma alocação implícita "de estilo". O R² mede quanto da variação vem do estilo; o *intercepto* mede a contribuição média de seleção. Magellan (Lynch, 1986-91): 61% large cap, 35% mid cap, 5% growth, R² = 97,5%, intercepto de 32 pontos-base ao mês (19,19% acumulados em cinco anos). A armadilha: R² alto *não* significa ausência de seleção; "R² de 100% com intercepto positivo" é possível. É uma generalização do modelo de índice: o benchmark deixa de ser só o mercado e passa a ser a carteira passiva de estilo que replica o fundo. Na Fig. 24.5, a média dos resíduos de 636 fundos foi −0,074% ao mês: o fundo típico não tem alfa de estilo positivo.

**Market timing** [bkm pp.874-879]. Timing puro: alternar o patrimônio entre índice e ativo livre de risco. Se o gestor acerta, o beta é maior quando o mercado sobe, e a linha característica (SCL) fica curva. Treynor-Mazuy: r_P − r_f = a + b(r_M − r_f) + c(r_M − r_f)² + e; c > 0 evidencia timing. Henriksson-Merton: usa uma dummy D = 1 se r_M > r_f, beta b em baixa e b + c em alta. No exemplo de 12 meses, Q (c = 0,10) tem timing provável, e o alfa cai de 5,26% (regressão simples) para −2,29%: o alfa "bonito" era timing mal rotulado, e a seleção era negativa. A moral para a avaliação: se não se modela a variação de beta, o alfa fica errado. Valor do timing perfeito: equivale a uma call grátis sobre o índice com exercício S₀(1+r_f); Eq. 24.4: C = 2N(½σ_M√T) − 1; com σ = 19,89% e T = 1, 7,92% do patrimônio. Timing imperfeito vale (P₁ + P₂ − 1)×C (Eq. 24.5), em que P₁ e P₂ são as frações de altas e baixas corretamente previstas. Previsão "sempre alta" acerta 2/3 das vezes e vale zero. Concept Check 24.4: o lançador de moeda dá P₁ + P₂ − 1 = 0.

**Atribuição de desempenho** [bkm pp.879-883]. Compara-se a carteira P ao *bogey* (benchmark passivo com pesos neutros por classe). A diferença se decompõe: alocação = Σ (peso ativo na classe) × (retorno do índice da classe); seleção = Σ (peso do gestor na classe) × (retorno do gestor − retorno do índice naquela classe). No exemplo [bkm pp.880-883]: pesos neutros 60/30/10, bogey 3,97%; carteira 5,34%; excesso 1,37 = alocação 0,31 + seleção 1,06 (0,70 × 1,47 + 0,07 × 0,44). Dentro de ações, 1,29 de alocação setorial e 0,18 de seleção de papéis. Armadilhas: o peso que multiplica o excesso de retorno de seleção é o peso *do gestor* (0,70), e o peso que multiplica o retorno do índice na alocação é a diferença de pesos (0,70 − 0,60). Alocação e seleção somam o total exato (1,37 = 0,31 + 1,06), uma checagem que o aluno deve fazer sempre. (O Concept Check 24.5 pede uma variação desse exemplo; use-o como exercício de apoio, com o gabarito da p.895 na mão, sem adaptá-lo à tarefa de fluência.)

**O que a Anbima / CPA-20 diz** [cpa20 pp.109-114, pp.27-28]. A CPA-20 trata "mensuração" como parte de risco e retorno: rentabilidade *absoluta* (o fundo rendeu 0,80% no mês) contra *relativa* (97% do CDI); esperada contra observada. Para fundos, a referência de desempenho é o benchmark do regulamento; quanto aos benchmarks: renda variável (Ibovespa, IBrX, ISE, MLCX, SMLL, IEE), renda fixa (taxa DI, Selic, câmbio, IGP-M, IPCA) e a família de índices Anbima (IMA-Geral, IMA-B ligado ao IPCA/NTN-B, IMA-C ligado ao IGP-M/NTN-C, IRF-M prefixados LTN/NTN-F, IMA-S ligado à Selic/LFT; IDkA com duration constante; IHFA para multimercados; IDA para debêntures) [cpa20 pp.27-28]. Tracking error (TE) = σ(R_fundo − R_bench) e erro quadrático médio medem aderência ao benchmark; fundos passivos tendem a ter os menores [cpa20 p.112]. Índice de Sharpe = (R − R_sem risco)/σ, com a Selic como referência; Treynor = (R − R_sem risco)/β; Sharpe modificado troca a taxa livre de risco pelo benchmark do fundo [cpa20 pp.113-114]. Beta > 1 é agressivo, < 1 defensivo [cpa20 p.114]. Regra de prova: calcular a duration não cai, mas o conceito de Sharpe, beta e TE cai.

*(fora do material)* O tutor pode dizer: no Brasil o CDI é o "ativo livre de risco" de fato dos fundos de renda fixa e multimercados, e o IMA-S/CDI é o benchmark dos fundos DI e de liquidez; fundos de ações costumam usar Ibovespa ou IBrX; fundos de títulos IPCA+ usam IMA-B ou IMA-B 5 conforme o prazo. Casar benchmark e estratégia é a primeira pergunta de qualquer avaliação ("contra o quê?"). A Anbima classifica fundos por tipo e exige que o regulamento declare o benchmark; um fundo "100% DI" que mede performance contra o Ibovespa é erro de benchmark.

**Equívocos a caçar.**
- "Alfa maior = melhor fundo." Quebra pelo Treynor (BKM Tabela 24.1), pelo Sharpe (alfa de +2,6% e M² de −1,3%) e pelo IR. Faça o aluno ranquear por alfa antes de ver o outro ranking.
- "Sharpe e Treynor medem a mesma coisa, só muda o símbolo." Pergunte quando eles divergem: um fundo mal diversificado tem Treynor alto e Sharpe baixo (é a divergência do Problema 16, p.888).
- "O Sharpe não pode ser negativo" — está na CPA-20 p.113; está errado. Se o retorno é menor que a taxa livre de risco, o numerador é negativo (e o Sharpe negativo é justamente o sinal de que o fundo perdeu para o CDI). Alerte o aluno: na prova o gabarito segue a apostila, mas a matemática é a de cima. Se um item de prova repetir a afirmação, diga ao aluno que a apostila a traz e que, matematicamente, ela é falsa.
- "Sharpe modificado": a apostila escreve na tabela o denominador como "desvio-padrão do fundo", mas o texto logo acima descreve a volatilidade *das diferenças* entre fundo e benchmark. O correto (Sharpe 1994) é o segundo: (R_fundo − R_bench)/σ(R_fundo − R_bench), ou seja, a razão entre o excesso sobre o benchmark e o tracking error no sentido da CPA; é o análogo do IR.
- "Tracking error": no BKM é σ(e), o risco residual da regressão com o índice (p.860); na CPA-20 é σ(R_fundo − R_bench), o desvio da diferença dos retornos (p.112). São parentes mas não idênticos. Diga qual está em uso.
- "R² alto no style analysis = o gestor não faz seleção" (acima).
- "Retorno ponderado pelo dinheiro é mais verdadeiro porque inclui os fluxos": para julgar o gestor, o fluxo é decisão do cliente.
- "Alocação + seleção" invertidos: pesos errados na conta.
- "Timing = ganhar com o mercado em alta": só conta se o beta aumentou *antes* da alta; um beta alto o tempo todo é seleção de risco, não timing.

**Analogias.** Medida de desempenho é "nota por unidade de esforço", mas o esforço muda conforme a pergunta: um técnico que escala um atleta para a prova inteira (Sharpe), para um revezamento com vários atletas (Treynor), ou para reforçar um time já bom (IR). Teste onde quebra: no esporte o esforço é observável; em finanças o risco é estimado com erro, e o beta muda.

**Erros no material.**
- [bkm p.862] Tabela 24.1: a coluna do portfólio Q mostra beta 1,3, mas o texto usa 1,25 (w_Q = 1/1,25 = 0,8) e o alfa de 3,5% só fecha com beta 1,25 (22 − [6 + 1,25×10] = 3,5). Com beta 1,3 o alfa seria 3,0. Trate o beta como 1,25; o Treynor de Q é então 16/1,25 = 12,8.
- [bkm p.860] M² = −1,3%: o exato é −1,29%.
- [cpa20 p.113] "o Sharpe não pode ser negativo" (errado) e tabela do Sharpe modificado (acima).

## Milestones

`node .claude/scripts/course.js milestone 3.10 <id>`:

- `retorno-tempo-dinheiro`: o aluno calcula as médias geométrica e aritmética de uma série de retornos, a TIR dos fluxos do investidor, e diz qual das duas deve ser usada para julgar um gestor e qual para julgar o resultado do cliente. *Prediction, before:* um fundo rende +20% no ano 1 e −10% no ano 2. Um cliente aplica R$100 no início e acrescenta R$400 no início do ano 2. Sem calcular: o retorno ponderado pelo dinheiro será maior, menor ou igual ao ponderado pelo tempo (≈3,9% a.a.)? Depois calcular (a TIR é ≈ −5,4% a.a.). Hunts: a crença de que os dois retornos coincidem, ou de que a média aritmética resume bem; e a ideia de que o fluxo do cliente é mérito do gestor.
- `medidas-ajustadas-ao-risco`: o aluno escreve, sem consultar, Sharpe, Treynor, alfa de Jensen e IR, diz qual risco cada um usa (total, sistemático, residual) e transforma um Sharpe em M². *Concept, after:* use a Tabela 24.1 do livro (U e Q): Q tem alfa maior que U; qual o aluno prefere como subcarteira de um fundo de pensão e por quê? Mostre T² ou Treynor. Hunts: "alfa maior é melhor"; confundir Sharpe com Treynor.
- `qual-medida-para-qual-papel`: o aluno escolhe a medida (Sharpe, Treynor, IR) conforme o papel do fundo e justifica com a Eq. 24.2 e com a ideia de diversificação. *Application:* o par P e Q do livro (Tabela 24.3): qual fundo escolher se for a carteira única, uma subcarteira de várias, ou um complemento a um fundo indexado? Pedir que o aluno chegue às três respostas sozinho a partir de Sharpe, Treynor e IR e depois explique por que o ranking muda. Hunts: usar uma medida só para tudo; ignorar o papel do fundo.
- `estilo-timing-e-ruido`: o aluno explica o que o style analysis estima (alocação implícita, R², intercepto), o que o termo quadrático (ou a dummy) mede no timing, por que o alfa pode mudar quando se modela o timing e por que 5 anos de dados não provam habilidade. *Concept, after:* "um fundo tem R² de 98% na regressão de estilo. O gestor não faz seleção?" Hunts: R² alto = nenhuma seleção; alfa significante com poucos dados.
- `atribuicao-de-desempenho`: o aluno decompõe o excesso de retorno de uma carteira sobre um bogey em alocação e seleção e confere que a soma fecha. *Application:* carteira com pesos 50/40/10 contra benchmark 60/30/10 (ações/renda fixa/caixa), retornos do índice 4%, 1%, 0,8% e retornos do gestor por classe 5%, 1,2% e 0,8%; calcule alocação, seleção e total (resposta para o tutor: alocação −0,30; seleção +0,58; total +0,28 p.p., sobre bogey de 2,78%). Hunts: peso errado em cada fatia; esquecer que a soma deve bater com a diferença total.
- `benchmarks-no-brasil`: o aluno associa benchmarks a estratégias (CDI/IMA-S, IMA-B, IRF-M, Ibovespa/IBrX, IHFA), distingue rentabilidade absoluta de relativa ("97% do CDI"), e reconhece que o tracking error e o Sharpe da CPA-20 diferem em detalhe do BKM. *Application:* um fundo de ações que divulga "rendeu 12% no ano; o CDI foi 14%": ele foi bem? Um fundo "100% DI" mede-se contra quê? Hunts: comparar fundo com benchmark errado; ler retorno absoluto como bom desempenho.

## Fluency

**A tarefa.** Entregue ao aluno o enunciado abaixo (é um caso novo, com números que a aula não usa). Cenário: no período de avaliação, o CDI rendeu 10% a.a. (use como taxa livre de risco) e o Ibovespa 14% a.a., com desvio-padrão de 22% a.a. Três fundos de ações, A, B e C, tiveram:

| | Retorno médio | Beta contra o Ibovespa | Risco residual σ(e) |
|---|---|---|---|
| Fundo A | 17,0% | 1,0 | 6% |
| Fundo B | 19,5% | 1,5 | 14% |
| Fundo C | 13,0% | 0,4 | 3% |

(O desvio-padrão total de cada fundo não é dado: o aluno deve obtê-lo, sabendo que σ² = β²σ_M² + σ²(e), relação do modelo de índice da aula 3.4.) Pede-se:

(a) Calcule alfa, Sharpe, Treynor e information ratio de cada fundo, e o M² de cada um (explique em uma frase o que o M² do fundo A significa em reais para uma carteira de R$ 100 mil).
(b) Um investidor tem 100% do patrimônio de risco no fundo escolhido: qual fundo? Uma fundação distribui seu patrimônio entre vários gestores: qual fundo? Um fundo de pensão tem um núcleo indexado ao Ibovespa e quer adicionar um satélite ativo: qual fundo? Justifique cada escolha pela medida apropriada.
(c) O fundo B tem o maior alfa. Explique por que, mesmo assim, ele não é a melhor escolha em nenhum dos três papéis.

**Como se faz.** Contas em papel (foto) ou planilha (print), com as fórmulas à vista; texto das justificativas digitado. O tutor pode esclarecer o enunciado e lembrar que o CDI é a taxa livre de risco, mas não diz qual medida usar em cada papel, nem o ranking, nem a relação σ² = β²σ_M² + σ²(e) se o aluno não a lembrar depois de uma pergunta (se não lembrar, pode perguntar de onde vem o risco total).

**Passes if:**
1. Calcula corretamente, para os três fundos, o desvio-padrão total e as cinco medidas (tolerância de arredondamento em 0,01 para razões e 0,1 ponto percentual para alfa e M²), e explica em uma frase o que o M² do fundo A significa em reais (cerca de R$ 2.750 a mais por ano, por R$ 100 mil, do que o Ibovespa com a mesma volatilidade).
2. Escolhe o fundo certo em cada papel (C para carteira única, C para subcarteira, A para satélite) com a medida certa (Sharpe/M², Treynor, IR respectivamente) e a razão correta: risco total, risco sistemático (o residual se dilui entre gestores) e alfa por unidade de risco residual que se pode diversificar.
3. Explica em (c) que B tem alfa positivo, mas obtém-no com muito risco (β = 1,5, σ(e) = 14%): fica atrás em Sharpe, Treynor e IR, de modo que o alfa é necessário, mas não suficiente.

**Doesn't pass if:** os números estão certos, mas o aluno escolhe pelo alfa ou pelo retorno; usa o beta (ou o desvio dado de σ(e)) como desvio-padrão total; usa o IR (ou o alfa) para a decisão de carteira única; confunde o IR com alfa/σ_P; justifica "porque o Sharpe é maior" sem ligar a medida ao papel do fundo; ou só recita as definições sem as aplicar.

**Expected answer.** (Resolvido antes pelo tutor e conferido por script.) Ibovespa: Sharpe = 4/22 = 0,182. σ_A = √(22² + 6²) = 22,80%; σ_B = √(1,5²·22² + 14²) = 35,85%; σ_C = √(0,4²·22² + 3²) = 9,30%.

| | α | Sharpe | Treynor | IR | M² |
|---|---|---|---|---|---|
| A | 17 − (10 + 1,0·4) = 3,0% | 7/22,8 = 0,307 | 7,0 | 3/6 = 0,50 | 22(0,307 − 0,182) = 2,75% |
| B | 19,5 − (10 + 1,5·4) = 3,5% | 9,5/35,85 = 0,265 | 9,5/1,5 = 6,33 | 3,5/14 = 0,25 | 1,83% |
| C | 13 − (10 + 0,4·4) = 1,4% | 3/9,30 = 0,323 | 3/0,4 = 7,5 | 1,4/3 = 0,467 | 3,10% |

M² de A = 2,75%: misturando A com CDI até ter a volatilidade do Ibovespa, o fundo teria rendido 2,75 p.p. a mais que o índice; em R$ 100 mil, R$ 2.750 a mais por ano. Papéis: carteira única, maior Sharpe/M²: C (0,323; 3,10%). Subcarteira, maior Treynor: C (7,5). Satélite ao núcleo indexado, maior IR: A (0,50, contra 0,467 de C e 0,25 de B). B perde porque seu alfa vem com β alto e 14% de risco residual: pior Sharpe, Treynor e IR dos três. Rotas alternativas: calcular M² pela mistura com CDI (peso 22/σ no fundo) é aceitável e dá os mesmos resultados; calcular T² também é aceito como ilustração, mas não é exigido.

**Segunda tentativa.** Escolha outro caso do BKM cap. 24: o Problema 9 (ações A e B com três papéis, p.886) ou o Problema 21 (Miranda Fund, p.889) ou o CFA Problem 14 (Williamson e Joyner, pp.892-893). Não use um exercício já visto na aula e não reaproveite os números do caso acima. Pool de prática extra ou segunda tentativa adicional, também do cap. 24 (que é desta unidade): o Problema 20 e o CFA Problem 1 (atribuição com moeda), só depois que o aluno tiver terminado a tarefa principal.

## Out of scope

Fatores de risco, Fama-French e modelos multifatoriais além do que o aluno já viu (aulas 3.4 e 3.6, quando existirem); a evidência de eficiência e o debate ativo × passivo (3.7); diversificação internacional, fundos de hedge e ativos alternativos (3.11, onde entra o risco cambial; a atribuição por moeda do Problema 20 e do CFA 1 do cap. 24 não é cobrada na 3.11, e esses dois itens ficam só como prática extra desta unidade); duration, convexidade, VaR, stress e rating da CPA-20 pp.115-119 (renda fixa e risco, outras unidades); o simulado da CPA-20 (prática P7); problemas dos caps. 5-10 do BKM (P3). Estacione a avaliação de fundos de renda fixa por IMA/IDkA além do que foi dito.

## Next

Unit 3.11 — Diversificação internacional e ativos alternativos. Deixe o aluno com: se o benchmark de uma carteira global tem uma parte do retorno que vem da moeda, como separar o que veio da seleção de ações, da alocação entre países e da variação cambial?
