---
name: lesson-p1
description: Unit P1, Prática — o fluxo de pagamentos de uma empresa nova. Integra o módulo 1: o aluno monta, para um e-commerce que vende no Brasil e nos EUA, o mix de recebimento, as taxas por meio, o calendário de caixa, a escolha entre antecipar e tomar crédito e o caminho dos pagamentos, devoluções e contestações. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit P1 — Prática — o fluxo de pagamentos de uma empresa nova

## Goal

Ao fim, o aluno, diante de uma empresa que vende nos dois países, desenha sozinho o mapa de recebimento: para cada meio de pagamento, quanto da venda é recebido, quem fica com quanto no caminho (emissor, bandeira, credenciador ou PSP, banco) e em quantos dias o dinheiro chega; transforma isso em um calendário de caixa e em um prazo médio de recebimento; decide, com contas, entre antecipar recebíveis e tomar crédito; e diz por onde saem os pagamentos a fornecedores e o que acontece com devoluções e contestações. Nada aqui é conceito novo: é a 1.1 a 1.7 trabalhando juntas.

Fluency: yes — outra empresa, o mapa mensal completo de recebimento, feito sozinho.

## Sources

Esta unidade usa o que o módulo ensinou. Abra só o que o aluno precisar rever.

- [pix-reg p.60] — arts. 87-C e 87-D: tarifa de transação de compra pode ser cobrada do recebedor; de transferência, do pagador (1.2).
- [pix-reg p.38] — Mecanismo Especial de Devolução (1.2).
- [pix-auto pp.46-48] — MED e ressarcimento da recorrência; [pix-auto pp.33-42] agendamento e liquidação (1.3).
- [ach pp.2-5] — ACH credit e debit, papéis e prazos em dias bancários; [ach-vol p.1] Same Day ACH (1.3).
- [fb-cobranca pp.1-13] — boleto registrado, baixa e liquidação (1.4).
- [visa p.10] e [ma pp.14, 16] — quatro partes, intercâmbio, MDR (1.5); [bcb-cartoes p.8] custos do emissor, incluindo fraude e chargeback.
- [cmn-4734 pp.1-2, 4] — antecipação, desconto, garantia, registro de recebíveis (1.5).
- [reg-ii p.3] e [reg-ii p.4] — teto do débito (21 centavos + 5 pontos-base, mais 1 centavo de ajuste de fraude) e isenção abaixo de US$ 10 bilhões (1.6).

Nenhuma página precisa ser lida em imagem.

## Background for the tutor

**O formato.** É uma prática: o aluno trabalha, você pergunta. Apresente o caso da Torra Nova (abaixo) por partes, uma por marco, e deixe o aluno produzir a tabela de cada parte; não entregue a tabela pronta. Os números do caso são **premissas do enunciado**, inventadas por mim *(fora do material)*: taxas de PSP, de credenciador e de antecipação são plausíveis, não são dados de nenhuma fonte, e o aluno deve tratá-las assim (e dizer isso na resposta). O que vem de fonte é a regra: quem cobra de quem, o teto do débito americano, o registro dos recebíveis, os prazos de Pix Automático, boleto e ACH. Quando uma premissa faltar, o aluno a declara; isso conta a favor dele.

**O caso.** A *Torra Nova* é uma loja online de cafés especiais torrados em Minas Gerais, que vende no Brasil e nos EUA (entrega a partir de um armazém em Ohio, contratado por terceiros; ignore o frete e os impostos, que são das unidades dos módulos 4 e 5). Em um mês típico:

