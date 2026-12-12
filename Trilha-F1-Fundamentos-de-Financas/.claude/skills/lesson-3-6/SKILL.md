---
name: lesson-3-6
description: Unit 3.6, Duration e sensibilidade a juros. Por que o preço de um título cai quando os juros sobem, duration de Macaulay e modificada, a aproximação ΔP/P ≈ −Dmod·Δy, convexidade como ideia, marcação a mercado e ALM como intuição. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 3.6 — Duration e sensibilidade a juros

## Goal

Ao final, o aluno explica por que o preço de um título cai quando o yield sobe, calcula a duration de Macaulay de um fluxo (tabela de valores presentes, pesos e prazos), obtém a duration modificada, estima a variação percentual do preço com ΔP/P ≈ −Dmod·Δy e diz quando essa estimativa falha (convexidade); aplica isso à marcação a mercado (MtM) de um título e de uma carteira, e compara a duration de um título com cupom com o seu prazo, explicando a diferença.

Fluency: yes — a transfer task judged at the end (a questão Q10 da lista da ITA).

## Sources

- [matfin pp.11-14] — slides do treinamento: primary e única fonte. p.11: a pergunta motivadora e o resumo; p.12: P(y) como VP dos fluxos e a duration de Macaulay como centro de massa; p.13: a derivada de P em y e a duration modificada; p.14: MtM, zero cupom × cupom, duration de ações (value × growth).
- [matfin-lista p.4] — Q10 é a fluência desta unidade. O gabarito [matfin-gabarito p.11] (aba Q10) é só do tutor, ao corrigir.

Nenhuma página foi lida visualmente; o extract está coerente. O texto de [matfin p.14] vem em tabela misturada (o trecho sobre ações está dentro da célula do título com cupom), mas o conteúdo está inteiro. Os slides usam "Macauley" no título da p.12 e "Marcação à Mercado" na p.14: a grafia correta é Macaulay e "marcação a mercado". O slide p.11 chama o preço de "valor intrínseco"; aqui, para um título, é o preço de mercado dado o yield.

## Background for the tutor

**A espinha.** A 3.1 a 3.4 ensinaram a trazer fluxos a valor presente e a decidir com VPL. Aqui a taxa deixa de ser um dado fixo e vira *variável*: o que acontece com o valor quando ela se mexe? Ordem para o aluno descobrir: (1) o preço é o VP dos fluxos, logo cai quando a taxa sobe; (2) uns caem mais que outros, e o que decide é *quando* o dinheiro chega; (3) a duration de Macaulay mede esse "quando" como prazo médio ponderado pelos VPs; (4) dividindo por (1+y), a duration modificada dá a sensibilidade percentual; (5) a aproximação é linear e tem limite (convexidade); (6) isso é a marcação a mercado e a base da ideia de casar ativos e passivos.

**Por que o preço cai.** [matfin p.12] P(y) = Σ FCt/(1+y)^t, com y a taxa de desconto, no caso de um título o yield (taxa de retorno exigida pelo mercado para aquele papel). Os fluxos prometidos pelo título não mudam; muda a taxa com que o mercado os desconta. Taxa sobe, cada parcela vale menos hoje, P cai [matfin p.14]. Comece pela pergunta do slide [matfin p.11]: dois investimentos que pagam R$ 1.000, um em 1 ano e outro em parcelas ao longo de 10 anos; qual sofre mais se a taxa sobe? Deixe o aluno apostar e depois testar com números. A intuição do slide: fluxos mais distantes "sofrem os efeitos da nova taxa por mais tempo", porque o fator (1+y)^t amplifica a mudança de y quanto maior o t. Ligação com a 3.4: o mesmo mecanismo que faz o VPL cair quando k sobe.

**Duration de Macaulay.** [matfin p.12] Dmac = Σ t · [ (FCt/(1+y)^t) / P ]. É a média dos prazos t, ponderada pela fração do preço que cada fluxo representa (os pesos somam 1). O slide a chama de centro de massa dos fluxos no tempo. Unidade: a mesma do período da taxa (anos se y é anual, semestres se y é semestral). Casos extremos [matfin p.14]: zero cupom (LTN, Tesouro Prefixado) tem um só fluxo, no fim, então Dmac = n, o prazo; com cupons (NTN-F, prefixado com juros semestrais), parte do peso está antes do vencimento, logo Dmac < n estritamente. Quanto maior o cupom relativo à face, ou maior o yield, mais a duration se comprime para o presente *(a justificativa do gabarito, [matfin-gabarito p.11])*.

