# Trilha F2 — Mercados e Investimentos: ementa

**Situação:** aprovada pelo Nicolas em 2026-12-13, como está. No build, o builder parte dela na fase 2 (creation chat) e registra a aprovação (`syllabus_approved_at`) no `plan.json`. Foi desenhada a partir da estrutura dos materiais (bookmarks e sumários), sem ler o conteúdo.

Páginas = índice do PDF (1 = primeira página do arquivo), não o número impresso.
Fluência: ✔ = a unidade termina com uma tarefa de transferência julgada.
Animação: ◐ = candidata. A decisão fica para a fase 7, depois de todas as unidades revisadas.
Os tamanhos foram estimados pela estrutura (páginas, densidade). Uma unidade pode ser dividida ou fundida depois que o redator a ler, com o seu acordo.
Um "≈" na página quer dizer que o redator confirma a faixa exata.

**Pré-requisitos:**
- **F1 inteira**, sobretudo a matemática financeira (módulo 3), o custo de capital (4.4) e o valuation (módulo 5). A F2 não repete o que a F1 cobre: cita como pré-requisito (lista em `.builder/work/herdado-da-F1.md`).
- **Trilha-02 (Regressão e Análise de Dados)** para 3.4–3.6 (beta, modelos de índice e fatores).

**Slugs** (curtos, para as citações):

| Slug | Fonte |
|---|---|
| `bkm` | Bodie, Kane & Marcus, *Investments* (principal de portfólio) |
| `bkm-form`, `bkm-not` | Formulário e notação do BKM |
| `fab`, `fab-wb` | Fabozzi, *Fixed Income Analysis* (CFA L1) e workbook |
| `tesouro` | Tesouro Nacional, apresentação sobre o Tesouro Direto |
| `orama` | Órama, *Renda Fixa de A a Z* |
| `gatto` | Gatto, *The Credit Investor's Handbook* |
| `hull` | Hull, *Opções, Futuros e Outros Derivativos* (PT, 2016) |
| `top-deriv` | BM&F/CVM, Livro TOP Derivativos |
| `top-cvm` | CVM, Livro TOP Mercado de Valores Mobiliários (principal do SFN) |
| `ibri` | IBRI-CVM, livro de relações com investidores |
| `sfn` | Apostila Sistema Financeiro Nacional (FAE) |
| `educapro` | Apostila Mercado de Capitais (Educapro) |
| `bancarios` | Apostila Conhecimentos Bancários |
| `selic` | Nota sobre a taxa Selic |
| `cpa10`, `cpa20` | Apostilas Anbima CPA-10 e CPA-20, com questões e simulados |
| `macro-ap`, `macro` | Treinamento ITA Finance 2026: macroeconomia (slides e material teórico) |
| `produtos` | Treinamento ITA Finance 2026: produtos financeiros (slides) |
| `blanchard` | Blanchard, *Macroeconomia* (apoio) |
| `graham` | Graham, *The Intelligent Investor* |
| `munger` | *Poor Charlie's Almanack* |
| `berk`, `mck`, `dam-iv`, `dam-acf`, `rosen`, `ps` | Herdados da F1: Berk & DeMarzo, McKinsey, Damodaran (*Investment Valuation* e *Applied Corporate Finance*), Rosenbaum, Material PS 2025.1 |

## Módulo 0
| id | título | tipo | fontes | fl. | anim. |
|---|---|---|---|---|---|
| 0 | Boas-vindas | onboarding | — | — | — |