- Brasil: R$ 250.000 em 2.500 pedidos (ticket R$ 100). Mix: Pix 40%, cartão de crédito à vista 20%, cartão parcelado lojista em 3x sem juros 25%, boleto 5%, assinatura mensal por Pix Automático 10%.
- EUA: US$ 60.000 em 1.500 pedidos (ticket US$ 40). Mix: cartão de crédito 65%, cartão de débito 25%, ACH debit 10%.
- Premissas de preço, Brasil: Pix, 0,8% do valor (PSP, que repassa na hora, D+0); crédito à vista, MDR 2,6% (intercâmbio 1,7%, taxa de bandeira 0,10%), liquidado em D+30; parcelado, MDR 3,4% sobre o total (intercâmbio 2,0%, bandeira 0,10%), parcelas iguais em D+30, D+60 e D+90; boleto, R$ 2,20 por boleto liquidado, o cliente paga em média 2 dias depois de emitido e o dinheiro entra no dia útil seguinte (3 dias desde o pedido); Pix Automático, R$ 1,10 por cobrança, na data da liquidação (D+0 do ciclo).
- Premissas de preço, EUA: um PSP cobra 2,9% + US$ 0,30 por transação, crédito ou débito (preço único); intercâmbio do crédito 1,8% + US$ 0,10; taxa de bandeira 0,14% sobre o valor; débito de emissores todos acima de US$ 10 bilhões, sem o ajuste de fraude; o PSP paga ao lojista em D+2 (cartão); ACH debit a 0,8% do valor, pago ao lojista em D+3.

**Resultados que você deve ter na mão (não os entregue; use-os para julgar).**

*Taxas por meio, Brasil.* Pix: R$ 800, líquido R$ 99.200. Crédito à vista: MDR R$ 1.300 (R$ 850 ao emissor, R$ 50 à bandeira, R$ 400 ao credenciador), líquido R$ 48.700. Parcelado: MDR R$ 2.125 (R$ 1.250 / R$ 62,50 / R$ 812,50), líquido R$ 60.375, em três de R$ 20.125. Boleto: 125 boletos, R$ 275, líquido R$ 12.225. Pix Automático: 250 cobranças, R$ 275, líquido R$ 24.725. Total de taxas R$ 4.775 (1,91%); líquido R$ 245.225.

*Taxas por meio, EUA.* Crédito (975 pedidos, US$ 39.000): PSP cobra US$ 1.423,50; intercâmbio US$ 799,50; bandeira US$ 54,60; fica com o PSP US$ 569,40; líquido US$ 37.576,50. Débito (375 pedidos, US$ 15.000): PSP cobra US$ 547,50; teto de intercâmbio 0,21 + 0,0005 × 40 = US$ 0,23, ou US$ 86,25; bandeira US$ 21; fica com o PSP US$ 440,25; líquido US$ 14.452,50. ACH (150 pedidos, US$ 6.000): US$ 48; líquido US$ 5.952. Total de taxas US$ 2.019 (3,37%); líquido US$ 57.981.

*A lição escondida do débito.* O teto do débito baixa o custo do emissor, mas o lojista só vê isso se o preço for intercâmbio mais margem; com preço único de PSP, quem fica com a diferença é o PSP (aqui, US$ 440,25 contra US$ 569,40 no crédito, em volumes bem diferentes: por pedido, US$ 1,17 no débito e US$ 0,58 no crédito). Deixe o aluno descobrir isso comparando a margem por pedido. A negociação de "interchange-plus" é conhecimento seu *(fora do material)*.

*Calendário (dia 0 = o mês de vendas, todas ao mesmo tempo, aproximação deliberada).* Brasil: D+0 R$ 123.925 (Pix e assinatura); D+3 R$ 12.225; D+30 R$ 68.825 (crédito à vista mais a primeira parcela); D+60 R$ 20.125; D+90 R$ 20.125. Soma R$ 245.225. Prazo médio ponderado pelo líquido: 20,9 dias. Saldo médio de recebíveis em aberto = soma dos (líquido × dias) ÷ 30 = R$ 5.120.175 ÷ 30 = R$ 170.672,50. EUA: D+2 US$ 52.029 (crédito e débito), D+3 US$ 5.952. Prazo médio 2,1 dias; saldo médio US$ 4.063,80. O ponto: o prazo médio brasileiro é cerca de dez vezes o americano (20,9 contra 2,1 dias), e quase todo o peso está no parcelado e no crédito à vista.

