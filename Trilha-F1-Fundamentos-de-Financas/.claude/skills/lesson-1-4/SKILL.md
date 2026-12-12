---
name: lesson-1-4
description: Unit 1.4, Lançamentos de ajuste e depreciação. Por que existem ajustes de fim de período; diferimentos (despesa e receita antecipadas), apropriações (accruals) e depreciação linear com conta redutora. Load only when the course state says this unit is current.
user-invocable: false
---

# Unit 1.4 — Lançamentos de ajuste e depreciação

## Goal

Ao fim da unidade o aluno olha um balancete antes dos ajustes e uma lista de fatos de fim de período e, para cada fato, decide se há lançamento de ajuste (adjusting entry), de que tipo (despesa antecipada, receita antecipada, despesa apropriada a pagar, receita apropriada a receber, depreciação), escreve o lançamento em partidas dobradas com o valor certo e diz o efeito no lucro e no balanço. Sabe calcular a depreciação linear com valor residual e fração do ano, usar a conta redutora (depreciação acumulada) e distinguir valor contábil de valor de mercado.

Fluency: yes — um caso novo, com empresa inventada, balancete antes dos ajustes e cinco fatos de fim de período.

## Sources

- [w2-3a pp.1-9] — slides do Wharton: o ciclo contábil (p.1), definição de ajuste e as quatro famílias (p.2), uma página por família com a pergunta-guia e o lançamento-modelo (pp.3-6), depreciação e amortização (pp.7-8), super T-account (p.9). Primário.
- [w2-3b pp.1-7] — slides do Wharton: seis casos da empresa BOC com lançamento de origem e de ajuste (pp.1-6) e o quadro-resumo caixa × reconhecimento (p.7). Primário; a fonte dos exemplos.
- [marion pp.211-224] — cap. 15: Imobilizado, bens tangíveis, depreciação, vida útil, taxas fiscais, depreciação acelerada (pp.213-215), efeitos na DRE e no BP e exemplo do veículo (pp.216-219). Padrão brasileiro.
- [marion pp.220-224] — método da linha reta, valor residual, amortização, exaustão, teste de recuperação (CPC 01). Apoio; amortização e exaustão só como menção.
- [marion pp.225-232] — Perguntas e respostas do cap.15 (provisão para devedores duvidosos, duplicatas descontadas, ajuste a valor presente) e abertura do cap.16. Só leitura de contexto: não use como exercício, e a PDD estacione (ver "Out of scope").

Páginas lidas visualmente: nenhuma; os extracts dos slides são limpos. Nas pp.217-218 do Marion o MinerU perdeu parte dos desenhos do balanço (os números do veículo estão em "Background"); se o aluno precisar ver o quadro, abra a página.

## Background for the tutor

**A espinha.** O aluno chega da 1.3 sabendo que a competência reconhece receita quando é ganha e despesa quando é incorrida, não quando o dinheiro se mexe, e da 1.2 sabendo lançar e fechar um balancete. A pergunta desta unidade: durante o período só se lançam *transações externas* (alguém pagou, entregou, assinou). O balancete resultante ainda não reflete a competência. Quem corrige é o **lançamento de ajuste**: "transações internas que atualizam os saldos de acordo com a contabilidade por competência, antes de preparar as demonstrações" [w2-3a p.2]. Eles ficam entre o balancete antes dos ajustes (unadjusted trial balance) e as demonstrações no ciclo [w2-3a p.1]. Ordem sugerida para o aluno *descobrir*, em vez de ouvir: (1) por que o balancete bruto mente; (2) os dois casos em que o dinheiro veio *antes* (diferimentos); (3) os dois em que virá *depois* (apropriações); (4) a depreciação, que é um diferimento especial, sem desembolso no momento. Faça o aluno construir sozinho o quadro de [w2-3b p.7] (caixa antes/depois × reconhecimento) antes de mostrá-lo; ele organiza a unidade inteira.

**Os dois cortes.** Todo ajuste é *a mudança de um lado só do ciclo*: ou o caixa já se mexeu e falta reconhecer (diferimento, deferral), ou o reconhecimento vem antes e o caixa virá depois (apropriação, accrual). Em *todo* ajuste uma das contas é de resultado (despesa ou receita) e a outra é de balanço, e **Caixa nunca aparece** [w2-3a p.2; quadro de w2-3b p.7]. Esse teste ("meu ajuste mexeu no Caixa?") pega a maior parte dos erros.