## Módulo 1 — Sistema financeiro, macro e o funcionamento do mercado (principal: TOP CVM; Treinamento ITA para a macro)
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 1.1 | O que o sistema financeiro faz e quem é quem | lesson | top-cvm pp.27-71; cpa10 pp.9-18; bancarios pp.4-38 (partes); macro pp.3-4; bkm pp.30-59 | ✔ | — | Intermediação, CMN, BCB, CVM, SUSEP, PREVIC; bancos, corretoras, gestoras; o paralelo americano (Fed, SEC) |
| 1.2 | Inflação, Selic e o mecanismo de transmissão | lesson | macro pp.3-5; macro-ap slides 1-5; selic pp.1-2; ps pp.5-9; blanchard cap. 4 (≈pp.71-110) | ✔ | ◐ | IPCA, meta de inflação, Copom, como a Selic chega ao crédito, ao câmbio e à bolsa |
| 1.3 | Política fiscal, PIB e a curva de juros | lesson | macro pp.5-8; macro-ap slides 6-10; macro pp.16-22 (3.9 e exercícios); blanchard cap. 14 (≈) | ✔ | ◐ | Dívida pública, prêmio de risco fiscal, PIB; ler a curva DI como expectativa; da macro à tese |
| 1.4 | Câmbio e o balanço de pagamentos | lesson | bancarios pp.78-86; berk pp.1059-1078; blanchard caps. 17-20 (partes, ≈pp.407-504) | ✔ | — | Mercado de câmbio, paridade de juros, risco cambial; hedge natural × financeiro |
| 1.5 | Do pedido ao pregão: ofertas, bolsa, balcão e ordens | lesson | top-cvm pp.211-307; bkm pp.90-127; educapro pp.38-42 | ✔ | — | Mercado primário × secundário, B3, balcão organizado, tipos de ordem, custódia e liquidação, custos |
| 1.6 | Fundos de investimento | lesson | top-cvm pp.92-121; cpa20 pp.29-48; bkm pp.128-153; produtos slides 16-17 | ✔ | — | Condomínio, cotas, administrador × gestor, classes, taxas, come-cotas, ETFs; fundos nos EUA |
| P1 | Prática — CPA-10, módulos 1 a 6 | practice | cpa10 pp.81-104 (questões por módulo) | ✔ | — | Questões de SFN, ética, produtos e fundos, escolhidas para cobrir o módulo |

## Módulo 2 — Renda fixa (principal: Fabozzi; BKM e Berk de apoio; material brasileiro para os produtos)
A F1 já fez juros compostos, taxa over/252, SAC × Price e a introdução à duration (3.6). Aqui o foco é o título.
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 2.1 | O título de dívida: características, emissores e riscos | lesson | fab pp.34-69; bkm pp.60-89; berk pp.202-237 (partes) | ✔ | — | Indexador, cupom, amortização, opções embutidas; risco de juros, crédito, liquidez, reinvestimento |
| 2.2 | Renda fixa no Brasil: Tesouro Direto, bancários e o FGC | lesson | orama pp.1-26; tesouro pp.1-41; produtos slides 3-6; ps pp.10-13; cpa10 pp.67-80 | ✔ | — | LTN, LFT, NTN-B, NTN-F; CDB, LCI, LCA, poupança, compromissadas; FGC; IR regressivo |
| 2.3 | Preço e taxa: yield to maturity, spot e forward | lesson | fab pp.130-189; bkm pp.468-509 | ✔ | ◐ | Precificar por fluxo descontado, PU no Brasil, YTM, taxas spot e a termo, bootstrapping |
| 2.4 | A estrutura a termo dos juros | lesson | bkm pp.510-537; fab pp.218-247 (partes); hull pp.108-136; macro-ap slides 6-7 | ✔ | ◐ | Teorias da curva, inclinação, curva DI e curva de NTN-B, inflação implícita |
| 2.5 | Risco de juros: duration, convexidade e marcação a mercado | lesson | fab pp.190-217; bkm pp.538-579 (16.1-16.2); ps p.10 | ✔ | ◐ | Duration modificada e efetiva, convexidade, MtM × curva; por que uma NTN-B longa "perde dinheiro" |
| 2.6 | Crédito privado: spreads, debêntures, CRI/CRA e ratings | lesson | fab pp.107-129; fab pp.70-106 (partes); produtos slides 7-9; top-cvm pp.72-91 | ✔ | — | Spread de crédito, ratings, debêntures incentivadas, securitizados brasileiros, high yield nos EUA |
| 2.7 | Gestão de carteiras de renda fixa | lesson | bkm pp.538-579 (16.3-16.5); fab pp.574-592 | ✔ | — | Imunização, casamento de fluxos, gestão ativa × passiva, o índice IMA |
| P2 | Prática — Fabozzi Workbook, capítulos 1 a 7 | practice | fab-wb pp.15-194 (problemas, partes) e pp.195-356 (soluções) | ✔ | — | Problemas de preço, yield, spot/forward, duration e convexidade |