*Caixa e estoque.* Premissa: o café verde é pago ao produtor na compra e passa 40 dias entre a compra e a venda. Então o dinheiro gasto numa saca volta, em média, 40 + 20,9 ≈ 61 dias depois no Brasil e 40 + 2,1 ≈ 42 nos EUA. Isso é só uma amostra do ciclo financeiro; o conceito completo vem na unidade do módulo 4 (não o ensine). Aceite o raciocínio simples de "quantos dias entre pagar e receber".

*Antecipar ou emprestar (marco 4).* A Torra Nova precisa de R$ 60.000 em 15 dias para um lote de café. Opções com premissas: antecipar com desconto simples de 2,0% ao mês sobre o líquido (o desconto de uma parcela é 2,0% × meses que faltam); capital de giro bancário a 2,8% ao mês por 30 dias; oferecer 3% de desconto no Pix a clientes (efeito incerto, não resolve em 15 dias). Resposta de referência: antecipar primeiro o que vence mais cedo, que é o mais barato por real recebido. Para receber R$ 60.000 líquidos antecipando recebíveis de D+30 (desconto 2%), o valor de face é 60.000 ÷ 0,98 = R$ 61.224,49, custo R$ 1.224,49. O empréstimo de R$ 60.000 a 2,8% custa R$ 1.680 em 30 dias. Antecipar as parcelas de D+90 custaria 6%, pior que o banco: o aluno precisa ver que o custo cresce com o prazo que se encurta. Condições: os recebíveis precisam estar registrados e livres de ônus; a mesma parcela não pode ser cedida duas vezes [cmn-4734 pp.1-2]; antecipar não cria dinheiro, só traz para hoje o de amanhã, e o mês seguinte tem menos entrada. Nos EUA não há equivalente de mercado como no Brasil, porque o PSP já paga em D+2; adiantamento de caixa pelo PSP existe *(fora do material)*.

*Pagar, devolver, contestar (marco 5).* Pagamentos: o produtor brasileiro recebe um Pix de R$ 60.000 a partir da chave CNPJ (transferência; tarifa só do pagador, nunca do recebedor, [pix-reg p.60]); o pagamento sai da conta dela e não há MDR nem intercâmbio, só a tarifa do banco, se houver. Nos EUA, a embalagem de US$ 5.000 do fornecedor vai por ACH credit: dois dias bancários, ou Same Day ACH se urgente [ach pp.2-5, ach-vol p.1]. Devolução ao cliente: no Pix, o reembolso é um novo Pix de devolução, que sai do saldo do lojista; não existe "chargeback" no Pix, mas o banco do pagador pode acionar o Mecanismo Especial de Devolução em fraude [pix-reg p.38]. No cartão, o estorno volta pelo credenciador; se a taxa já cobrada não é devolvida depende do contrato *(fora do material)*: pergunte ao aluno qual premissa ele assume. Premissa do caso: o PSP americano não devolve a taxa em reembolsos. Contestação (chargeback): premissa de 0,6% dos pedidos de cartão americanos (1.350 pedidos: 8 casos), e uma tarifa de US$ 15 por caso. Cada caso custa o valor da venda (US$ 40) mais a tarifa: 8 × 55 = US$ 440, além do café já enviado, que não volta. O emissor decide a disputa; o lojista só tem a prova de entrega. Custos de fraude e chargeback do lado do emissor: [bcb-cartoes p.8].

