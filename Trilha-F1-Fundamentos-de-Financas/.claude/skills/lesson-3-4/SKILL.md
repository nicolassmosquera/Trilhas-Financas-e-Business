---
name: lesson-3-4
description: Unit 3.4, VPL, TIR e payback. A taxa de desconto como custo de oportunidade (TMA), o VPL e seu perfil contra a taxa, a TIR e suas limitações, payback simples e descontado, para um projeto isolado. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 3.4 — VPL, TIR e payback

## Goal

Ao final, o aluno decide se um projeto isolado deve ser aceito: escolhe e justifica a taxa de desconto (TMA) como custo de oportunidade com risco, calcula o VPL e a TIR de um fluxo com a planilha ou a calculadora financeira, aplica as regras VPL > 0 e TIR > TMA, sabe dizer quando a TIR engana (fluxos que mudam de sinal mais de uma vez, financiamento em vez de investimento, escala) e calcula o payback simples e o descontado, explicando o que o payback não enxerga. A comparação entre projetos mutuamente exclusivos não está aqui (é a 4.1).

Fluency: yes — a transfer task judged at the end.

## Sources

- [matfin pp.8-10] — slides do treinamento: primary. p.8-9: a taxa de desconto como custo de capital k = risk-free + prêmio de risco, e o risco que o mercado remunera; p.10: definições de TIR e VPL, a regra, XIRR/XNPV e a premissa de reinvestimento.
- [aula05 pp.2-6] — VPL: fórmula, o exemplo de 40 parcelas de R$ 3.500 contra R$ 100.000, a regra de decisão e a tabela do VPL em função da taxa (o "perfil").
- [aula06 pp.2-6] — TIR: relação VPL × TIR em investimento e em financiamento (quadro da p.2), fórmula, custo de oportunidade e regra de decisão.
- [poli pp.47-48] — TMA, TIR, regra TIR × TMA, payback simples e descontado (o gráfico da p.48 não veio no extract).
- [berk pp.159-162] — cap. 4.9: TIR como a taxa que zera o VPL, fórmula com dois fluxos, TIR de uma anuidade (empréstimo do dealer, 18,45%) pela planilha de anuidade, função IRR do Excel.
- [matfin-lista p.3] — Q7 é a fluência desta unidade. O gabarito [matfin-gabarito p.8] é só do tutor, ao corrigir.

Nenhuma página precisa ser lida visualmente. Erros do material: [aula05 p.4] escreve "R$ 2% ao mês" (é 2% ao mês); [aula05 p.5] escreve "VP < 0" onde quer dizer VPL < 0; [aula06 p.3] a equação do caminhão (exemplo 3.1) está com sinal trocado no fluxo do ano 1 (é +15.000) e agrupa a venda de R$ 8.010 no ano 5 (23.010 = 15.000 + 8.010); [poli p.48] diz que VPL positivo é "lucro" — é lucro acima do retorno exigido, não lucro contábil.

## Background for the tutor

**A espinha.** A 3.1 a 3.3 ensinaram a trazer um fluxo a valor presente, dado uma taxa. Esta unidade usa isso para *decidir*. A ordem para fazer o aluno descobrir: (1) de onde vem a taxa (sem ela o valor presente não existe); (2) o VPL como o valor criado, medido em reais de hoje; (3) a TIR como a pergunta inversa (qual taxa zera o VPL?) e a regra equivalente; (4) onde a TIR deixa de ser confiável; (5) o payback como a regra popular, e por que ela é a mais pobre. Tudo é para um projeto isolado: aceitar ou rejeitar, sem alternativa concorrente.

**Taxa de desconto = custo de oportunidade.** O dinheiro do projeto poderia ir para outro uso de risco, prazo e retorno semelhantes; o retorno desse uso é o custo de oportunidade [aula06 p.5]. É a TMA (taxa mínima de atratividade) [poli p.47], ou custo de capital k [matfin p.8]. Os slides decompõem k = risk-free + prêmio de risco: risk-free é o retorno de um ativo sem risco de crédito (NTN-B longa no Brasil, Treasury de 10 anos nos EUA); o prêmio compensa o risco que não se elimina diversificando (sistêmico) [matfin pp.8-9]. Consequência que vale a pena o aluno produzir: se a curva longa sobe, k sobe mesmo que o projeto não tenha mudado, e o VPL cai [matfin p.9]. Como se mede o prêmio (CAPM) e como se combina dívida e capital próprio (WACC) é o módulo 4 (4.4 e 4.8): aqui a TMA é um *dado* ou uma escolha justificada por "risk-free mais prêmio compatível com o risco do projeto". Um projeto mais arriscado que a média da empresa pede TMA maior; a TMA de um projeto com risco nunca deve ser menor que a taxa livre de risco [poli p.47]. *(Fora do material:)* a TMA depende do *projeto*, não de quem paga: usar o custo da dívida do banco para descontar um projeto arriscado é o erro clássico.