**Os quatro modelos** [w2-3a pp.3-6], cada um com sua pergunta-guia, que o aluno deve adotar:
- *Despesa antecipada* (deferred expense): "algum ativo foi 'consumido' neste período e deve virar despesa?". Dr. Despesa / Cr. Ativo antecipado (aluguel, seguro pago adiantado) [w2-3a p.3]. Caso: a BOC paga R$ 10.000 em 20/nov pelo aluguel de dezembro (Dr. Prepaid Rent / Cr. Cash); em 31/dez, Dr. Rent Expense 10.000 / Cr. Prepaid Rent 10.000 [w2-3b p.3].
- *Receita antecipada* (deferred revenue, unearned revenue): "algum passivo foi cumprido pela entrega e deve virar receita?". Dr. Passivo (receita a apropriar) / Cr. Receita [w2-3a p.4]. Caso: licença de software de três anos paga a $60.000 em 30/jun; em 31/dez, 6 meses de 36 = $10.000 (Dr. Unearned Software Revenue / Cr. Software Revenue) [w2-3b p.4]. O cliente pagou e a empresa *deve o serviço*: é passivo, e foi esse o raciocínio do adiantamento de cliente da 1.2.
- *Despesa a pagar* (accrued expense): "alguma despesa se acumulou e ainda não foi registrada?". Dr. Despesa / Cr. Passivo a pagar (salários, juros, imposto de renda a pagar) [w2-3a p.5]. Caso: em dezembro os empregados ganharam $400.000, pagos em 2/jan: Dr. Salary Expense / Cr. Salaries Payable em 31/dez; em 2/jan, Dr. Salaries Payable / Cr. Cash [w2-3b p.2]. Pergunte: quanto da despesa vai para o resultado de janeiro? Zero, porque o pagamento só baixa o passivo.
- *Receita a receber* (accrued revenue): "alguma receita se acumulou e ainda não foi registrada?". Dr. Ativo a receber / Cr. Receita [w2-3a p.6]. Caso: empréstimo de $100.000 a um empregado, a 12% a.a., concedido em 30/set; em 31/dez, 3 meses de juros = 100.000 × 12% × 3/12 = $3.000 (Dr. Interest Receivable / Cr. Interest Revenue); em 6/jan o recebimento baixa o ativo [w2-3b p.1]. A conta confere.

**O caso do "sem lançamento".** Pedido de $300.000 em carteira, a ser entregue e faturado em janeiro: "No entry" [w2-3b p.6]. Nenhuma das quatro perguntas é respondida com "sim": não há caixa, não há entrega, nada foi consumido. Use para quebrar a ideia de que todo fato econômico relevante vira lançamento; compromisso futuro não é transação (a empresa só fica sabendo mais tarde, pelas notas e pela leitura do contrato).