**Onde o aluno costuma errar (e como fazer aparecer).**
1. Soma "taxa" de meios diferentes como se fosse o mesmo número: Pix 0,8% e boleto R$ 2,20 fixo. Peça o custo por pedido e em porcentagem do valor para cada meio; o boleto de R$ 100 custa 2,2%, não "quase nada".
2. Atribui a bandeira o intercâmbio ou o MDR. Pergunte quem recebe cada fatia; use [visa p.10].
3. Aplica o teto do débito ao crédito, ou ao cartão da cooperativa pequena, ou usa o percentual puro. Pergunte qual emissor isso cobre e como o teto varia com o valor.
4. Calcula o prazo médio sem ponderar pelo valor, ou conta D+30/60/90 do parcelado como um prazo único de 30 dias. Peça a média pelo valor.
5. Trata a antecipação como lucro ou como grátis; ou compara a taxa do mês com a do ano sem converter. Peça o custo em reais e em percentual da venda.
6. Confunde "tenho no extrato" com "recebi": aprovação no cartão, boleto pago, ACH enviado. Peça em qual dia o saldo é dele.
7. Trata o Pix como sem custo para o lojista: o PSP cobra do recebedor numa compra.

**Analogia que serve:** o mapa do caixa é uma "tubulação" com um registro por meio: cada meio é um cano com um diâmetro (taxa) e um comprimento (dias). Quebra quando se esquece que o parcelado lojista é um cano que entrega aos poucos, e que quem paga o comprimento no Brasil é o lojista.

**Armadilhas do material.** A premissa de taxa de PSP, de bandeira e do mix é nossa, não de fontes. O teto americano de débito [reg-ii p.3] tem um ajuste de 1 centavo condicionado aos padrões de fraude; o caso diz "sem o ajuste". Não importe números de outras unidades do módulo: as cifras da 1.5 (MDR, antecipação) eram dos casos daquela aula.

## Milestones

`node .claude/scripts/course.js milestone P1 <id>`:

- `mix-de-recebimento`: o aluno traduz o enunciado da Torra Nova numa tabela de cada país (meio, valor do mês, número de pedidos) e nomeia, para cada meio, as partes e o trilho (Pix no SPI, Pix Automático, boleto na base centralizada, cartão de crédito e débito, ACH). *Concept, after:* "Agora que a tabela está montada e as contas por meio estão feitas: em qual país, e em qual meio, a Torra Nova paga mais para receber, e o meio mais barato 'no papel' é também o mais barato por pedido?" Hunts: a crença de que o custo do Brasil é sempre mais alto, ou de que o meio mais barato "no papel" também é o mais barato por pedido.
- `taxa-por-meio`: a tabela de quem fica com quanto, em cada meio e país: taxa em reais e em percentual, líquido que chega à Torra Nova e a decomposição entre emissor, bandeira, credenciador/PSP ou banco. *Application:* "Monte a tabela do Brasil e a dos EUA. Em qual meio o PSP americano ganha mais por pedido, e por quê?" Hunts: o intercâmbio visto como receita da bandeira; o teto do débito aplicado sem a fórmula; a taxa fixa por boleto esquecida em percentual.
- `calendario-e-giro`: o calendário de entrada (em que dia cada reais chega), o prazo médio ponderado e o saldo médio de recebíveis em aberto para cada país, e a ligação com o ciclo da empresa (café pago 40 dias antes da venda). *Prediction, before:* "Os dois países vendem em dinheiro de verdade no mesmo mês. Quantos dias, em média, você acha que o dinheiro da Torra Nova leva para chegar em cada país?" Hunts: o prazo "de tabela" do cartão (D+30) tomado como o prazo médio da empresa.
- `antecipar-ou-emprestar`: o aluno escolhe, com contas, como levantar R$ 60.000 em 15 dias (antecipar recebíveis, capital de giro, incentivar Pix), diz o custo de cada opção em reais e em percentual e as condições (registro dos recebíveis, ônus, mês seguinte mais fraco). *Application:* "Qual é a opção mais barata e em que ordem você antecipa as parcelas?" Hunts: antecipar as parcelas de maior prazo primeiro; ignorar que a antecipação encolhe o caixa futuro; tratar o desconto como "taxa do mês" sem ver o prazo.
- `pagar-devolver-contestar`: o aluno desenha as saídas e os retornos: Pix ao produtor, ACH ao fornecedor americano, reembolsos e chargebacks, quem decide, quanto custa e em quantos dias. *Concept, after:* "O cliente do Pix diz que não recebeu o café; o cliente do cartão americano diz o mesmo. O que o lojista pode perder em cada caso, e o que a Torra Nova teria de ter guardado para se defender?" Hunts: "no Pix não há risco de contestação"; "o chargeback devolve a taxa também".