## Módulo 3 — Ações e portfólio (principal: BKM; Berk e Damodaran de apoio)
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 3.1 | Risco e retorno: o registro histórico | lesson | bkm pp.154-195; berk pp.345-383 | ✔ | — | Retorno, média geométrica × aritmética, desvio-padrão, prêmio de risco histórico, caudas |
| 3.2 | Alocar entre o ativo livre de risco e o arriscado | lesson | bkm pp.196-229 | ✔ | ◐ | Aversão a risco, utilidade, a linha de alocação de capital (CAL), índice de Sharpe |
| 3.3 | Diversificação eficiente | lesson | bkm pp.230-279; berk pp.384-432 (partes) | ✔ | ◐ | Covariância, fronteira eficiente de Markowitz, carteira tangente, separação |
| 3.4 | Modelos de índice e beta | lesson | bkm pp.280-311; educapro pp.43-47 | ✔ | ◐ | Modelo de índice único, beta por regressão, risco sistemático × específico |
| 3.5 | CAPM | lesson | bkm pp.312-343; berk pp.384-432 (partes); dam-iv pp.77-105 | ✔ | ◐ | SML, alfa, hipóteses e limites; a F1 usou o CAPM como ferramenta, aqui ele é derivado |
| 3.6 | APT e modelos multifatoriais | lesson | bkm pp.344-369; bkm pp.438-467 (evidência empírica) | ✔ | — | Arbitragem, Fama-French, fatores; o que a evidência diz |
| 3.7 | Eficiência de mercado | lesson | bkm pp.370-409; berk pp.470-509; dam-iv pp.130-172 | ✔ | — | Formas da HME, testes, anomalias, implicações para gestão ativa × passiva |
| 3.8 | Finanças comportamentais | lesson | bkm pp.410-437; munger pp.481-612 (partes); educapro pp.63-70 (análise técnica, lida criticamente) | ✔ | — | Vieses, limites à arbitragem, bolhas; por que a análise técnica não se sustenta |
| 3.9 | Analisar ações como investidor | lesson | bkm pp.580-611; bkm pp.612-657 (partes); ps pp.14-17; top-cvm pp.348-376 | ✔ | — | Análise macro e setorial, múltiplos do investidor (P/L, P/VP, dividend yield), tese de investimento; o DCF fica na F1 |
| 3.10 | Avaliar o desempenho de uma carteira | lesson | bkm pp.856-895; cpa20 pp.109-120 | ✔ | — | Sharpe, Treynor, alfa de Jensen, M², information ratio, atribuição de desempenho |
| 3.11 | Diversificação internacional e ativos alternativos | lesson | bkm pp.896-963; top-cvm pp.72-91 (BDR); produtos slides 15, 18 | ✔ | — | BDRs e ETFs internacionais, risco cambial na carteira, private equity, hedge funds, FIIs |
| P3 | Prática — problemas do BKM, capítulos 5 a 10 | practice | bkm problemas de fim de capítulo (pp.154-369) | ✔ | — | Montar CAL, fronteira, beta e SML com números novos, em planilha |

