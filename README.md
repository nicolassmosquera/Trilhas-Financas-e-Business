# Finanças e Business

Quatro cursos sobre finanças e sobre como as empresas funcionam por dentro, sempre comparando o **Brasil** com os **EUA**:
- **F1:** do lançamento contábil ao valuation de uma empresa real;
- **B1:** a infraestrutura que toda empresa usa (pagamentos, nota fiscal, impostos, folha, falência) e as lentes para analisar um negócio;
- **B2:** os setores da economia, um a um, lidos pelos relatórios das próprias empresas;
- **F2:** os mercados (renda fixa, ações, derivativos, crédito) e as finanças pessoais.

É para quem quer gerir empresas e as próprias finanças, e entender o mercado financeiro, sem formação prévia em contabilidade ou finanças.

São cursos socráticos que rodam dentro do [Claude Code](https://code.claude.com). O Claude é o tutor: ensina unidade por unidade, pergunta mais do que explica, acompanha seu progresso e lembra como você aprende.

## Começar

1. Instale o [Node.js](https://nodejs.org) 20+ e o Claude Code.
2. Abra a pasta de uma trilha no Claude Code (`claude` num terminal dentro dela, ou o app desktop).
3. Diga oi. Na primeira vez, o tutor pergunta em que idioma você quer estudar (português ou inglês) e faz uma breve apresentação.

Cada trilha é um curso independente, com o próprio progresso. A ordem sugerida é **F1 → B1 → B2 → F2**: a B1 usa a contabilidade da F1, a B2 usa as lentes da B1 e a F2 parte da F1 inteira.

## Como funciona

- **Uma unidade por chat.** Quando uma unidade termina, abra um chat novo (ou digite `/clear`) e diga oi: a próxima começa. Pode parar a qualquer momento; o próximo chat retoma de onde você parou.
- **Quem pensa é você.** O tutor pergunta antes de explicar, porque o que você produz é o que fica. Quando quiser uma resposta direta, diga "só me fala".
- **Papel e planilha.** Contas à mão vão por foto; planilhas, pelo arquivo ou por um print.
- **Seguir o dinheiro.** Nas trilhas de business, cada assunto é seguido na prática: um Pix de R$ 100, um boleto, uma compra no cartão, um salário, uma importação. Por onde passa, quem fica com quanto e em quantos dias.
- **Fluências.** Quase toda unidade termina com uma tarefa nova que você faz sozinho. Pode ser:
  - lançar as transações de uma empresa e fechar os demonstrativos;
  - resolver um problema com números novos;
  - explicar o fluxo do dinheiro numa empresa;
  - fazer um *market sizing*;
  - ler o 10-K de uma empresa e desenhar o modelo de negócio.

  Um segundo Claude, que não deu a aula, avalia contra uma condição fixa. Não passar nunca trava o curso.
- **Resumos.** Cada unidade deixa um resumo em `notes/`, com onde você tropeçou e o que revisar.
- **Comandos:** `/language` troca o idioma; `/revisit` reconstrói de memória uma unidade passada, começando pelas mais fracas.
- **Seus dados ficam aqui.** Progresso (`course/state.json`), as notas do tutor sobre você (`course/learner.md`) e seus resumos (`notes/`) são locais e não vão para o git.

## Pré-requisitos

- Álgebra do ensino médio: porcentagem, potências, progressões geométricas
- Planilha eletrônica (Excel ou Google Sheets) no nível básico
- Inglês de leitura: boa parte dos livros e todos os relatórios americanos estão em inglês
- Para os módulos de portfólio da F2 (beta, CAPM, fatores): noções de regressão linear

## F1 · Fundamentos de Finanças

Começa pela contabilidade: a equação do balanço, débito e crédito, competência, as três demonstrações, índices e as particularidades brasileiras (tributos, JCP, IFRS 16).
Passa por finanças para gestores, matemática financeira, corporate finance e valuation. Termina num projeto: avaliar uma empresa real numa planilha.

| Módulo | O que cobre | Unidades |
|---|---|---|
| 1 · Contabilidade | Balanço, partidas dobradas, DRE, ajustes, DFC e EBITDA, análise por índices, contabilidade no Brasil, leases; casos Relic Spotter, Plainview e Atlas | 14 |
| 2 · Finanças para gestores | Lucro × caixa, custos e ponto de equilíbrio, decisões e preço, orçamento, capital de giro, planejamento de curto prazo, ROI e indicadores | 7 |
| 3 · Matemática financeira | Juros, taxas (CDI, over, 252 dias úteis), séries e perpetuidades, VPL e TIR, SAC × Price, duration | 7 |
| 4 · Corporate finance | Decisões de investimento, fluxo de caixa livre, valor da ação, custo de capital, estrutura de capital, dividendos, WACC/APV, modelagem | 9 |
| 5 · Valuation | Criação de valor, DCF, NOPAT e capital investido, projeção, valor terminal, custo de capital no Brasil, múltiplos, soma das partes; o projeto em três partes | 13 |
| 6 · Entrevista de IB (opcional) | Perguntas técnicas de contabilidade, valuation, M&A e LBO | 3 |

**Materiais:**
- Berk & DeMarzo, *Corporate Finance*;
- McKinsey, *Valuation*;
- Berman & Knight, *Financial Intelligence*;
- Marion, *Contabilidade Básica*;
- os slides de *Introduction to Financial Accounting* (Wharton);
- o treinamento da ITA Finance e a apostila da Poli Finance;
- notas do Damodaran;
- Rosenbaum, *Investment Banking*;
- *The Red Book* e *The 400 IB Questions*.

## B1 · Como Funcionam os Negócios

A infraestrutura comum a toda empresa, lado a lado no Brasil e nos EUA: receber e pagar, documento fiscal, capital de giro, folha, forma jurídica, falência, comércio exterior e operações. Depois, os impostos, e por fim as lentes para analisar qualquer negócio.

| Módulo | O que cobre | Unidades |
|---|---|---|
| 1 · Receber e pagar | O mapa dos pagamentos, Pix × FedNow, Pix Automático × ACH, boleto, cartão e intercâmbio, Durbin Amendment, score e BNPL | 8 |
| 2 · Documento fiscal e giro | NF-e × invoice, duplicata, FIDC e factoring, private credit e ABS | 3 |
| 3 · Pessoas, forma jurídica e quebra | Folha (eSocial × payroll), S.A. × Delaware, recuperação judicial × Chapter 11 | 3 |
| 4 · Comércio exterior e operações | Câmbio e tarifas, processos e ERP, gargalos, supply chain, estoque, distribuição, custeio | 7 |
| 5 · Impostos | A reforma tributária (IBS, CBS, split payment, transição) × sales tax estadual e imposto de renda corporativo americano | 7 |
| 6 · As lentes de análise | Cinco forças, estratégias genéricas, vantagem competitiva, 7 Powers, jogos competitivos, plataformas e unit economics, marketing, ler um 10-K, *market sizing*; casos do *Case in Point* | 14 |
| 7 · Empreender (opcional) | *Zero to One*, rodadas e diluição de uma startup, gerir quando dá errado | 4 |

**Materiais:**
- Porter (as cinco forças e *Competitive Strategy*);
- Besanko, *A Economia da Estratégia*;
- *Competition Demystified*, *7 Powers* e *Measuring the Moat*;
- Kotler, Chopra (supply chain), Monk & Wagner (ERP), *The Goal*, *Case in Point*;
- normas e relatórios do Bacen, da Febraban, da Receita, do Planalto, do Fed, do IRS e do CRS, e os 10-K da Visa e da Mastercard.

## B2 · Setores da Economia

Os setores, um a um. Cada aula mostra como o setor ganha dinheiro, onde está o custo, qual é a regulação nos dois países e que métricas o mercado olha. As empresas são lidas lado a lado: Walmart e Magazine Luiza, JPMorgan e Itaú, Ambev e Coca-Cola, Petrobras e ExxonMobil, e assim por diante.

| Módulo | Setores | Unidades |
|---|---|---|
| 1 · O método | Anatomia de um setor e os relatórios brasileiros | 1 |
| 2 · Consumo | Varejo, e-commerce, bebidas, proteína, moda, franquias, restaurantes, educação | 10 |
| 3 · Serviços financeiros | Bancos, banco digital, adquirência, seguros e float | 6 |
| 4 · Tecnologia, mídia e telecom | Software e nuvem, publicidade, semicondutores, IA, telecom, streaming, conglomerados de mídia | 8 |
| 5 · Energia e commodities | Petróleo, refino e distribuição, setor elétrico (Brasil e EUA), mineração, agronegócio | 7 |
| 6 · Indústria | Aviação comercial, defesa, montadoras, Tesla | 4 |
| 7 · Saúde | Planos de saúde, hospitais e PBMs, farmacêutico | 3 |
| 8 · Logística, mobilidade, imóveis e infraestrutura | Encomendas, ferrovias, aviação, mobilidade, incorporação, REITs e FIIs, saneamento, concessões | 8 |
| 9 · Síntese | O mapa dos setores e um projeto comparando um par Brasil × EUA | 2 |

**Materiais:**
- os relatórios anuais das próprias empresas: 10-K e 20-F na SEC, e os releases de resultados das brasileiras;
- dados oficiais de cada setor: IBGE, Bacen, FDIC, SUSEP, ANS, ANATEL, FCC, EPE, EIA, ANM, USGS, Conab, USDA, ANAC, FAA;
- as explicações do Congressional Research Service sobre o que é particular dos EUA.

## F2 · Mercados e Investimentos

O sistema financeiro e os mercados: como a Selic chega aos preços, como se precifica um título, como se monta e se avalia uma carteira, como funcionam futuros, swaps e opções na B3, e como se analisa um crédito. Fecha com as finanças pessoais, as decisões de dinheiro do dia a dia.

| Módulo | O que cobre | Unidades |
|---|---|---|
| 1 · Sistema financeiro e macro | Quem é quem no SFN, inflação e Selic, política fiscal e curva de juros, câmbio, bolsa e balcão, fundos; CPA-10 | 7 |
| 2 · Renda fixa | Títulos e riscos, Tesouro Direto e bancários, preço e taxa, estrutura a termo, duration e marcação a mercado, crédito privado | 8 |
| 3 · Ações e portfólio | Risco e retorno, alocação, Markowitz, beta, CAPM, fatores, eficiência de mercado, finanças comportamentais, análise de ações, desempenho | 12 |
| 4 · Derivativos | Termo e futuro, hedge, DI futuro, swaps, opções e estratégias, binomial, Black-Scholes, gregas, opções reais, VaR | 12 |
| 5 · Crédito, captação e bancos | Análise de crédito, dívida e leasing, securitização, distressed, bancos, IPO e venture capital, M&A, governança | 12 |
| 6 · Finanças pessoais | Orçamento e crédito ao consumidor, financiar × consórcio × alugar, IR sobre investimentos, PGBL × VGBL, seguros, alocação por objetivo; plano financeiro pessoal; CPA-20 | 8 |
| 7 · Filosofia de investimento (opcional) | Graham e Munger | 2 |
| 8 · Aprofundamento de valuation (opcional) | Impostos e provisões, capital-light, inflação, cross-border, alto crescimento e cíclicas, gestão para valor | 5 |

**Materiais:**
- Bodie, Kane & Marcus, *Investments*;
- Fabozzi, *Fixed Income Analysis* (CFA);
- Hull, *Opções, Futuros e Outros Derivativos*;
- Gatto, *The Credit Investor's Handbook*;
- os livros TOP da CVM (mercado de valores mobiliários e derivativos);
- as apostilas CPA-10 e CPA-20 da Anbima;
- o treinamento da ITA Finance;
- Graham, *The Intelligent Investor*, e *Poor Charlie's Almanack*;
- e, da F1, Berk & DeMarzo, McKinsey, Damodaran e Rosenbaum.

## Mudar um curso

Os arquivos do curso ficam somente leitura durante as aulas. Para mudar o curso (material novo, uma unidade fraca), digite `! node .claude/scripts/course.js mode build` no Claude Code, dentro da pasta da trilha, e abra um chat novo: o construtor assume. Outro comando só do aluno: `! node .claude/scripts/course.js reset --yes` reinicia seu progresso (com backup).

---

Feito com trail-creator.