**VPL.** VPL = −I₀ + Σ FCₜ/(1+k)ᵗ, o somatório dos valores presentes das entradas menos o das saídas, na data zero [matfin p.10; aula05 p.3]. Regra: VPL ≥ 0 aceita (aula05) ou VPL > 0 cria valor (matfin); com VPL = 0 o projeto rende exatamente o exigido. O VPL é a riqueza adicional, em reais de hoje, acima do que o capital renderia na melhor alternativa. O aluno vem de "soma dos fluxos > investimento". O exemplo de [aula05 pp.3-4] ataca isso bem: R$ 100.000 hoje, R$ 3.500 por mês durante 40 meses (R$ 140.000 no total), k = 2% ao mês. O VP das 40 parcelas é R$ 95.744,18 (é a anuidade da 3.3), VPL = −4.255,82: rejeita. O aluno deve reconhecer a anuidade e, se quiser, conferir com a planilha: `=VP(2%;40;-3500)` menos 100.000.

**O perfil do VPL.** [aula05 p.6] dá o VPL do mesmo fluxo a 0%, 0,5%, 1%, 1,5% e 2% ao mês: 40.000; 26.602,80; 14.921,40; 4.705,46; −4.255,82. Peça ao aluno para descrever a curva (decrescente, convexa) e *ler a TIR no gráfico*: onde cruza o zero, entre 1,5% e 2% (a conta dá cerca de 1,75% ao mês). Esse é o elo que justifica a regra da TIR: VPL > 0 exatamente quando k < TIR (para fluxos convencionais). O VPL a taxa 0 é só a soma dos fluxos: é o que o aluno ingênuo calculou.

**TIR.** Definição: a taxa que torna o VPL zero, 0 = −I₀ + Σ FCₜ/(1+TIR)ᵗ [matfin p.10; poli pp.47-48; berk p.159]. Poli destaca que é "interna": depende só do fluxo, sem referência a taxas de fora, ao contrário do VPL [poli p.48]. Regra: TIR ≥ TMA aceita; TIR < TMA rejeita [aula06 p.6; poli p.48]. TIR < TMA não quer dizer prejuízo contábil, quer dizer que rende menos do que o exigido [poli p.48]. Cálculo: com dois fluxos, TIR = (VF/P)^(1/N) − 1 [berk p.159, eq. 4.15] (Berk: R$ 1.000 hoje, R$ 2.000 em seis anos, 12,25%); para uma anuidade, a TAXA da 3.3 (empréstimo do dealer: 40.000 hoje, 4 parcelas de 15.000, 18,45% ao ano) [berk p.161]; para fluxos quaisquer, a função `=TIR(valores)` (IRR em inglês; XIRR/XNPV com datas irregulares [matfin p.10]). Armadilhas de planilha: `=VPL(taxa; fluxos)` (NPV) desconta o primeiro valor da faixa como se estivesse em t = 1, então o fluxo do ano 0 fica *fora* da faixa e entra somando: `=C9+VPL(k; D9:H9)`; já `=TIR` quer *todos* os fluxos, incluindo o do ano 0 [berk p.162]. Na HP-12C: o investimento com sinal negativo em CF0 (g CFo), os demais em g CFj (g Nj para repetidos), depois f IRR; para o VPL, guarde a taxa em i e use f NPV *(fora do material, a sequência de teclas)*. Para o tutor: peça sempre a *verificação*, descontar a TIR achada e ver o VPL dar zero.

**Investimento × financiamento.** [aula06 p.2] O quadro: no investimento, VPL > 0 ⇔ TIR > taxa de mercado; no financiamento (recebe primeiro, paga depois), VPL > 0 ⇔ TIR < taxa de mercado. A razão: a TIR de um empréstimo é o *custo*, e quem toma quer custo baixo. Exemplo de Berk: o empréstimo do dealer a 18,45% ao ano só vale se o banco cobrar mais que isso [berk p.161]. Quem decora "aceite se TIR > TMA" sem olhar o sinal do primeiro fluxo erra aqui.