## Módulo 4 — Derivativos (principal: Hull; TOP Derivativos para a B3; Berk de apoio)
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 4.1 | Termo e futuro: a mecânica na B3 | lesson | hull pp.27-77; top-deriv pp.11-76 (partes); top-cvm pp.308-347 | ✔ | ◐ | Hedger × especulador × arbitrador, ajuste diário, margem, câmara |
| 4.2 | Hedge com futuros | lesson | hull pp.78-107; berk pp.1018-1058 (partes) | ✔ | — | Risco de base, razão de hedge ótima, hedge de carteira com índice |
| 4.3 | Preço a termo e futuro | lesson | hull pp.137-166 | ✔ | ◐ | Custo de carregamento, arbitragem, contango e backwardation |
| 4.4 | Futuros de juros e o DI futuro | lesson | hull pp.167-187; hull pp.912-950 (DI1, DDI, cupom cambial); top-deriv pp.83-115 (partes) | ✔ | — | Futuros de juros, o DI1 em PU e em taxa, cupom cambial |
| 4.5 | Swaps | lesson | hull pp.188-222; top-deriv pp.83-115 (partes) | ✔ | — | Swap de juros e de moedas, swap DI × pré, avaliação |
| 4.6 | Opções: mecânica, propriedades e estratégias | lesson | hull pp.253-318; berk pp.739-770; educapro pp.56-60 | ✔ | ◐ | Call e put, payoffs, paridade put-call, travas, straddle, financiamento com opções |
| 4.7 | Árvores binomiais | lesson | hull pp.319-348; berk pp.771-805 (partes) | ✔ | ◐ | Replicação, neutralidade ao risco, árvore de vários passos, opção americana |
| 4.8 | Black-Scholes-Merton | lesson | hull pp.369-405; berk pp.771-805 (partes) | ✔ | ◐ | Lognormalidade, a fórmula, volatilidade implícita; opções sobre índice e moeda (hull pp.421-438) |
| 4.9 | Gregas e gestão de uma carteira de opções | lesson | hull pp.457-491 | ✔ | ◐ | Delta, gama, vega, teta; hedge dinâmico |
| 4.10 | Opções reais | lesson | berk pp.806-837; hull pp.884-897; mck pp.779-812; dam-iv pp.800-844 (partes) | ✔ | — | Opção de esperar, expandir e abandonar; quando o VPL subestima o projeto |
| 4.11 | Value at risk e gestão de risco na empresa | lesson | hull pp.558-586; hull pp.898-911; berk pp.1018-1058 (partes) | ✔ | — | VaR histórico e paramétrico, stress test, o que dá errado com derivativos |
| P4 | Prática — derivativos no mercado brasileiro | practice | hull pp.912-950 (exercícios); top-deriv pp.45-115 (exemplos) | ✔ | — | Hedge cambial de um importador, trava com opções de Petrobras, swap DI × pré |

## Módulo 5 — Crédito, captação e bancos (principal: Gatto; Berk, Rosenbaum e McKinsey de apoio)
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 5.1 | O mercado de crédito alavancado e o ciclo de crédito | lesson | gatto pp.57-127 | ✔ | — | Loans × bonds, high yield, ciclos de crédito, terminologia, LBO pelo lado do credor |
| 5.2 | Analisar um crédito: os sete passos | lesson | gatto pp.128-246; fab pp.454-494 | ✔ | — | Fontes e usos, análise qualitativa, rentabilidade, caixa, estrutura de capital, os "4 Cs" |
| 5.3 | Projeção, estrutura e covenants; o memo de crédito | lesson | gatto pp.247-326 | ✔ | — | Projeção pelo credor, valor de recuperação, covenants, a recomendação |
| 5.4 | Financiar a empresa com dívida e leasing | lesson | berk pp.869-917; bancarios pp.53-73 | ✔ | — | Dívida bancária × mercado, debêntures, garantias, leasing × compra, factoring |
| 5.5 | Securitização e a crise de 2008 | lesson | fab pp.289-367 (partes); hull pp.223-238; bkm pp.48-56; produtos slides 10-11 | ✔ | ◐ | ABS, MBS, tranches, o subprime e o contágio |
| 5.6 | Risco de crédito e derivativos de crédito | lesson | hull pp.611-670; dam-iv pp.173-200 (partes) | ✔ | — | Probabilidade de default, recuperação, CDS, spread implícito |
| 5.7 | Distressed: falência, subordinação e recuperação | lesson | gatto pp.368-507 (partes); dam-iv pp.845-859 | ✔ | — | Chapter 11 e recuperação judicial pelo lado do investidor, prioridade, ganhar em situações de estresse (o lado jurídico está na B1) |
| 5.8 | Como funciona e como se avalia um banco | lesson | mck pp.753-778; dam-iv pp.600-629; bancarios pp.91-97 | ✔ | — | Spread, PDD, capital regulatório, ROE de banco, avaliação pelo fluxo do acionista |
| 5.9 | Captar com ações: IPO, follow-on e venture capital | lesson | berk pp.839-868; rosen pp.406-481; top-cvm pp.211-233; ibri pp.32-53; educapro pp.9-18 | ✔ | — | Por que abrir capital, bookbuilding, underpricing, VC e rodadas |
| 5.10 | M&A visto pelo mercado | lesson | rosen pp.306-405 (partes); berk pp.963-993; mck pp.605-652 (partes) | ✔ | — | Processo de venda e de compra, prêmio de controle, sinergias, desinvestimentos |
| 5.11 | Governança corporativa e relações com investidores | lesson | top-cvm pp.122-210; berk pp.994-1017; ibri pp.54-93; mck pp.687-708 | ✔ | — | Direitos do acionista, conselho, Novo Mercado, conflitos de agência, comunicação com o mercado |
| P5 | Prática — escrever um memo de crédito | practice | gatto pp.327-367 (memos de exemplo); relatório de uma empresa da B2 | ✔ | — | Teaser e memo completo de uma debênture real, com recomendação |