**Depreciação** é o diferimento em que o pagamento foi lá atrás e o "consumo" é gradual: aloca o custo original de um ativo de vida longa ao longo da vida útil, casando o custo com as receitas que ele ajuda a gerar [w2-3a p.7]. Os termos: ativo tangível se deprecia, intangível se amortiza [w2-3a p.7]; no Marion, exaustão é a perda de recursos minerais ou florestais [marion p.223]. O aluno deve derivar:
- *Por que é despesa e não perda de caixa*: "todos os bens e serviços consumidos por uma empresa são Despesas" [marion p.214]; o caixa saiu na compra. Depreciar não reserva dinheiro nem "guarda para substituir".
- *Conta redutora* (contra asset, XA): o crédito vai para "Depreciação Acumulada", de saldo credor, que é *subtraída* do imobilizado no balanço para dar o valor contábil líquido (net book value) [w2-3a p.8; marion p.216]. O custo histórico continua visível no razão. Pergunte por que não creditar direto o edifício: perdemos o custo original e a conta fica sem informação para saber quanto da vida já se foi. Pelo super T-account [w2-3a p.9] a conta redutora tem sinais invertidos (aumenta a crédito, e vem *dentro* do Ativo). A amortização de intangíveis é muitas vezes lançada direto no ativo [w2-3a p.8]; o Marion usa conta própria ("Amortização Acumulada") [marion p.222].
- *Fórmula linear:* despesa de depreciação = (custo original − valor residual) / vida útil [w2-3a p.8]; no Marion, Depreciação = (Custo − Valor Residual) / Vida Útil Provável, com a taxa anual = 100% / anos de vida útil [marion pp.214, 220-221]. Exemplo do Wharton: edifício de $500.000, 20 anos, residual $100.000, comprado em 30/jun: (500.000 − 100.000)/20 = $20.000 por ano; em 31/dez, meio ano = $10.000 [w2-3b p.5]. O ponto é a *fração do ano*: pergunte "quanto do ano o ativo ficou em uso?".
- *Exemplos do Marion:* a Moeda Estável compra um veículo de $200.000 em 2-1-X1, taxa de 20% (5 anos): despesa de $40.000 por ano, depreciação acumulada de 40.000, 80.000, 120.000 e valor contábil de 160.000, 120.000, 80.000, até zero no 5º ano [marion pp.216-219]. Outro: veículo de $600.000, 5 anos, $120.000 ao ano; com valor residual de $20.000 a despesa cai para (600.000 − 20.000)/5 = $116.000 [marion pp.220-221]. A lição do Marion: valor residual menor despesa, maior lucro [marion p.221]. Quando o bem chega a zero e continua funcionando, não se dá baixa nem se deprecia mais [marion p.219].
- *Efeitos* [marion p.216]: no resultado, uma despesa que reduz o lucro; no balanço, uma redução do Imobilizado, pela conta redutora. Os dois movimentos têm o mesmo valor, e o PL diminui pelo lucro menor, ou seja, ΔA = ΔPL. Mostre que o ajuste não muda o Caixa nem o EBITDA *(fora do material, antecipa módulos futuros; só se o aluno perguntar)*.
- *Valor contábil × valor de mercado:* o valor contábil é custo menos depreciação acumulada, uma alocação de custo, não uma estimativa do que o bem vale hoje *(fora do material; é o ponto central do conceito, mas os slides só dão "Net Book Value" [w2-3a p.8])*. Uma máquina totalmente depreciada pode valer muito; um prédio pode valorizar e continuar sendo depreciado, e um terreno nem se deprecia [marion p.211]. O Marion lembra que, se o bem totalmente depreciado for vendido, qualquer preço é lucro, porque o custo líquido é zero [marion p.219]; o tratamento da venda fica para a unidade de ativos não circulantes (não ensine aqui).

**Brasil.** Equivalências: adjusting entries = lançamentos de ajuste (ajustes de fim de período); prepaid expense = despesas antecipadas / despesa paga antecipadamente (seguros a apropriar, aluguéis pagos antecipadamente); unearned/deferred revenue = receita diferida / receitas a apropriar / receita recebida antecipada; accrued expense = despesa a pagar (salários a pagar, juros a pagar, encargos a pagar) e accrued revenue = receita a receber (juros a receber, aluguéis a receber); PP&E = Ativo Imobilizado; accumulated depreciation = depreciação acumulada (conta retificadora, "(-)"); net book value = valor contábil líquido / saldo contábil [marion p.220]; salvage value = valor residual; useful life = vida útil. Observações do Marion: depreciação *mensal* de 1/12 do encargo anual para quem apura lucro real, anual para o lucro presumido [marion p.216]; taxas fiscais de depreciação anual (bens móveis 10%, edifícios 4%, ferramentas 20%, máquinas e instalações industriais 10%, veículos 20%, tratores 25%) [marion p.215]; depreciação acelerada por turnos (coeficiente 1,5 para dois turnos e 2,0 para três) [marion p.215]; terrenos e obras de arte não se depreciam [marion p.211]; gastos de manutenção e reparos que não prolongam a vida são despesa; melhorias que prolongam a vida ou a capacidade entram no custo do bem [marion p.213]. Diferença de prática *(fora do material)*: pelo CPC 27 / IAS 16 a vida útil e o valor residual são estimativas econômicas da empresa, revisadas periodicamente, e não as taxas fiscais; o Marion traz as taxas fiscais por serem as mais usadas na prática brasileira. Nos slides do Wharton (US GAAP) o valor residual é sempre explícito. O CPC 01 manda testar a recuperação do imobilizado e do intangível [marion p.224].