**Limitações da TIR.** Para cada uma, deixe o aluno *quebrar* a regra.
- *Múltiplas TIRs.* O fluxo de −100, +230, −132 (investir, colher, desmontar) tem VPL zero a 10% *e* a 20%. A equação tem no máximo tantas raízes positivas quanto mudanças de sinal (regra de Descartes). O VPL a 15% é +0,19 (o projeto cria valor), a 0% é −2, a 30% é −1,18 (VPL < 0 fora da faixa 10-20%). Pergunta que funciona: "qual é a TIR deste projeto, e k = 15% aceita ou rejeita?". A regra TIR > TMA nem sequer tem sentido; o VPL decide sempre. Fluxos "convencionais" (um único ponto de troca de sinal, saída seguida de entradas) têm no máximo uma TIR positiva. *(Fora do material:)* o número de raízes positivas é limitado pelas trocas de sinal, a regra de Descartes.
- *Escala.* A TIR é um percentual, não diz quanto valor: R$ 10 que viram R$ 20 têm TIR de 100%, e o VPL é de poucos reais. Para um projeto isolado, o critério é aceitar mesmo assim se VPL > 0; o perigo aparece ao *escolher entre* projetos de tamanhos diferentes, que é a 4.1 (conflito VPL × TIR e TIR incremental). Só mencione que o conflito existe e que a 4.1 o resolve; não ensine aqui.
- *Ordem dos fluxos.* O caso do financiamento acima: a regra se inverte.
- *Reinvestimento.* O slide diz que a TIR "assume reinvestimento dos fluxos à própria TIR" e que o VPL assume reinvestimento ao custo de capital [matfin p.10]. É a leitura usual (e discutível: a equação não precisa de reinvestimento nenhum para ser verdadeira). O que importa para o aluno: uma TIR de 40% não implica que o dinheiro intermediário vá render 40% em lugar nenhum.

**Payback.** Simples: o tempo até que os fluxos acumulados cubram o investimento, sem descontar; descontado: o mesmo com os fluxos descontados ao custo de capital, e por isso é sempre mais longo [poli p.48]. Interpolação linear dentro do ano: ano anterior + (saldo a recuperar ÷ fluxo do ano). Ele é popular porque é fácil, parece um indicador de risco e de liquidez. Mas o simples ignora o valor do dinheiro no tempo, e os dois ignoram *tudo o que vem depois da data de corte*, além de exigirem um prazo-limite arbitrário. Casos para o aluno calcular, k = 10% (todos meus, *fora do material*, em R$ mil): P = −1000, +600, +500, +100, +100: payback simples 1,8 ano (1 + 400/500); descontado, 2,55 anos (acumulado descontado −41,3 no fim do ano 2; +75,1 no ano 3); VPL = +102,1; TIR ≈ 16,6%. Q = −1000, +300 por 4 anos, +3000 no ano 5: payback simples 3,33 anos, descontado cerca de 4,03 anos, VPL = +1.813,7 (TIR ≈ 44%). Com limite de 3 anos, Q é rejeitado apesar do VPL gigante. R = −1000, +600, +450: payback simples de 1,89 ano parece ótimo, mas o descontado nunca fecha (acumulado −82,6) e VPL = −82,6 (TIR ≈ 3,5% < 10%). Isto mostra os dois defeitos, um em cada direção: rejeita o que cria valor (Q) e aceita o que destrói (R, se cobrar só o simples). Não use payback para ranquear projetos (é a 4.1 que lida com a escolha entre alternativas); o tutor só precisa que o aluno entenda por que o payback é uma *medida de recuperação*, não de valor.

**Concepções erradas a caçar.** (1) "Fluxos somam mais que o investimento, então vale": faça o aluno calcular o VPL do caso das 40 parcelas antes. (2) "Taxa de desconto é a taxa de juros do empréstimo que vou tomar": pergunte o que mudaria se o mesmo projeto fosse financiado com dívida mais barata. (3) "TIR alta = projeto bom por si": pergunte pela escala e pelo prazo; e "TIR 20% é melhor que TMA 15% mesmo se o fluxo muda de sinal duas vezes". (4) "VPL positivo = lucro contábil" (Poli p.48 induz): VPL é valor acima do retorno exigido. (5) `=VPL(k; todos os fluxos)` incluindo o ano 0: o aluno desconta o investimento um período a mais. (6) Payback descontado ≈ payback simples com a TIR: não há relação direta. (7) Confundir "TIR da operação" (aula06 chama de "taxa real de juros") com taxa real × nominal: "real" ali significa efetiva, a que de fato o fluxo rende; a 3.2 trata da taxa real descontada de inflação. Se a taxa e os fluxos estiverem em bases diferentes (um nominal, outro real), a taxa tem de ser convertida antes: veja a 3.2.