Exemplo para trabalhar, sem ser um título com cupom: o fluxo da pergunta motivadora, R$ 1.000 em t = 1 e R$ 1.000 em t = 10, descontado a y = 10% a.a. VPs: 909,09 e 385,54; P = 1.294,63; pesos 70,2% e 29,8%; Dmac = 0,702·1 + 0,298·10 ≈ 3,68 anos. Chame a atenção: o prazo *médio simples* seria 5,5; a duration é menor porque o fluxo mais distante vale menos hoje e pesa menos. O aluno monta a tabela (t, FC, VP, peso, t·peso) à mão ou na planilha, e confere que os pesos somam 1.

**Duration modificada e a aproximação.** [matfin p.13] Derivando P(y): dP/dy = −Σ t·FCt/(1+y)^(t+1) = −(1/(1+y)) · Σ t·FCt/(1+y)^t. Dividindo por P: (1/P)(dP/dy) = −Dmac/(1+y). Define-se Dmod = Dmac/(1+y), e ΔP/P ≈ −Dmod·Δy. O passo-ideia, onde pausar e perguntar: o fator (1+y) só aparece porque derivar t no expoente produz t/(1+y)^(t+1); o aluno não precisa refazer a derivada de cabeça, mas deve ver que a duration é a derivada normalizada, a inclinação da curva preço × taxa em termos percentuais. Leitura: Dmod = 5 significa que 1 ponto percentual (100 bps) de alta no yield derruba o preço em cerca de 5%. Para o exemplo acima: Dmod = 3,68/1,10 ≈ 3,35; com y de 10% para 11%, a estimativa é −3,35%; o preço exato (1.000/1,11 + 1.000/1,11^10 = 1.253,09) cai 3,21%. Cuidado com unidades: Δy na mesma base do período de Dmod, em decimal (1 p.p. = 0,01), e o y da divisão por (1+y) é o do *período* do fluxo (se a duration está em semestres, usa o yield semestral).

**Convexidade, só como ideia.** [matfin p.11] diz que o preço varia de forma *não linear*; Dmod é a inclinação (a reta tangente) no ponto atual. A curva preço × yield é convexa: fica acima da tangente dos dois lados. Consequências, que o aluno pode descobrir testando o mesmo exemplo com a queda do yield de 10% para 9%: a estimativa linear dá +3,35%, o exato dá +3,49% (P = 1.000/1,09 + 1.000/1,09^10 = 1.339,8 contra 1.294,63). Para um choque de +3 p.p. (13%): estimativa −10,04%, exato −8,89%. Em qualquer dos dois sentidos a aproximação linear *subestima o preço*: subestima o ganho quando o yield cai e superestima a perda quando sobe, e o erro cresce com |Δy|. Convexidade é a correção de segunda ordem; não calcule fórmula, só a ideia e o sinal. *(Fora do material.)*

**Marcação a mercado.** [matfin p.14] Em renda fixa, a duration é o "motor" da MtM: o título é reavaliado a cada dia ao yield que o mercado pede e a variação aparece no valor da posição, mesmo sem venda. Um título do Tesouro tem risco de crédito baixíssimo, mas pode perder valor: o risco é de *taxa de juros* (de mercado), não de calote. Quem carrega o título até o vencimento recebe os fluxos prometidos; quem precisa vender antes, ou marca a posição, realiza ou vê a perda. *(Fora do material, dos fundos:)* a MtM é o que faz a cota de um fundo de renda fixa oscilar; e o mesmo papel pode ser contabilizado "na curva" (custo amortizado) ou a mercado, conforme a intenção de mantê-lo. Para uma carteira: a duration modificada da carteira é a média das Dmod ponderada pelo *valor de mercado* de cada posição, o que dá a perda aproximada de toda a carteira *(fora do material, uma consequência direta da linearidade)*. Exemplo: R$ 600 mil num título de Dmod 2 e R$ 400 mil noutro de Dmod 5 dão Dmod da carteira 0,6·2 + 0,4·5 = 3,2; com alta paralela de 0,5 p.p., ΔP/P ≈ −1,6%, cerca de R$ 16 mil (hipotético; use para checar a leitura). "Paralela" é uma hipótese: a duration assume que todos os yields mexem juntos.