**Equívocos a caçar.**
- *"O ajuste mexe no caixa"* ou o aluno debita/credita Caixa no ajuste. Surfacear: peça o lançamento de dezembro dos salários de que se falou acima e pergunte "o dinheiro mudou de lugar em 31/dez?". Quem usa Caixa lança a despesa só quando paga, que é a base de caixa que o curso acaba de deixar para trás.
- *Lançar o valor total do diferimento no ajuste* em vez do consumido (despesar os $10.000 de dezembro mas também o ano inteiro; ou passar à receita os $60.000 da licença). Surfacear: pergunte "quanto saldo deve sobrar no ativo (ou no passivo) depois do ajuste?". O ajuste é a parte consumida; o saldo restante é o que ainda vale para o futuro.
- *Inverter o sentido do diferimento de receita:* debitar Receita e creditar o passivo, ou creditar Receita de novo no recebimento. O recebimento antecipado nasce no passivo; o ajuste passa a receita.
- *Esquecer a fração do ano* na depreciação (lançar 12 meses para um ativo comprado no meio do ano) ou na despesa a pagar. Surfacear com a compra do edifício do Wharton em junho.
- *"Depreciação é a perda de valor de mercado"* e *"depreciação separa dinheiro para repor o ativo"*. Pergunta, depois do cálculo: "Um prédio comprado por 500 passa a valer 700 no mercado. Depois de dois anos de depreciação o balanço o mostra por quanto?" (500 − 2 × 20 = 460 com os números de [w2-3b p.5] ajustados para o exemplo; o aluno quase sempre espera 700 ou 500). Resolução: a contabilidade aloca custo, não reavalia.
- *Creditar o próprio ativo* em vez da conta redutora, ou lançar a depreciação acumulada como passivo (por ter saldo credor). Surfacear: "a Depreciação Acumulada tem saldo credor; onde ela aparece no balanço?". No Ativo, subtraindo.
- *Achar que o ajuste muda ou cria caixa* ou que a depreciação "gera caixa" (porque despesa sem desembolso aumenta o fluxo). Não vá longe: a unidade da demonstração de fluxo de caixa (1.6, e 1.7 para o método indireto) retoma. Basta o aluno saber que a depreciação não é saída de caixa no período.
- *Todo fato vira lançamento*: o pedido em carteira [w2-3b p.6].
- *Confundir diferimento e apropriação pelo nome*: "despesa antecipada" é um ativo, "despesa a pagar" é um passivo; o nome diz *para onde foi o caixa*, não a conta. Use o quadro de [w2-3b p.7] como régua.

**Analogias.** Assinatura de uma academia paga por 12 meses: o dinheiro saiu em janeiro, mas o "serviço" é consumido mês a mês (diferimento). A conta de luz do mês que chega só no mês seguinte (apropriação). Depreciação: o desgaste do carro, mas só como alocação do custo; a analogia quebra quando o aluno acha que o "valor de revenda" cai junto com a conta contábil, o que raramente acontece.

**Erros e armadilhas do material.** Não há erro numérico nos slides: conferi os casos de [w2-3b pp.1-5] (3.000; 400.000; 10.000; 10.000; 10.000/20.000). Dois pontos de leitura: o slide da licença [w2-3b p.4] só mostra o lançamento de ajuste, sem a conta ($60.000/36 meses × 6 meses); faça o aluno derivar. O slide do edifício [w2-3b p.5] depende de saber que a data é 30/jun, escondida no primeiro bullet. No Marion, a primeira depreciação do veículo do exemplo é de um ano cheio porque a compra foi em 2-1-X1 [marion p.217]; nos extracts as pp.217-218 perdem parte dos quadros (o balanço comparado mostra Veículo 200.000, depreciação acumulada (80.000) em X2 e (40.000) em X1, valor líquido 120.000 e 160.000). Observe que o Marion usa "Despesa de Depreciação" como despesa operacional administrativa; numa indústria ela iria para o custo do produto, via estoque [marion p.218]. A "Depreciação por 5 anos = 20% a.a." do Marion é um caso sem valor residual; o Wharton sempre o inclui.

**O que é meu.** Tudo marcado com *(fora do material)* acima. O pedido do criador era usar o Marion para o padrão brasileiro; as taxas fiscais são do Marion, a distinção CPC 27 × taxas fiscais é minha.

## Milestones

`node .claude/scripts/course.js milestone 1.4 <id>`:

- `por-que-ajustar`: o aluno explica por que o balancete antes dos ajustes não serve para as demonstrações, que ajuste é uma transação interna sem caixa e que ele fica entre o balancete bruto e as demonstrações no ciclo. *Prediction, before:* "Uma empresa fecha o ano com todas as transações do período lançadas e o balancete bate. Você diria que o lucro dele já está certo? Por quê, ou por que não?" Hunts: a crença de que balancete que fecha é balancete correto (vinda da 1.2) e a de que lucro é caixa recebido menos caixa pago.
- `diferimentos`: o aluno trata os casos em que o caixa veio antes (despesa antecipada e receita antecipada), escrevendo o lançamento de origem e o de ajuste e dizendo o que sobra no ativo ou no passivo depois. *Application:* "Em 20 de novembro uma empresa paga R$ 10.000 pelo aluguel de dezembro. Em 31 de dezembro, há ajuste? Qual, e que saldo fica em Aluguel Pago Antecipadamente?" (caso BOC [w2-3b p.3]); depois o contrário, a licença de software paga adiantada [w2-3b p.4], com o aluno derivando o valor de seis meses. Hunts: lançar o valor total no ajuste, inverter o sentido na receita antecipada, achar que o ajuste usa Caixa.
- `apropriacoes`: o aluno trata os casos em que o caixa virá depois (despesa a pagar e receita a receber), inclusive o lançamento de baixa quando o dinheiro chega, e identifica o caso em que *não* há lançamento. *Concept, after:* "Os $400.000 de salário de dezembro são pagos em 2 de janeiro. Quanto dessa despesa pertence ao resultado de dezembro e quanto ao de janeiro? E o pedido de $300.000 que será entregue em janeiro?" [w2-3b pp.2, 6]. Hunts: reconhecer só quando paga; lançar compromisso futuro como se fosse transação.
- `depreciacao`: o aluno calcula a depreciação linear com valor residual e fração do ano, lança com conta redutora, mostra o efeito no lucro e no balanço (valor contábil líquido) e explica por que valor contábil não é valor de mercado. *Application:* edifício de $500.000, 20 anos, residual $100.000, comprado em 30/jun [w2-3b p.5] (o aluno deriva o lançamento antes do gabarito). *Concept, after:* "Esse prédio passa a valer R$ 700.000 no mercado. Dois anos depois da compra, por quanto o balanço o mostra, e por quê?" Hunts: depreciação como perda de mercado ou como reserva de caixa; creditar o próprio ativo; ignorar a fração do ano.

## Fluency

**A tarefa (o tutor entrega o enunciado abaixo, em reais).** A **Gráfica Nortada Ltda.** começou a operar em 1º de janeiro de X1 e fecha o ano em 31 de dezembro de X1. O balancete **antes dos ajustes** é:

| Conta | Devedor | Credor |
|---|---|---|
| Caixa e bancos | 113.000 | |
| Clientes (duplicatas a receber) | 60.000 | |
| Seguros pagos antecipadamente | 18.000 | |
| Máquinas e equipamentos | 240.000 | |
| Fornecedores | | 45.000 |
| Receita recebida antecipada | | 36.000 |
| Empréstimos bancários | | 100.000 |
| Capital social | | 200.000 |
| Receita de serviços | | 410.000 |
| Despesa de salários | 190.000 | |
| Despesas gerais | 170.000 | |
| **Totais** | **791.000** | **791.000** |

Fatos de 31/12/X1 (nenhum está lançado):
1. Em 1º/10 a empresa pagou R$ 18.000 por um seguro que cobre 12 meses a partir daquela data.
2. Em 1º/11 recebeu R$ 36.000 de um cliente por 12 meses de manutenção de equipamentos, a partir daquela data.
3. Os salários de dezembro, R$ 18.000, só serão pagos no dia 5 de janeiro.
4. A empresa sublocou uma sala a uma terceira por R$ 2.500 por mês; o aluguel de dezembro ainda não foi cobrado nem recebido.
5. As máquinas foram compradas em 1º/04 e começaram a ser usadas na mesma data; vida útil de 10 anos, valor residual de R$ 24.000, depreciação linear. (Os juros do empréstimo já estão em despesas gerais; desconsidere imposto de renda.)

Pedido: para cada fato, (a) o lançamento de ajuste em partidas dobradas, (b) o efeito no lucro e (c) o efeito no balanço (qual conta de ativo ou passivo muda e em quanto). Ao fim, o lucro do ano depois dos ajustes, e o total do ativo depois dos ajustes.

O aluno resolve sozinho, no papel (foto) ou digitado. O tutor não dá dicas de lançamento nem de cálculo; só esclarece o enunciado. Pode lembrar que a tarefa pede os efeitos, não só os lançamentos.

