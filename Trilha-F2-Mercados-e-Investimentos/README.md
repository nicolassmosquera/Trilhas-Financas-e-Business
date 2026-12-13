# Mercados e Investimentos

Segunda trilha de finanças de *Finanças e Business* (F2): o sistema financeiro e os mercados, do lado de quem investe, de quem empresta e de quem gere o próprio dinheiro. Percorre, em ordem:
- o SFN e a macroeconomia: como a Selic chega aos preços, a curva de juros e o câmbio;
- a renda fixa, pelo Fabozzi e pelos produtos brasileiros (Tesouro Direto, CDB, debêntures, CRI/CRA);
- ações e portfólio, pelo Bodie, Kane & Marcus: Markowitz, CAPM, fatores, eficiência e finanças comportamentais;
- os derivativos, pelo Hull, com o DI futuro e as opções da B3;
- o crédito, a captação e os bancos, pelo Gatto, pelo Rosenbaum e pelo Berk.

Fecha com finanças pessoais:
- orçamento e o custo do crédito ao consumidor;
- financiar, alugar ou fazer consórcio;
- o imposto de renda sobre investimentos;
- previdência e seguros;
- alocação por objetivo.

Dois módulos opcionais trazem a filosofia de investimento (Graham e Munger) e o aprofundamento de valuation que a F1 deixou de fora.