**Ações e growth × value.** [matfin p.14] A mesma lógica vale para renda variável tratada como perpetuidade de fluxos: empresas de crescimento (fluxos concentrados no futuro distante) têm duration alta e sofrem mais quando os juros sobem; empresas maduras, que pagam dividendos altos hoje, têm duration baixa. Uso: só a intuição; o modelo de Gordon e o custo de capital completos estão no módulo 4.

**ALM, só intuição.** *(Fora do material.)* Um banco, fundo de pensão ou seguradora tem ativos (o que recebe) e passivos (o que deve) com durations próprias. Se a duration do ativo é maior que a do passivo, uma alta de juros reduz o ativo mais que o passivo e come o patrimônio; casar as durations (imunização) torna as variações parecidas e protege o patrimônio líquido. Não faça contas; faça o aluno prever o sentido do efeito num caso qualitativo.

**Equívocos a caçar.**
- "Se o título é do governo, não perde valor." Surface: título público prefixado de 10 anos, juros sobem 2 p.p., o que acontece com o valor na carteira? Resposta: cai, sem calote algum.
- "Duration é o prazo do título." Vale só para zero cupom. Surface: pergunte a duration de um título de 3 anos que paga cupons altos todo ano.
- Pesos pelos fluxos nominais em vez dos VPs: ponderar t por FC/ΣFC. Surface: cheque se os pesos somam 1 e se vêm de valores descontados.
- Usar Dmac em vez de Dmod na aproximação, ou misturar semestre com ano (duration em semestres com Δy anual).
- Esquecer o sinal: ΔP/P ≈ −Dmod·Δy; alta de juros dá variação negativa.
- Tratar a aproximação como exata para choques grandes. Surface: peça a estimativa e o preço exato para um choque de 3 p.p. e compare.
- "Título mais longo sempre tem maior duration." É a tendência, mas o cupom e o yield mexem. Evite generalizar sem conferir.

**Analogia.** A gangorra: o centro de massa é o ponto de apoio dos fluxos no tempo; uma alta de juros "pesa" mais sobre o lado distante. Quebra: a gangorra não explica por que o peso é o VP, que muda quando y muda.

**Erros e armadilhas do material.** Nenhum erro de conta nas pp.11-14. A fórmula do slide usa FCt e P(y) em notação de somatório com n períodos, igual à usada na 3.3. O texto de [matfin p.14] diz "inversamente proporcional" ao descrever preço e taxa; é uma relação inversa, não proporcionalidade exata (a relação é convexa).

## Milestones

`node .claude/scripts/course.js milestone 3.6 <id>`:

- `sensibilidade-a-juros`: o aluno explica, a partir de P = Σ FCt/(1+y)^t, por que o preço cai quando o yield sobe, e por que um fluxo distante sofre mais que um próximo. *Prediction, before:* dois investimentos pagam R$ 1.000 no total, um de uma vez em 1 ano e outro em parcelas ao longo de 10 anos; os juros sobem. Qual sofre mais, e por quê? Hunts: a ideia de que o preço só muda se o emissor piorar, e a de que os dois sofrem igual porque pagam o mesmo total.
- `duration-de-macaulay`: o aluno calcula a duration de Macaulay de um fluxo a partir de uma tabela de VP, pesos e prazos, e lê o resultado como prazo médio ponderado. *Application:* o fluxo R$ 1.000 em t = 1 e R$ 1.000 em t = 10, a 10% a.a.; por que o resultado fica abaixo de 5,5? Hunts: pesos pelos fluxos nominais, e prazo médio simples.
- `duration-modificada`: o aluno passa de Dmac a Dmod, aplica ΔP/P ≈ −Dmod·Δy e compara com o preço exato, dizendo por que a estimativa erra (convexidade, só como ideia). *Concept, after:* por que a duration modificada divide a Macaulay por (1+y), e o que Dmod = 5 diz sobre uma alta de 1 p.p.? Hunts: confundir Dmac e Dmod, unidades de período e de Δy, e achar a aproximação exata.
- `marcacao-a-mercado`: o aluno explica a MtM de um título e de uma carteira, por que um título sem risco de crédito perde valor, e a intuição de casar durations de ativo e passivo. *Application:* uma carteira de títulos públicos prefixados marcada a mercado depois de uma alta de juros: o que muda no valor e no que o investidor recebe se carregar até o vencimento? Hunts: confundir risco de crédito com risco de taxa; achar que a perda marcada é necessariamente realizada.

## Fluency

Q10 da lista [matfin-lista p.4]. Enunciado para o tutor dar:

*Considere uma NTN-F sintética: valor de face R$ 1.000; cupom semestral fixo de R$ 50 (equivalente a 10% a.a.); prazo restante de 2 anos (4 cupons remanescentes); yield to maturity (YTM) atual de 12% a.a., equivalente a 6% ao semestre, em juros compostos pela convenção. (a) Calcule o preço atual do título. (b) Calcule a Macaulay Duration em semestres e em anos. (c) Compare a duration calculada com o prazo de vencimento (2 anos). Por que ela é menor? Em que situação seria igual ao prazo?*

O aluno resolve sozinho, à mão com foto, em planilha ou digitando as contas. O tutor só esclarece o enunciado (por exemplo, que o último fluxo inclui cupom e face); não dá a tabela, os pesos, nem diz de qual parte da aula vem cada passo.

**Passes if:**
1. Calcula o preço como VP dos quatro fluxos a 6% ao semestre (a última parcela é 50 + 1.000), com o resultado correto.
2. Calcula a duration de Macaulay pela média dos prazos ponderada pelos VPs (pesos que somam 1), na unidade semestre, e converte para anos dividindo por 2.
3. Na (c), diz que a duration (menor que 2 anos) é menor porque os cupons trazem parte dos fluxos para antes do vencimento, puxando o centro de massa para o presente, e que seria igual ao prazo num título zero cupom.

**Doesn't pass if:** pondera por fluxos nominais em vez de VPs; deixa a duration em semestres e a compara com 2 anos sem converter; usa 12% como taxa semestral ou 6% aplicada a períodos anuais; diz só "porque tem cupom" sem a ideia do centro de massa/peso do VP; ou responde (c) com Dmod no lugar de Dmac.

**Expected answer:** (a) P = 50/1,06 + 50/1,06² + 50/1,06³ + 1.050/1,06⁴ = 47,17 + 44,50 + 41,98 + 831,70 = R$ 965,35 (abaixo da face porque o cupom, 5% ao semestre, é menor que o yield, 6%). (b) Pesos (VP/P): 4,89%, 4,61%, 4,35%, 86,16% (somam 1). Dmac = 1·0,0489 + 2·0,0461 + 3·0,0435 + 4·0,8616 ≈ 3,718 semestres = 1,859 anos (Dmod em semestres seria 3,718/1,06 ≈ 3,507; não é pedida). (c) 1,859 < 2: os três cupons chegam antes do vencimento e pesam cerca de 14% do preço, puxando o centro de massa para a esquerda; seria igual ao prazo se fosse zero cupom (um só fluxo no fim). Rotas alternativas aceitas: planilha ou calculadora financeira, desde que o aluno mostre pesos ou VPs.

**Segunda tentativa** (se o aluno pedir, com a mesma Q10 já feita; dados fixos): *Um título de face R$ 1.000, cupom anual de R$ 80, prazo restante de 3 anos (3 fluxos anuais), YTM de 10% a.a. (a) Calcule o preço. (b) Calcule a Macaulay Duration em anos. (c) Compare com o prazo e explique a diferença; estime a variação percentual do preço se o yield subir 1 p.p.* **Passes if** as mesmas partes valem (preço como VP, duration ponderada por VPs, explicação da (c)) e a estimativa usa Dmod = Dmac/(1+y) com o sinal negativo. **Expected answer:** VPs 72,73; 66,12; 811,42; P = R$ 950,26; pesos 7,65%, 6,96%, 85,39%; Dmac = 0,0765 + 2·0,0696 + 3·0,8539 ≈ 2,777 anos; menor que 3 porque os cupons de R$ 80 chegam antes; Dmod = 2,777/1,10 ≈ 2,525; alta de 1 p.p. dá ΔP/P ≈ −2,5% (cerca de −R$ 24).

## Out of scope

Convexidade como fórmula, imunização com contas, curva de juros e estrutura a termo, precificação de títulos brasileiros com convenção 252 e impostos (a 3.2 cobre as convenções de taxa), o modelo de Gordon e o custo de capital (módulo 4). As questões da lista que tratam de duration e MtM e as demais ficam para a P5; se o aluno perguntar por uma questão da lista, diga que ela vem na prática.

## Next

Unit P5 — Prática — Lista de matemática financeira da ITA. Leave the learner with: se você tivesse de resolver uma lista de questões que misturam taxas, séries, VPL e duration, como decidiria, para cada enunciado, qual ferramenta da matemática financeira usar primeiro?