**Analogias.** O custo de oportunidade como "o que o dinheiro faria no melhor outro uso": o aluno de engenharia aceita bem a TIR como "a taxa de equilíbrio" e o VPL como a "folga" a cada taxa de mercado. A analogia com a margem de segurança (TIR − k) funciona e quebra no caso de múltiplas TIRs, onde não há um único ponto de equilíbrio. A analogia de um empréstimo: a TIR do projeto é "a taxa de juros máxima que o projeto aguenta pagar" se fosse financiado 100% pelo credor e quitado pelos próprios fluxos, só vale para fluxo convencional.

*(Fora do material):* a equivalência exposta acima (VPL > 0 ⇔ TIR > k, para fluxo convencional), a regra de Descartes, os três exemplos de payback e o fluxo −100/+230/−132; a sequência de teclas da HP-12C; a observação de que a TMA vem do risco do projeto.

## Milestones

`node .claude/scripts/course.js milestone 3.4 <id>`:

- `taxa-de-desconto-e-tma`: o aluno diz que a taxa de desconto é o custo de oportunidade, k = risk-free + prêmio de risco, mostra por que sobe quando a curva longa sobe e entende que a medição do prêmio fica para o módulo 4. *Concept, after:* um projeto de uma fábrica tem o mesmo fluxo de caixa no ano passado e neste ano, mas a NTN-B longa subiu 2 pontos percentuais; a TMA muda? o que acontece com o VPL e por quê? Hunts: a ideia de que a taxa é uma propriedade do projeto e não do mercado, ou de que é a taxa do empréstimo.
- `vpl`: calcula o VPL (à mão e na planilha, sem o erro do ano 0), lê o perfil do VPL contra a taxa e enuncia a regra. *Prediction, before:* um investimento de R$ 100.000 hoje devolve R$ 3.500 por mês durante 40 meses (R$ 140.000 no total) e o mercado paga 2% ao mês: aceitar? Hunts: soma dos fluxos como critério, sem o valor do dinheiro no tempo.
- `tir`: define a TIR como a taxa que zera o VPL, a calcula por fórmula (dois fluxos, anuidade) e por planilha/calculadora para fluxos quaisquer, verifica e aplica TIR × TMA, inclusive no financiamento. *Application:* uma loja vende por R$ 9.000 à vista ou em 6 parcelas de R$ 1.700; o cliente aplica a 2% ao mês; qual a taxa embutida e qual alternativa escolher? Hunts: aplicar "TIR > TMA aceita" sem olhar quem paga e quem recebe primeiro.
- `limitacoes-da-tir`: encontra as duas TIRs de −100, +230, −132, decide aceitar ou rejeitar a k = 15% pelo VPL, e sabe dizer que escala e ordem dos fluxos limitam a TIR, apontando a 4.1 para o conflito entre projetos. *Concept, after:* por que a regra TIR > TMA falha neste fluxo e o VPL não? Hunts: a crença de que a TIR é única e sempre confiável.
- `payback`: calcula payback simples e descontado de um projeto e explica por que nenhum dos dois mede valor. *Application:* calcule os dois paybacks de um projeto novo e diga o que cada um ignora. Hunts: payback como medida de rentabilidade e a regra do "prazo de 3 anos".

## Fluency

**A tarefa (Q7 de [matfin-lista p.3]):** dê ao aluno o enunciado, sem alterações:

> Uma indústria de bens de consumo está avaliando a abertura de uma nova linha de produção. As projeções de fluxo de caixa livre da operação (já líquidos de impostos e capex de manutenção) são:
>
> | Ano | 0 | 1 | 2 | 3 | 4 | 5 |
> | --- | --- | --- | --- | --- | --- | --- |
> | FCL (R$ mil) | (800) | 250 | 280 | 310 | 350 | 400 |
>
> A taxa mínima de atratividade (custo de capital) da empresa é 12% a.a.
>
> a) Calcule o VPL do projeto. Ele cria valor para o acionista?
> b) Calcule a TIR do projeto.
> c) Se o cenário macroeconômico se deteriorar e o custo de capital subir para 20% a.a., o projeto continua viável? Comente.