## Fluency

Dê ao aluno este caso, por escrito. Os números são premissas do enunciado.

> A *Cantil Co.*, de Curitiba, vende garrafas térmicas pela internet, no Brasil e nos EUA. Num mês típico, considere que todas as vendas ocorrem no dia 0.
>
> **Brasil:** R$ 300.000 em pedidos de R$ 150. Pix 50%, cartão de crédito parcelado lojista em 6x sem juros 30%, boleto 20%. O PSP cobra 0,9% do valor do Pix e o repassa em D+1. O parcelado tem MDR de 4,2% sobre o total (intercâmbio 2,2%, taxa de bandeira 0,10%), em seis parcelas iguais liquidadas em D+30, D+60, ..., D+180. O boleto custa R$ 3,00 por boleto liquidado; o cliente o paga em média 3 dias depois de emitido e o dinheiro entra no dia útil seguinte (D+4).
>
> **EUA:** US$ 80.000 em pedidos de US$ 50. Crédito 75%, débito 15%, ACH debit 10%. Um PSP cobra 2,9% + US$ 0,30 por transação de cartão (crédito ou débito) e paga em dois dias; o ACH custa 0,8% e é pago em D+4. Intercâmbio do crédito: 1,8% + US$ 0,10; taxa de bandeira: 0,14% do valor; os cartões de débito são todos de emissores com mais de US$ 10 bilhões em ativos, sem o ajuste de fraude.
>
> Desenhe o mapa mensal de recebimento de cada país: (a) para cada meio, o que a Cantil Co. recebe líquido e quem fica com o resto, linha a linha, de modo que a soma das taxas feche; (b) em quantos dias, em média, o dinheiro de cada país chega (média ponderada pelo valor líquido); (c) quanto do líquido do Brasil já está no caixa até o dia 30 (inclusive); (d) uma frase de recomendação ao dono: onde está o maior custo e onde está a maior espera, e o que ele faria sobre a espera, com um número.

Feito por escrito, digitado ou com contas à mão em foto. O tutor pode esclarecer o enunciado e a convenção de que tudo ocorre no dia 0, mas não dá o esquema, não lembra regras de nenhum meio e não diz se está certo antes da versão final. O aluno declara as premissas que faltarem.

**Passes if:**
1. *O mapa fecha.* Para cada meio nos dois países, apresenta o líquido recebido e o repasse entre as partes sem dinheiro "criado" ou "perdido": no Brasil as taxas somam R$ 6.330 e, no crédito, se repartem entre emissor, bandeira e credenciador; nos EUA somam US$ 2.584, repartidas entre emissor, bandeira, PSP (e o PSP fica com a taxa do ACH). Não atribui intercâmbio nem MDR à bandeira.
2. *O teto do débito está certo.* Usa a fórmula com o valor do pedido (21 centavos + 5 pontos-base) e chega a um intercâmbio de débito por pedido compatível com US$ 0,235 (aceita US$ 0,245 só se declarar o ajuste de fraude como premissa) e mostra que o PSP, com preço único, fica com a diferença.
3. *Os dias estão corretos.* Calcula o prazo médio ponderado pelo líquido de cada país, com valores próximos aos esperados (Brasil ≈ 32 dias; EUA ≈ 2,2 dias), e o líquido já recebido até o dia 30 no Brasil, compatível com o esperado, mostrando a conta ou o calendário.
4. *A recomendação se sustenta.* Aponta o parcelado em 6x como a maior espera no Brasil e o cartão como maior custo nos EUA (em reais), e propõe uma ação sobre a espera (por exemplo, antecipar ou reduzir o parcelamento, ou empurrar o Pix) com custo ou efeito numérico coerente com as premissas dadas e declaradas.