Um curso socrático que roda dentro do [Claude Code](https://code.claude.com). O Claude é o tutor: ensina unidade por unidade, pergunta mais do que explica, acompanha seu progresso e lembra como você aprende.

## Começar

1. Instale o [Node.js](https://nodejs.org) 20+ e o Claude Code.
2. Abra esta pasta no Claude Code (`claude` num terminal dentro dela, ou o app desktop).
3. Diga oi. Na primeira vez, o tutor pergunta em que idioma você quer estudar (português ou inglês) e faz uma breve apresentação.

## Como funciona

- **Uma unidade por chat.** Quando uma unidade termina, abra um chat novo (ou digite `/clear`) e diga oi: a próxima começa. Pode parar a qualquer momento; o próximo chat retoma de onde você parou.
- **Quem pensa é você.** O tutor pergunta antes de explicar, porque o que você produz é o que fica. Quando quiser uma resposta direta, diga "só me fala".
- **Papel e planilha.** Contas à mão vão por foto; planilhas, pelo arquivo ou por um print.
- **Fluências.** Quase toda unidade termina com uma tarefa nova que você faz sozinho: um problema com números novos (o preço de um título, uma fronteira eficiente, o hedge de um importador, um memo de crédito), que o tutor resolve antes para conferir. Um segundo Claude, que não deu a aula, avalia contra uma condição fixa. Não passar nunca trava o curso.
- **Práticas.** Unidades inteiras de exercício:
  - as questões da CPA-10 e um simulado da CPA-20;
  - o workbook do Fabozzi e os problemas do BKM;
  - derivativos no mercado brasileiro;
  - um memo de crédito de uma debênture real;
  - o seu plano financeiro pessoal.
- **Brasil em primeiro plano.** Os livros são americanos; o tutor traz as convenções brasileiras (PU, DI1, cupom cambial, IR regressivo, come-cotas) e o contexto atual, e avisa quando a informação é dele.
- **Resumos.** Cada unidade deixa um resumo em `notes/`, com onde você tropeçou e o que revisar.
- **Comandos:** `/language` troca o idioma; `/revisit` reconstrói de memória uma unidade passada, começando pelas mais fracas.
- **Seus dados ficam aqui.** Progresso (`course/state.json`), as notas do tutor sobre você (`course/learner.md`) e seus resumos (`notes/`) são locais e não vão para o git.

## Pré-requisitos

- A trilha F1 inteira, sobretudo a matemática financeira, o custo de capital e o valuation
- Regressão linear (para beta, modelos de índice e fatores, no módulo 3)
- Planilha eletrônica e inglês de leitura

## Unidades

| Id | Título | O que cobre |
|---|---|---|
| 0 | Boas-vindas | Como o curso funciona; seu histórico, objetivos e ritmo. |
| **1** | **Sistema financeiro, macro e o funcionamento do mercado** | |
| 1.1 | O que o sistema financeiro faz e quem é quem | Intermediação, CMN, BCB, CVM, SUSEP, PREVIC; bancos, corretoras, gestoras; o paralelo americano (Fed, SEC). |
| 1.2 | Inflação, Selic e o mecanismo de transmissão | IPCA, meta de inflação, Copom, como a Selic chega ao crédito, ao câmbio e à bolsa. |
| 1.3 | Política fiscal, PIB e a curva de juros | Dívida pública, prêmio de risco fiscal, PIB; ler a curva DI como expectativa; da macro à tese. |
| 1.4 | Câmbio e o balanço de pagamentos | Mercado de câmbio, paridade de juros, risco cambial; hedge natural × financeiro. |
| 1.5 | Do pedido ao pregão: ofertas, bolsa, balcão e ordens | Mercado primário × secundário, B3, balcão organizado, tipos de ordem, custódia e liquidação, custos. |
| 1.6 | Fundos de investimento | Condomínio, cotas, administrador × gestor, classes, taxas, come-cotas, ETFs; fundos nos EUA. |
| P1 | Prática — CPA-10, módulos 1 a 6 | Questões de SFN, ética, produtos e fundos, escolhidas para cobrir o módulo. |
| **2** | **Renda fixa** | |
| 2.1 | O título de dívida: características, emissores e riscos | Indexador, cupom, amortização, opções embutidas; risco de juros, crédito, liquidez, reinvestimento. |
| 2.2 | Renda fixa no Brasil: Tesouro Direto, bancários e o FGC | LTN, LFT, NTN-B, NTN-F; CDB, LCI, LCA, poupança, compromissadas; FGC; IR regressivo. |
| 2.3 | Preço e taxa: yield to maturity, spot e forward | Precificar por fluxo descontado, PU no Brasil, YTM, taxas spot e a termo, bootstrapping. |
| 2.4 | A estrutura a termo dos juros | Teorias da curva, inclinação, curva DI e curva de NTN-B, inflação implícita. |
| 2.5 | Risco de juros: duration, convexidade e marcação a mercado | Duration modificada e efetiva, convexidade, MtM × curva; por que uma NTN-B longa "perde dinheiro". |
| 2.6 | Crédito privado: spreads, debêntures, CRI/CRA e ratings | Spread de crédito, ratings, debêntures incentivadas, securitizados brasileiros, high yield nos EUA. |
| 2.7 | Gestão de carteiras de renda fixa | Imunização, casamento de fluxos, gestão ativa × passiva, o índice IMA. |
| P2 | Prática — Fabozzi Workbook, capítulos 1 a 7 | Problemas de preço, yield, spot/forward, duration e convexidade. |
| **3** | **Ações e portfólio** | |
| 3.1 | Risco e retorno: o registro histórico | Retorno, média geométrica × aritmética, desvio-padrão, prêmio de risco histórico, caudas. |
| 3.2 | Alocar entre o ativo livre de risco e o arriscado | Aversão a risco, utilidade, a linha de alocação de capital (CAL), índice de Sharpe. |
| 3.3 | Diversificação eficiente | Covariância, fronteira eficiente de Markowitz, carteira tangente, separação. |
| 3.4 | Modelos de índice e beta | Modelo de índice único, beta por regressão, risco sistemático × específico. |
| 3.5 | CAPM | SML, alfa, hipóteses e limites; a F1 usou o CAPM como ferramenta, aqui ele é derivado. |
| 3.6 | APT e modelos multifatoriais | Arbitragem, Fama-French, fatores; o que a evidência diz. |
| 3.7 | Eficiência de mercado | Formas da HME, testes, anomalias, implicações para gestão ativa × passiva. |
| 3.8 | Finanças comportamentais | Vieses, limites à arbitragem, bolhas; por que a análise técnica não se sustenta. |
| 3.9 | Analisar ações como investidor | Análise macro e setorial, múltiplos do investidor (P/L, P/VP, dividend yield), tese de investimento; o DCF fica na F1. |
| 3.10 | Avaliar o desempenho de uma carteira | Sharpe, Treynor, alfa de Jensen, M², information ratio, atribuição de desempenho. |
| 3.11 | Diversificação internacional e ativos alternativos | BDRs e ETFs internacionais, risco cambial na carteira, private equity, hedge funds, FIIs. |
| P3 | Prática — problemas do BKM, capítulos 5 a 10 | Montar CAL, fronteira, beta e SML com números novos, em planilha. |
| **4** | **Derivativos** | |
| 4.1 | Termo e futuro: a mecânica na B3 | Hedger × especulador × arbitrador, ajuste diário, margem, câmara. |
| 4.2 | Hedge com futuros | Risco de base, razão de hedge ótima, hedge de carteira com índice. |
| 4.3 | Preço a termo e futuro | Custo de carregamento, arbitragem, contango e backwardation. |
| 4.4 | Futuros de juros e o DI futuro | Futuros de juros, o DI1 em PU e em taxa, cupom cambial. |
| 4.5 | Swaps | Swap de juros e de moedas, swap DI × pré, avaliação. |
| 4.6 | Opções: mecânica, propriedades e estratégias | Call e put, payoffs, paridade put-call, travas, straddle, financiamento com opções. |
| 4.7 | Árvores binomiais | Replicação, neutralidade ao risco, árvore de vários passos, opção americana. |
| 4.8 | Black-Scholes-Merton | Lognormalidade, a fórmula, volatilidade implícita; opções sobre índice e moeda. |
| 4.9 | Gregas e gestão de uma carteira de opções | Delta, gama, vega, teta; hedge dinâmico. |
| 4.10 | Opções reais | Opção de esperar, expandir e abandonar; quando o VPL subestima o projeto. |
| 4.11 | Value at risk e gestão de risco na empresa | VaR histórico e paramétrico, stress test, o que dá errado com derivativos. |
| P4 | Prática — derivativos no mercado brasileiro | Hedge cambial de um importador, trava com opções de Petrobras, swap DI × pré. |
| **5** | **Crédito, captação e bancos** | |
| 5.1 | O mercado de crédito alavancado e o ciclo de crédito | Loans × bonds, high yield, ciclos de crédito, terminologia, LBO pelo lado do credor. |
| 5.2 | Analisar um crédito: os sete passos | Fontes e usos, análise qualitativa, rentabilidade, caixa, estrutura de capital, os "4 Cs". |
| 5.3 | Projeção, estrutura e covenants; o memo de crédito | Projeção pelo credor, valor de recuperação, covenants, a recomendação. |
| 5.4 | Financiar a empresa com dívida e leasing | Dívida bancária × mercado, debêntures, garantias, leasing × compra, factoring. |
| 5.5 | Securitização e a crise de 2008 | ABS, MBS, tranches, o subprime e o contágio. |
| 5.6 | Risco de crédito e derivativos de crédito | Probabilidade de default, recuperação, CDS, spread implícito. |
| 5.7 | Distressed: falência, subordinação e recuperação | Chapter 11 e recuperação judicial pelo lado do investidor, prioridade, ganhar em situações de estresse (o lado jurídico está na B1). |
| 5.8 | Como funciona e como se avalia um banco | Spread, PDD, capital regulatório, ROE de banco, avaliação pelo fluxo do acionista. |
| 5.9 | Captar com ações: IPO, follow-on e venture capital | Por que abrir capital, bookbuilding, underpricing, VC e rodadas. |
| 5.10 | M&A visto pelo mercado | Processo de venda e de compra, prêmio de controle, sinergias, desinvestimentos. |
| 5.11 | Governança corporativa e relações com investidores | Direitos do acionista, conselho, Novo Mercado, conflitos de agência, comunicação com o mercado. |
| P5 | Prática — escrever um memo de crédito | Teaser e memo completo de uma debênture real, com recomendação. |
| **6** | **Finanças pessoais** | |
| 6.1 | Orçamento, reserva de emergência e o custo do crédito | Orçamento, reserva, rotativo do cartão, cheque especial, CDC, consignado, custo efetivo total. |
| 6.2 | Decisões grandes: financiar, consórcio, alugar ou comprar | Financiamento imobiliário (SAC × Price aplicados), consórcio × financiamento, alugar × comprar (imóvel e carro), leasing. |
| 6.3 | Imposto de renda sobre investimentos | Tabela regressiva, come-cotas, isenções (LCI/LCA, ações até R$ 20 mil), FII, IOF, compensação de prejuízo, declaração. |
| 6.4 | Previdência: PGBL × VGBL | PGBL × VGBL, tabela progressiva × regressiva, portabilidade, quando vale a pena. |
| 6.5 | Seguros e título de capitalização | Seguro de vida, auto e residencial como decisão de risco; por que capitalização costuma ser ruim. |
| 6.6 | Perfil do investidor e alocação por objetivo | Suitability, horizonte e objetivos, alocação estratégica, rebalanceamento. |
| P6 | Projeto — plano financeiro pessoal | Orçamento, reserva, metas, carteira por objetivo e o IR dela, numa planilha. |
| P7 | Prática — simulado CPA-20 | Questões de todo o conteúdo regulatório e de produtos. |
| **7** | **Filosofia de investimento (opcional)** | |
| 7.1 | Graham: investimento × especulação e margem de segurança | Investidor defensivo × empreendedor, o Sr. Mercado, margem de segurança. |
| 7.2 | Munger: modelos mentais e erros de julgamento | Grade de modelos mentais, círculo de competência, psicologia do erro. |
| **8** | **Aprofundamento de valuation (opcional)** | |
| 8.1 | Impostos, provisões e previdência na reorganização | Impostos operacionais × caixa, provisões, obrigações de previdência. |
| 8.2 | Capital-light, retorno alternativo e inflação | Empresas de pouco capital, CFROI e afins, inflação no modelo. |
| 8.3 | Valuation entre países | Moeda, inflação e custo de capital em avaliações cross-border. |
| 8.4 | Alto crescimento, cíclicas, startups e empresas sem lucro | Avaliar de trás para frente, cenários, ciclos, empresas privadas. |
| 8.5 | Gestão para valor | Portfólio corporativo, estrutura de capital e payout pela ótica da gestão. |

## Materiais

- **Investments** — Bodie, Kane e Marcus, com o formulário e a notação. Principal de portfólio.
- **Fixed Income Analysis**, 2ª ed., e o workbook — Frank Fabozzi (CFA Institute). Principal de renda fixa.
- **Opções, Futuros e Outros Derivativos** — John Hull (edição brasileira, 2016). Principal de derivativos.
- **The Credit Investor's Handbook** — Michael Gatto. Principal de crédito.
- **Mercado de Valores Mobiliários Brasileiro** e **TOP Derivativos** — CVM e BM&F (Programa TOP). Principal do sistema financeiro.
- **Apostilas CPA-10 e CPA-20** (Anbima), com questões e simulados; **Conhecimentos Bancários**; apostilas de SFN e de mercado de capitais; o livro de relações com investidores do IBRI e da CVM.
- **Renda Fixa de A a Z** (Órama) e a apresentação do Tesouro Direto (Tesouro Nacional).
- **Treinamento ITA Finance 2026** — introdução à macroeconomia e produtos financeiros; **Material de Estudo PS 2025.1** da ITA Finance.
- **Macroeconomia** — Olivier Blanchard. Consulta.
- **Corporate Finance** (Berk e DeMarzo), **Valuation** (McKinsey), **Investment Valuation** e **Applied Corporate Finance** (Damodaran) e **Investment Banking** (Rosenbaum e Pearl), nos capítulos que a F1 não usou.
- **The Intelligent Investor** — Benjamin Graham. **Poor Charlie's Almanack** — Charles Munger.

## Mudar o curso

Os arquivos do curso ficam somente leitura durante as aulas. Para mudar o curso (material novo, uma unidade fraca), digite `! node .claude/scripts/course.js mode build` no Claude Code e abra um chat novo: o construtor assume. Outro comando só do aluno: `! node .claude/scripts/course.js reset --yes` reinicia seu progresso (com backup).

---

Feito com trail-creator.