## Módulo 6 — Finanças pessoais (o tutor completa; o material ancora regras e números)
O material trata previdência, seguros, capitalização, leasing e tributação. Orçamento, consórcio de pessoa física e alugar × comprar quase não aparecem: o tutor ensina com o próprio conhecimento, sinalizando.
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 6.1 | Orçamento, reserva de emergência e o custo do crédito | lesson | bancarios pp.53-73 (produtos de crédito); conhecimento do tutor | ✔ | — | Orçamento, reserva, rotativo do cartão, cheque especial, CDC, consignado, custo efetivo total |
| 6.2 | Decisões grandes: financiar, consórcio, alugar ou comprar | lesson | bancarios pp.53-73 (leasing, consórcio); berk pp.892-917 (partes); conhecimento do tutor | ✔ | — | Financiamento imobiliário (SAC × Price aplicados), consórcio × financiamento, alugar × comprar (imóvel e carro), leasing |
| 6.3 | Imposto de renda sobre investimentos | lesson | cpa20 pp.79-86; cpa10 pp.62-66; top-cvm pp.116-117; orama p.25 | ✔ | — | Tabela regressiva, come-cotas, isenções (LCI/LCA, ações até R$ 20 mil), FII, IOF, compensação de prejuízo, declaração |
| 6.4 | Previdência: PGBL × VGBL | lesson | bancarios pp.39-52; cpa20 p.95; conhecimento do tutor | ✔ | — | PGBL × VGBL, tabela progressiva × regressiva, portabilidade, quando vale a pena |
| 6.5 | Seguros e título de capitalização | lesson | bancarios pp.39-52; conhecimento do tutor | ✔ | — | Seguro de vida, auto e residencial como decisão de risco; por que capitalização costuma ser ruim |
| 6.6 | Perfil do investidor e alocação por objetivo | lesson | cpa10 pp.19-30, 39-44; cpa20 pp.97-108; bkm pp.988-1023; graham pp.102-146 | ✔ | — | Suitability, horizonte e objetivos, alocação estratégica, rebalanceamento |
| P6 | Projeto — plano financeiro pessoal | practice | os materiais do módulo; planilha do aluno | ✔ | — | Orçamento, reserva, metas, carteira por objetivo e o IR dela, numa planilha |
| P7 | Prática — simulado CPA-20 | practice | cpa20 pp.161-216 (um simulado) | ✔ | — | Questões de todo o conteúdo regulatório e de produtos |

## Módulo 7 — Filosofia de investimento (leituras, opcional)
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 7.1 | Graham: investimento × especulação e margem de segurança | lesson | graham pp.32-78, 202-239, 526-560 | ✔ | — | Investidor defensivo × empreendedor, o Sr. Mercado, margem de segurança |
| 7.2 | Munger: modelos mentais e erros de julgamento | lesson | munger pp.60-90, 162-224, 481-612 (partes) | ✔ | — | Grade de modelos mentais, círculo de competência, psicologia do erro |