**Doesn't pass if:** soma as taxas sem fechar; atribui o intercâmbio à bandeira; aplica o teto americano como percentual puro ou ao crédito; usa D+30 como prazo único do parcelado de seis parcelas; calcula a média simples dos prazos dos meios, sem ponderar; esquece que o boleto tem tarifa fixa por unidade; ou entrega só números, sem dizer quem fica com cada parte.

**Expected answer:**
*Brasil (R$ 300.000).* Pix R$ 150.000: taxa R$ 1.350 (PSP), líquido R$ 148.650, D+1. Parcelado 6x R$ 90.000: MDR 4,2% = R$ 3.780 (emissor R$ 1.980, bandeira R$ 90, credenciador R$ 1.710), líquido R$ 86.220, seis de R$ 14.370 em D+30 … D+180 (prazo médio 105). Boleto R$ 60.000 (400 boletos): tarifa R$ 1.200 (banco), líquido R$ 58.800, em D+4. Total de taxas R$ 6.330 (2,11%); líquido R$ 293.670. Prazo médio ponderado: (148.650 × 1 + 86.220 × 105 + 58.800 × 4) ÷ 293.670 = 9.436.950 ÷ 293.670 ≈ 32,1 dias. Até o dia 30 inclusive: 148.650 + 58.800 + 14.370 = R$ 221.820 (75,5% do líquido).
*EUA (US$ 80.000).* Crédito US$ 60.000 (1.200 pedidos): PSP cobra 1.740 + 360 = US$ 2.100; intercâmbio 1.080 + 120 = US$ 1.200; bandeira US$ 84; PSP fica com US$ 816; líquido US$ 57.900. Débito US$ 12.000 (240 pedidos): PSP cobra 348 + 72 = US$ 420; intercâmbio 240 × (0,21 + 0,0005 × 50) = 240 × 0,235 = US$ 56,40; bandeira US$ 16,80; PSP fica com US$ 346,80; líquido US$ 11.580. ACH US$ 8.000: US$ 64 (PSP, sem custo informado); líquido US$ 7.936. Total de taxas US$ 2.584 (3,23%): intercâmbio 1.256,40 + bandeira 100,80 + PSP 1.226,80. Líquido US$ 77.416. Prazo médio: (57.900 × 2 + 11.580 × 2 + 7.936 × 4) ÷ 77.416 = 170.704 ÷ 77.416 ≈ 2,2 dias.
*Recomendação (exemplo):* o maior custo é o MDR do 6x brasileiro (R$ 3.780 de R$ 6.330) e, nos EUA, o cartão (US$ 2.520 de US$ 2.584); a maior espera é o 6x brasileiro (105 dias em média por parcela, quase todo o prazo médio de 32 dias). Uma ação aceitável: antecipar as primeiras parcelas conforme a necessidade de caixa, mostrando o custo (por exemplo, a 2% ao mês simples, a primeira parcela custa R$ 287,40), ou reduzir o parcelado para 3x, ou premiar o Pix; vale qualquer ação com custo numérico e uma consequência declarada. Rotas alternativas: aceite premissa diferente para o dia do Pix (D+0) se declarada.

Segunda tentativa: troque a empresa, o mix e os prazos (por exemplo, boleto maior, parcelado 4x, débito de emissor isento), recalcule você mesmo a resposta antes de julgar.

## Out of scope

NF-e e invoice (2.1), prazo médio de pagamento e de estoque, giro e capital de giro como conceito (módulo 2 e 4), IBS/CBS e sales tax americano (módulo 5), câmbio e recebimento em dólar de quem vende do Brasil (módulo 4 de comex). Se o aluno perguntar do imposto ou da nota fiscal da Torra Nova, estacione: é a próxima unidade e o módulo 5.

## Next

Unit 2.1 — NF-e × invoice: o que o documento fiscal carrega. Leve esta pergunta: neste mapa, o dinheiro chega por meios muito diferentes, mas cada venda também gera um documento. Quem autoriza esse documento no Brasil, e o que a invoice americana deixa sem resolver?
