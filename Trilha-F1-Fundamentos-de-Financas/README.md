# Fundamentos de Finanças

Primeira trilha de *Finanças e Business* (F1): do lançamento contábil ao valuation de uma empresa real.
- **Contabilidade:** começa pelos slides de *Introduction to Financial Accounting* do Wharton, com o Marion para o padrão brasileiro e os casos Relic Spotter, Plainview e Atlas.
- **Finanças para gestores:** *Financial Intelligence* e custos.
- **Matemática financeira:** o treinamento da ITA Finance, com as convenções brasileiras (CDI, taxa over, 252 dias úteis, SAC × Price).
- **Corporate finance:** Berk & DeMarzo.
- **Valuation:** McKinsey.

Termina num projeto: avaliar uma empresa real numa planilha, com os relatórios anuais da trilha B2. Um módulo final, opcional, treina perguntas de entrevista de investment banking.
Para quem quer gerir empresas e as próprias finanças e se preparar para processos de finanças, sem formação prévia em contabilidade ou finanças. Mercados, investimentos e finanças pessoais ficam na trilha F2.

Um curso socrático que roda dentro do [Claude Code](https://code.claude.com). O Claude é o tutor: ensina unidade por unidade, pergunta mais do que explica, acompanha seu progresso e lembra como você aprende.

## Começar

1. Instale o [Node.js](https://nodejs.org) 20+ e o Claude Code.
2. Abra esta pasta no Claude Code (`claude` num terminal dentro dela, ou o app desktop).
3. Diga oi. Na primeira vez, o tutor pergunta em que idioma você quer estudar (português ou inglês) e faz uma breve apresentação.

## Como funciona

- **Uma unidade por chat.** Quando uma unidade termina, abra um chat novo (ou digite `/clear`) e diga oi: a próxima começa. Pode parar a qualquer momento; o próximo chat retoma de onde você parou.
- **Quem pensa é você.** O tutor pergunta antes de explicar, porque o que você produz é o que fica. Quando quiser uma resposta direta, diga "só me fala".
- **Papel e planilha.** Lançamentos e contas à mão vão por foto; planilhas, pelo arquivo ou por um print.
- **Fluências.** Quase toda unidade termina com uma tarefa nova que você faz sozinho. Na contabilidade, é lançar as transações de uma empresa nova e fechar os demonstrativos. Nas unidades quantitativas, é um problema com números novos, que o tutor resolve antes para conferir. Um segundo Claude, que não deu a aula, avalia contra uma condição fixa. Não passar nunca trava o curso.
- **Práticas.** Unidades inteiras de exercício:
  - os casos Relic Spotter, Plainview e Atlas;
  - a lista de matemática financeira da ITA;
  - o projeto de valuation em três partes;
  - as perguntas de entrevista de IB.
- **Resumos.** Cada unidade deixa um resumo em `notes/`, com onde você tropeçou e o que revisar.
- **Comandos:** `/language` troca o idioma; `/revisit` reconstrói de memória uma unidade passada, começando pelas mais fracas.
- **Seus dados ficam aqui.** Progresso (`course/state.json`), as notas do tutor sobre você (`course/learner.md`) e seus resumos (`notes/`) são locais e não vão para o git.

## Pré-requisitos

- Álgebra do ensino médio: porcentagem, potências, progressões geométricas
- Planilha eletrônica (Excel ou Google Sheets) no nível básico: fórmulas e referências
- Inglês de leitura (a maior parte dos livros e slides está em inglês)

## Unidades

| Id | Título | O que cobre |
|---|---|---|
| 0 | Boas-vindas | Como o curso funciona; seu histórico, objetivos e ritmo. |
| **1** | **Contabilidade** | |
| 1.1 | Para que servem os relatórios e a equação do balanço | Usuários da informação, BP e a identidade A = P + PL; toda transação mantém a equação. |
| 1.2 | Débito e crédito: as partidas dobradas | Razonetes, regras de débito e crédito, balancete. |
| 1.3 | Receitas, despesas e regime de competência | Competência × caixa, DRE dedutiva, lucro e PL. |
| P1 | Prática — Relic Spotter, partes 1 a 3 | Lançar as transações de abertura de uma empresa real em miniatura. |
| 1.4 | Lançamentos de ajuste e depreciação | Diferimentos, apropriações, depreciação. |
| P2 | Prática — Relic Spotter, parte 4 | Ajustes de fim de período no caso. |
| 1.5 | Fechamento e as demonstrações financeiras | Encerramento das contas de resultado, ciclo contábil completo. |
| 1.6 | A DFC: operação, investimento e financiamento | Classificar fluxos; método direto. |
| 1.7 | A DFC pelo método indireto e o EBITDA | Ponte lucro → caixa, capital de giro, EBITDA e seus limites. |
| 1.8 | Análise por índices | Rentabilidade, giro, liquidez, alavancagem, DuPont. |
| P3 | Prática — Caso Plainview | Diagnóstico completo de uma empresa por índices. |
| 1.9 | Contabilidade no Brasil: tributos, JCP e BR × US GAAP | Regimes (real, presumido, Simples), IR/CSLL, PIS/COFINS, imposto diferido, JCP e dividendo mínimo. |
| 1.10 | Leases, IFRS 16 e EBITDA ajustado | Arrendamento como dívida, o efeito nos 3 demonstrativos, como corrigir o EBITDA. |
| P4 | Prática — Case Atlas (integrado) | Montar e ligar os 3 demonstrativos de uma indústria. |
| **2** | **Finanças para gestores** | |
| 2.1 | Lucro é estimativa; caixa é realidade | Hipóteses e vieses nos números, por que lucro ≠ caixa. |
| 2.2 | Custos: fixo, variável, margem de contribuição e ponto de equilíbrio | Comportamento de custos, análise custo-volume-lucro, alavancagem operacional. |
| 2.3 | Decidir com informação relevante e formar preço | Custo relevante, fazer × comprar, pedido especial, preço por custo total e por mercado. |
| 2.4 | Orçamento e controle | Orçamento mestre, de vendas a caixa; orçado × realizado. |
| 2.5 | Capital de giro e ciclo de caixa | PMR, PME, PMP, ciclo operacional e de caixa, as alavancas do gestor. |
| 2.6 | Planejamento financeiro de curto prazo | Projetar necessidade de caixa, casamento de prazos, formas de financiar o giro. |
| 2.7 | ROI e os indicadores para decidir | ROI, ROE × ROIC, que indicador usar em cada decisão. |
| **3** | **Matemática financeira** | |
| 3.1 | O valor do dinheiro no tempo: juros simples e compostos | Linha do tempo, as três regras de "viagem no tempo", capitalização. |
| 3.2 | Taxas: equivalentes, nominal × efetiva, real × nominal, CDI e 252 dias úteis | Equivalência, Fisher, taxa over, as convenções brasileiras. |
| 3.3 | Séries uniformes e perpetuidades | Anuidades, perpetuidade com crescimento (Gordon). |
| 3.4 | VPL, TIR e payback | Taxa de desconto, TMA, VPL × taxa, TIR, payback simples e descontado. |
| 3.5 | Sistemas de amortização: SAC × Price | Tabelas, juros × amortização, custo efetivo. |
| 3.6 | Duration e sensibilidade a juros | Duration de Macaulay e modificada, marcação a mercado (a introdução: o resto fica na F2). |
| P5 | Prática — Lista de matemática financeira da ITA | Questões da lista não usadas na fluência das aulas. |
| **4** | **Corporate finance** | |
| 4.1 | Decisões de investimento e a lei do preço único | Arbitragem, regra do VPL, quando a TIR engana, projetos excludentes e restrição de recursos. |
| 4.2 | Orçamento de capital: do lucro projetado ao fluxo de caixa livre | Lucro incremental, FCF, capital de giro, análise de sensibilidade e cenários. |
| 4.3 | Quanto vale uma ação | Modelo de dividendos, payout total, FCF da firma, comparáveis. |
| 4.4 | Risco e custo de capital | Prêmio de risco, beta, CAPM aplicado, custo da dívida e de um projeto. |
| 4.5 | Estrutura de capital num mercado perfeito (MM) | MM I e II, a alavancagem não cria valor sem fricções. |
| 4.6 | Dívida, impostos e o custo da dificuldade financeira | Benefício fiscal, teoria do trade-off. |
| 4.7 | Política de dividendos e recompra | Dividendos × recompra, impostos, JCP no Brasil, sinalização. |
| 4.8 | Avaliação com alavancagem: WACC, APV e FTE | Os três métodos e quando cada um serve. |
| 4.9 | Modelagem financeira: um caso completo | Plano de negócios → modelo → custo de capital → valor → sensibilidade. |
| **5** | **Valuation** | |
| 5.1 | Como se cria valor: ROIC, crescimento e caixa | A fórmula dos value drivers; crescer só cria valor com ROIC > custo de capital. |
| 5.2 | Modelos de valuation: DCF da firma, lucro econômico e APV | DCF da firma (enterprise DCF), lucro econômico, do valor da firma ao do acionista. |
| 5.3 | Reorganizando os demonstrativos: NOPAT e capital investido | Operacional × não operacional, FCF da firma. |
| 5.4 | Analisando o desempenho | Árvore do ROIC, crescimento, saúde financeira. |
| 5.5 | Projetando o desempenho | Receita → custos → balanço → FCF; consistência. |
| 5.6 | Valor terminal | Fórmula dos value drivers × Gordon; o peso do valor terminal. |
| 5.7 | Custo de capital no Brasil | WACC, risco-país, taxa real × NTN-B, nominal × real. |
| 5.8 | Do valor da firma ao valor por ação | Ponte EV → equity, dívida e equivalentes, opções, análise de resultados. |
| 5.9 | Múltiplos e transações precedentes | EV/EBITDA, P/L, escolha de pares, precedentes. |
| 5.10 | Soma das partes | Conglomerados, desconto de holding. |
| P6 | Projeto I — escolher a empresa e reorganizar os demonstrativos | Planilha: NOPAT, capital investido, ROIC histórico. |
| P7 | Projeto II — projeção e custo de capital | Premissas, FCF projetado, WACC. |
| P8 | Projeto III — valor, múltiplos e sensibilidade | Valor por ação, conferência por múltiplos, tabela de sensibilidade, tese em uma página. |
| **6** | **Prática de entrevista de IB (opcional)** | |
| P9 | Entrevista — contabilidade | Perguntas técnicas de contabilidade do Red Book e do 400 IB Questions: os três demonstrativos ligados, depreciação, impostos diferidos. |
| P10 | Entrevista — valuation e DCF | Perguntas de valuation: DCF, WACC, valor terminal, múltiplos, ponte EV → equity. |
| P11 | Entrevista — M&A e LBO | Perguntas de M&A (acréscimo e diluição, sinergias) e de LBO (estrutura, retorno do fundo). |

## Materiais

- **Introduction to Financial Accounting** — Wharton (Brian Bushee). Slides das quatro semanas, o relatório anual da 3M usado nos casos e a solução do caso Relic Spotter. Principal da contabilidade.
- **Contabilidade Básica**, 10ª ed. — José Carlos Marion. O vocabulário e o padrão brasileiros.
- **Financial Intelligence**, ed. revista — Berman e Knight. Principal de finanças para gestores.
- **Cost Accounting for Dummies** — Kenneth Boyd. Custos, orçamento e preço.
- **Corporate Finance** — Berk e DeMarzo. Principal de corporate finance; matemática financeira e giro de apoio.
- **Valuation** — McKinsey & Company (Koller, Goedhart e Wessels). Principal de valuation.
- **Treinamento ITA Finance 2026** — os três demonstrativos e o Case Atlas, matemática financeira (material, lista e gabarito), IFRS 16, EBITDA ajustado e ROIC.
- **Matemática financeira básica** — aulas 01 a 07 (falta a aula 04).
- **Apostila Poli Finance 2022.1** e os guias internos da ITA Finance (ROE × ROIC, payout, soma das partes, TIR real × NTN-B).
- Notas do **Damodaran** sobre custo de capital e múltiplos; **Investment Banking** — Rosenbaum e Pearl.
- **The Red Book** e **The 400 IB Questions & Answers**. Módulo de entrevista.

## Mudar o curso

Os arquivos do curso ficam somente leitura durante as aulas. Para mudar o curso (material novo, uma unidade fraca), digite `! node .claude/scripts/course.js mode build` no Claude Code e abra um chat novo: o construtor assume. Outro comando só do aluno: `! node .claude/scripts/course.js reset --yes` reinicia seu progresso (com backup).

---

Feito com trail-creator.