## Módulo 8 — Aprofundamento de valuation (opcional; McKinsey e Damodaran que a F1 deixou de fora)
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 8.1 | Impostos, provisões e previdência na reorganização | lesson | mck pp.433-462, 477-486 | ✔ | — | Impostos operacionais × caixa, provisões, obrigações de previdência |
| 8.2 | Capital-light, retorno alternativo e inflação | lesson | mck pp.487-526 | ✔ | — | Empresas de pouco capital, CFROI e afins, inflação no modelo |
| 8.3 | Valuation entre países | lesson | mck pp.527-544 | ✔ | — | Moeda, inflação e custo de capital em avaliações cross-border |
| 8.4 | Alto crescimento, cíclicas, startups e empresas sem lucro | lesson | mck pp.729-752; dam-iv pp.630-720 | ✔ | — | Avaliar de trás para frente, cenários, ciclos, empresas privadas |
| 8.5 | Gestão para valor | lesson | mck pp.547-604, 653-686 | ✔ | — | Portfólio corporativo, estrutura de capital e payout pela ótica da gestão |

Total: 1 onboarding + 59 aulas + 7 práticas = 67 unidades. O núcleo (módulos 1 a 6) tem 52 aulas e 7 práticas; os módulos 7 e 8 são opcionais.

## Políticas

- **Idioma:** as unidades são escritas em PT. O aluno escolhe entre PT e EN. Termos técnicos vêm com o original na primeira vez.
- **Conhecimento próprio:** `moderate`, como na F1. O material conduz e o tutor completa, sinalizando: convenções brasileiras (PU, DI1, cupom cambial, IR regressivo) e o contexto atual (Selic, regras de fundos após a Resolução CVM 175). No módulo 6 o tutor vai além do material, porque o material é raso ali (decisão já tomada).
- **Exercícios e fluência:**
  - **Aulas:** um problema novo no espírito da unidade, com números conferidos (o tutor calcula antes de julgar). Onde houver exercício pronto, ele vai para uma única unidade: problemas do BKM e do Hull, workbook do Fabozzi, questões da CPA-10/20, exercícios do material teórico de macro (macro pp.16-22).
  - **Práticas:** CPA-10, Fabozzi workbook, problemas do BKM, derivativos brasileiros, memo de crédito, plano financeiro pessoal, simulado CPA-20. A fluência de uma prática é um item resolvido sem ajuda.
  - **Planilhas:** o aluno manda o arquivo ou um print. Contas à mão vão por foto.
- **Juiz:** `sonnet`.
- **Modelos:** o chat do builder (Opus) orquestra; redatores, revisores e transcritores em Sonnet.
- **Animações:** só depois de todas as unidades revisadas (fase 7). As ◐ são candidatas (curvas, fronteira eficiente, duration, payoffs, árvore binomial).
- **Fora da F2, de propósito:**
  - BKM cap. 19 (análise de demonstrativos: está na F1) e cap. 27 (gestão ativa, Treynor-Black: avançado);
  - Fabozzi caps. 9, 12, 14 e 16–24 (opções embutidas, valuation de MBS, derivativos de juros e gestão de carteira avançada);
  - Hull caps. 14, 16, 18, 20–21, 23 e 26–34 (cálculo estocástico, numérico, exóticos e modelos de juros);
  - Blanchard fica como consulta de macro; o *Applied Corporate Finance* do Damodaran, como consulta de risco e retorno;
  - SFN (FAE) é quase todo glossário: consulta.

## Pontos em aberto

A ementa foi aprovada como está: vale o que ela propõe, inclusive a ordem dos módulos e o que está marcado como opcional. Os pontos abaixo podem ser revistos na creation chat, antes da extração.

1. Os módulos 7 (leituras) e 8 (aprofundamento de valuation) ficam opcionais, como o módulo de IB da F1, ou saem?
2. O módulo de finanças pessoais vem por último ou logo depois do módulo 2 (renda fixa), quando os produtos estão frescos?
3. 4.11 (VaR) e 5.6 (derivativos de crédito) ficam ou viram consulta?