**Passes if:**
1. Cada um dos cinco fatos tem lançamento com a conta de resultado e a conta de balanço corretas, débito e crédito do lado certo, e sem usar Caixa (nomes de conta livres, desde que a natureza seja a mesma).
2. Os valores estão certos: 4.500; 6.000; 18.000; 2.500; 16.200 (a depreciação com fração de 9/12 e valor residual).
3. O efeito de cada fato no lucro está certo (−4.500; +6.000; −18.000; +2.500; −16.200) e o aluno diz qual conta do balanço muda (e se ativo ou passivo, aumenta ou diminui).
4. Fecha o resultado: lucro de R$ 50.000 antes dos ajustes para R$ 19.800 depois, e/ou ativo de R$ 431.000 para R$ 412.800 (ou o equivalente, mostrado com a conta); explica que a depreciação acumulada de 16.200 é redutora do imobilizado (valor contábil líquido de 223.800), não um passivo.

**Doesn't pass if:** o aluno lança todo o valor do seguro, da receita antecipada ou o ano inteiro de depreciação; usa Caixa em algum ajuste; credita a máquina direto em vez da conta redutora sem justificar; inverte débito e crédito no fato 2; dá os valores sem lançamentos; diz que a depreciação "reduz o caixa" ou que o valor contábil das máquinas é o seu valor de mercado.

**Expected answer.** (1) Dr. Despesa de seguros 4.500 / Cr. Seguros pagos antecipadamente 4.500 (18.000 ÷ 12 × 3 meses); lucro −4.500; ativo −4.500 (saldo restante 13.500). (2) Dr. Receita recebida antecipada 6.000 / Cr. Receita de serviços 6.000 (36.000 ÷ 12 × 2); lucro +6.000; passivo −6.000 (restam 30.000). (3) Dr. Despesa de salários 18.000 / Cr. Salários a pagar 18.000; lucro −18.000; passivo +18.000. (4) Dr. Aluguéis a receber 2.500 / Cr. Receita de aluguéis 2.500; lucro +2.500; ativo +2.500. (5) (240.000 − 24.000) ÷ 10 = 21.600 por ano; × 9/12 = 16.200: Dr. Despesa de depreciação 16.200 / Cr. Depreciação acumulada 16.200 (redutora do imobilizado); lucro −16.200; ativo −16.200 (valor contábil líquido 223.800). Efeito total no lucro: −4.500 + 6.000 − 18.000 + 2.500 − 16.200 = −30.200; o lucro passa de R$ 50.000 (410.000 − 190.000 − 170.000) a R$ 19.800. Ativo: 431.000 − 4.500 + 2.500 − 16.200 = 412.800; passivo: 181.000 − 6.000 + 18.000 = 193.000; PL (capital + lucro): 200.000 + 19.800 = 219.800; 193.000 + 219.800 = 412.800. Os totais do balancete ajustado, se o aluno os monta, passam de 791.000 para 791.000 + 6.000 + 18.000 + 2.500 + 16.200 + 4.500 = 838.200 em cada coluna *(a conferência é opcional)*. Rotas alternativas aceitas: "Despesa de seguros" ou "Seguro" para o item 1; "Receita diferida" ou "Receita a apropriar" para o passivo; "Aluguéis a receber" ou "Contas a receber"; "Depreciação" no lugar de "Despesa de depreciação"; Dr. Imposto não se pede.

Segunda tentativa: um caso novo do mesmo molde (outra empresa, outro balancete que feche, os mesmos cinco tipos de fato com números e datas diferentes, incluindo outra fração de ano e outro valor residual); o tutor confere antes que as contas fecham e que o balancete bate.

## Out of scope

Encerramento das contas de resultado, apuração do lucro e as demonstrações (1.5), o balancete ajustado só aparece como conferência; o caso Relic Spotter e seus ajustes (P1, P2: não adiantar nem usar os dados); venda ou baixa de imobilizado, ganho e perda, e a demonstração de fluxo de caixa (DFC: 1.6; método indireto e EBITDA: 1.7); métodos acelerados e de unidades produzidas (o Marion lista vários: só linha reta aqui); provisão para devedores duvidosos, duplicatas descontadas e ajuste a valor presente [marion pp.225-229], que o aluno pode perguntar como "outro ajuste de fim de período": estacione e diga que são estimativas, tratadas depois; IFRS 16 e arrendamentos (1.10); imposto de renda a pagar e diferido.

## Next

Unit P2 — Prática: Relic Spotter parte 4. Leave the learner with: "Um conjunto de ajustes de fim de período quase sempre muda o lucro. Se você tivesse de explicar a um sócio por que o lucro do ano mudou depois dos ajustes sem que um centavo de caixa tenha entrado ou saído, o que diria?"