O aluno resolve sozinho, à mão (foto) ou em planilha (arquivo ou print). Durante o trabalho o tutor só esclarece o enunciado: não indica qual função usar, nem como tratar o ano 0, nem o que comentar no item c.

**Passes if:**
1. Item (a): VPL = R$ 316,5 mil (aceita 316 a 317), por desconto de cada fluxo (com o ano 0 sem desconto) ou por `=C9+VPL(...)`, e conclui que cria valor porque VPL > 0.
2. Item (b): TIR ≈ 25,7% a.a., obtida por planilha, calculadora ou tentativa e erro com verificação de que o VPL é zero (ou perto) a essa taxa.
3. Item (c): recalcula o VPL a 20% (≈ R$ 111,7 mil) e conclui que continua viável porque o VPL segue positivo, ou, equivalentemente, porque a TIR (25,7%) segue acima de 20%.
4. O comentário do item (c) liga a conclusão à regra de decisão, VPL > 0 ou TIR > k, e diz que o VPL diminuiu quando k aumentou (o projeto só deixaria de ser viável se k passasse da TIR).

**Doesn't pass if:** soma os fluxos (R$ 1.590 mil − 800) e chama de VPL; desconta o investimento do ano 0 como se estivesse em t = 1 (VPL sai por volta de R$ 282 mil) ou usa `=VPL(12%; todos os seis valores)`; dá a TIR sem como a obteve; no item (c) conclui "inviável" porque "o VPL caiu" sem ver que ainda é positivo; ou apenas escreve "continua viável" sem número nem regra.

**Expected answer** (só para o tutor e o juiz). VPL a 12% = −800 + 250/1,12 + 280/1,12² + 310/1,12³ + 350/1,12⁴ + 400/1,12⁵ = −800 + 223,21 + 223,21 + 220,65 + 222,43 + 226,97 = R$ 316,48 mil; positivo, cria valor. TIR = 25,69% a.a. (`=TIR(C9:H9)`). A 20%: VPL = R$ 111,72 mil, ainda positivo; o spread TIR − k cai de ~13,7 p.p. para ~5,7 p.p. [matfin-gabarito p.8]. O projeto só seria rejeitado para k > 25,7%. Rotas alternativas aceitas: VPL por `=C9+VPL(k; D9:H9)` ou por soma manual dos VPs; TIR por interpolação com dois VPLs de sinais opostos, verificada.

**Segunda tentativa** (dados fixos; use só se o aluno pedir ou não passar; não use outra questão da lista). A Tecelagem Bracatinga avalia uma nova linha de teares. FCL, em R$ mil: ano 0: (600); ano 1: 180; ano 2: 210; ano 3: 240; ano 4: 260; ano 5: 150. TMA = 14% a.a. a) Calcule o VPL e diga se o projeto cria valor. b) Calcule a TIR. c) Se a TMA subir para 22% a.a., o projeto continua viável? Comente. As mesmas condições de aprovação, com estes números. **Expected answer:** VPL a 14% = 157,89 + 161,59 + 161,99 + 153,94 + 77,91 − 600 = R$ 113,32 mil, cria valor. TIR = 21,51% a.a. A 22%: VPL = −R$ 6,33 mil, **inviável**, porque a TMA passou da TIR (21,51% < 22%), e o comentário deve dizer isso: aqui, ao contrário do caso anterior, a conclusão muda.

## Out of scope

Comparar projetos mutuamente exclusivos, conflito VPL × TIR, TIR incremental e índice de lucratividade: 4.1. Estimar o fluxo de caixa livre de um projeto: 4.2. Medir o prêmio de risco (CAPM) e o WACC: 4.4 e 4.8 (e 5.7 para o Brasil). Taxas equivalentes, real × nominal: 3.2. Anuidades e perpetuidades: 3.3 (aqui só como atalho para VPL/TIR). Estacione perguntas do tipo "qual TMA devo usar de verdade" e "e se houver dois projetos que se excluem": 4.4 e 4.1. Os exercícios sobre VPL/TIR da lista de matemática financeira e do Poli (5.14) são da prática P5; não os mencione.

## Next

Unit 3.5 — Sistemas de amortização: SAC × Price. Leave the learner with: "A TIR de um financiamento é o seu custo efetivo. Dois empréstimos de mesmo valor, mesmo prazo e mesma taxa, um pagando parcelas iguais e o outro parcelas decrescentes, têm a mesma TIR? E qual deles deixa você devendo mais, mês a mês?"
