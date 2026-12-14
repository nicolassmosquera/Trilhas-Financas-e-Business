# Como Funcionam os Negócios

Trilha transversal de *Finanças e Business* (B1): o que acontece por dentro de qualquer empresa, sempre comparando o Brasil com os EUA.

Começa pela infraestrutura que toda empresa usa:
- receber e pagar: Pix × FedNow, boleto × ACH, o arranjo do cartão e o Durbin Amendment;
- o documento fiscal: NF-e × invoice;
- financiar o giro;
- a folha, a forma jurídica e a falência (Delaware, Chapter 11);
- o comércio exterior;
- processos, ERP e supply chain.

Depois vêm os impostos: a reforma tributária brasileira × a sales tax estadual e o imposto de renda corporativo americano.
Por fim, as lentes para analisar qualquer negócio:
- as cinco forças e a vantagem competitiva;
- os 7 Powers;
- a economia de plataformas;
- ler um 10-K;
- *market sizing* e os casos do *Case in Point*.

Os setores, um a um, ficam na trilha B2.

Um curso socrático que roda dentro do [Claude Code](https://code.claude.com). O Claude é o tutor: ensina unidade por unidade, pergunta mais do que explica, acompanha seu progresso e lembra como você aprende.

## Começar

1. Instale o [Node.js](https://nodejs.org) 20+ e o Claude Code.
2. Abra esta pasta no Claude Code (`claude` num terminal dentro dela, ou o app desktop).
3. Diga oi. Na primeira vez, o tutor pergunta em que idioma você quer estudar (português ou inglês) e faz uma breve apresentação.

## Como funciona

- **Uma unidade por chat.** Quando uma unidade termina, abra um chat novo (ou digite `/clear`) e diga oi: a próxima começa. Pode parar a qualquer momento; o próximo chat retoma de onde você parou.
- **Quem pensa é você.** O tutor pergunta antes de explicar, porque o que você produz é o que fica. Quando quiser uma resposta direta, diga "só me fala".
- **Seguir o dinheiro e o documento.** Cada unidade de infraestrutura acompanha uma transação real do começo ao fim: um Pix de R$ 100, um boleto, uma compra no cartão, uma NF-e, um salário, uma importação. Por onde passa, quem fica com quanto e em quantos dias.
- **Fluências.** Quase toda unidade termina com uma tarefa nova que você faz sozinho. Não há resposta única. Pode ser:
  - explicar o fluxo do dinheiro numa empresa nova;
  - calcular o imposto de um produto;
  - fazer um *market sizing*;
  - ler o Item 1 de um 10-K e desenhar o modelo de negócio;
  - responder um caso no formato do *Case in Point*.

  Um segundo Claude, que não deu a aula, avalia o raciocínio contra uma condição fixa. Não passar nunca trava o curso.
- **Fontes oficiais.** As regras e os números vêm das leis, normas e relatórios do Bacen, da Febraban, da Receita, do Fed, do IRS e do Congresso americano. O tutor completa com o funcionamento por dentro, que quase nunca está escrito, e avisa quando a informação é dele.
- **Resumos.** Cada unidade deixa um resumo em `notes/`, com onde você tropeçou e o que revisar.
- **Comandos:** `/language` troca o idioma; `/revisit` reconstrói de memória uma unidade passada, começando pelas mais fracas.
- **Seus dados ficam aqui.** Progresso (`course/state.json`), as notas do tutor sobre você (`course/learner.md`) e seus resumos (`notes/`) são locais e não vão para o git.

## Pré-requisitos

- O módulo de contabilidade da trilha F1 (balanço, DRE, DFC, índices, tributos no Brasil)
- Inglês de leitura (os documentos americanos e boa parte dos livros estão em inglês)

## Unidades

| Id | Título | O que cobre |
|---|---|---|
| 0 | Boas-vindas | Como o curso funciona; seu histórico, objetivos e ritmo. |
| **1** | **Receber e pagar** | |
| 1.1 | O mapa dos pagamentos: quem move o dinheiro | Bancos, instituições de pagamento, arranjos, câmaras de liquidação, reservas no BC; os meios de pagamento por volume, BR × EUA. |
| 1.2 | Pagamento instantâneo: Pix × FedNow e RTP | DICT, SPI, liquidação bruta em tempo real, quem paga a conta; por que o Pix pegou e o FedNow não; Zelle. Marco: seguir um Pix de R$ 100. |
| 1.3 | Débito recorrente: Pix Automático e ACH | Autorização, agendamento e liquidação em lote; o ACH como espinha do B2B e da folha nos EUA; o cheque que ainda existe. |
| 1.4 | O boleto, do registro à liquidação | Cobrança registrada, código de barras, CIP/Nuclea, compensação, float; a *invoice* paga por ACH ou cheque. Marco: seguir um boleto de R$ 100. |
| 1.5 | Cartão: o arranjo de quatro partes | Emissor, credenciadora, bandeira, subcredenciador; MDR, intercâmbio, taxa de bandeira; prazo de liquidação e antecipação de recebíveis. Marco: seguir uma compra de R$ 100 no crédito. |
| 1.6 | Quem fica com quanto: intercâmbio e o Durbin Amendment | O teto do intercâmbio no débito americano, bancos isentos, roteamento; o modelo econômico das bandeiras. |
| 1.7 | Crédito ao consumidor: score, Cadastro Positivo e BNPL | Birôs, score positivo × negativo, FICO; parcelado sem juros brasileiro × BNPL americano. |
| P1 | Prática — o fluxo de pagamentos de uma empresa nova | Desenhar, para um e-commerce que vende no Brasil e nos EUA, por onde entra o dinheiro, quanto fica no caminho e em quantos dias. |
| **2** | **O documento fiscal e o capital de giro** | |
| 2.1 | NF-e × invoice: o que o documento fiscal carrega | Autorização pela SEFAZ, chave de acesso, DANFE, eventos (cancelamento, manifestação); a invoice privada e o EDI nos EUA. Marco: seguir uma NF-e de venda. |
| 2.2 | Financiar o giro: duplicata, desconto, FIDC e factoring | Duplicata escritural, desconto e antecipação, FIDC, factoring; quem financia o giro no Brasil. |
| 2.3 | O giro nos EUA: crédito bancário, ABS e private credit | Linhas rotativas, commercial paper, ABS, o crescimento do private credit; por que o mercado de capitais pesa mais lá. |
| **3** | **Pessoas, forma jurídica e quebra** | |
| 3.1 | A folha de pagamento: eSocial × payroll americano | CLT, encargos, FGTS, 13º e férias, eventos do eSocial; withholding, FICA, FUTA, W-2, Form 941, 401(k) e seguro-saúde. Marco: o custo total de um salário de R$ 10.000 e de US$ 10.000. |
| 3.2 | Forma jurídica e governança: S.A. e Ltda. × Delaware | Sociedade por ações, direitos do acionista, assembleia, administração, dividendo mínimo; C-corp e LLC, por que Delaware. |
| 3.3 | Quando a empresa quebra: recuperação judicial × Chapter 11 | Plano, assembleia de credores, stay period, classes e prioridade (art. 83), DIP financing; cram-down. |
| **4** | **Comércio exterior e operações** | |
| 4.1 | Câmbio e comércio exterior: marco cambial × tarifas | Contrato de câmbio, Siscomex, Incoterms; a política tarifária americana (232, 301, IEEPA) e a disputa judicial. Marco: seguir uma importação de US$ 10.000. |
| 4.2 | Processos de negócio e ERP: do pedido ao caixa | Order-to-cash, procure-to-pay, record-to-report; como o ERP integra vendas, estoque e contabilidade. |
| 4.3 | Produção e gargalos | Teoria das restrições, throughput, estoque e despesa operacional; MRP e planejamento da produção. |
| 4.4 | Supply chain: ajuste estratégico, drivers e métricas | Responsividade × eficiência, os seis drivers, métricas da cadeia. |
| 4.5 | Estoque e disponibilidade | Lote econômico, estoque de ciclo e de segurança, nível de serviço. |
| 4.6 | Distribuição, e-commerce e transporte | Redes de distribuição, última milha, modais e o custo do frete. |
| 4.7 | Custeio para decidir: por ordem, ABC e rateio | Custeio por ordem, ABC, custos de suporte e comuns, rentabilidade por cliente e produto. |
| **5** | **Impostos: Brasil × EUA** | |
| 5.1 | O sistema que está saindo e por que reformar | ICMS, ISS, PIS, COFINS e IPI; cumulatividade, guerra fiscal, substituição tributária; o desenho do IVA dual (IBS + CBS) e do Imposto Seletivo. |
| 5.2 | Como funciona o IVA dual | Fato gerador, base, alíquota de referência, não cumulatividade plena e crédito financeiro. |
| 5.3 | Split payment e a nota fiscal da reforma | O recolhimento na liquidação financeira, os campos de IBS/CBS na NF-e. Marco: seguir uma venda de R$ 100 com split payment. |
| 5.4 | Regimes diferenciados, Simples, Imposto Seletivo e a transição | Reduções de 30% e 60%, Simples e o "por fora", cashback, o calendário 2026–2033. |
| 5.5 | Sales tax estadual e o caso Wayfair | Imposto no consumo final, nexus econômico, alíquotas por estado e município, o marketplace facilitator. |
| 5.6 | Imposto de renda corporativo: EUA × Brasil | Os 21% federais, impostos estaduais, depreciação acelerada e a OBBBA; IRPJ/CSLL e lucro real × presumido (revisão da F1 1.9). |
| P2 | Prática — a carga tributária de um produto | O imposto embutido num produto vendido no Brasil (antes e depois da reforma) e nos EUA (estado com e sem sales tax). |
| **6** | **As lentes de análise** | |
| 6.1 | As cinco forças e a análise setorial | Rivalidade, entrantes, substitutos, poder de compradores e fornecedores; mapa do setor, profit pool. |
| 6.2 | Estratégias genéricas e posicionamento | Custo × diferenciação × foco, "preso no meio", criação de valor. |
| 6.3 | Vantagem competitiva e barreiras de entrada | Vantagens de oferta e de demanda, economias de escala, como medir a vantagem. |
| 6.4 | Os 7 Powers e o fosso | Escala, rede, contraposicionamento, custo de troca, marca, recurso exclusivo, processo; quando cada poder surge. |
| 6.5 | Jogos competitivos: guerra de preços, entrada e cooperação | Dilema do prisioneiro, comprometimento, dissuasão de entrada, cooperação tácita. |
| 6.6 | As fronteiras da empresa: fazer, comprar ou diversificar | Integração vertical, terceirização, contratos, diversificação. |
| 6.7 | Economia de plataformas e unit economics | Take rate, efeito de rede, CAC, LTV, payback, métricas de SaaS (ARR, churn, NRR). |
| 6.8 | Marketing: segmento, posicionamento, marca e preço | Segmentação, posicionamento, brand equity, estratégias de preço. |
| 6.9 | Ler um 10-K e entender o negócio | Items 1, 1A e 7; o que perguntar sobre o negócio, o cliente e o caixa; as diferenças de GAAP × IFRS que mudam os números. |
| 6.10 | Avaliar a gestão e a alocação de capital | Histórico, incentivos, alocação de capital, crescimento e M&A. |
| 6.11 | Market sizing e o método de caso | Estimativas de mercado, perguntas de fatores, o Ivy Case System. |
| P3 | Prática — Case in Point I | Harley-Davidson, Coors e Netflix. |
| P4 | Prática — Case in Point II | Xhead (entrada em mercado), Flatline (lucratividade) e Blade to Blade (M&A). |
| P5 | Projeto — o modelo de negócio de uma empresa real | Ler o Item 1, desenhar o modelo de negócio, as forças, o poder e o fluxo do dinheiro. |
| **7** | **Empreender (opcional)** | |
| 7.1 | De zero a um: monopólio, segredos e distribuição | Monopólio × competição, vantagem do último a chegar, lei de potência, distribuição. |
| 7.2 | Financiar uma startup: rodadas, diluição e preferências | Ações, opções, notas conversíveis, pre/post-money, pool de opções, liquidation preference e waterfall. |
| P6 | Prática — a tabela de capitalização | Os três exemplos passo a passo do livro, com números novos. |
| 7.3 | Gerir quando dá errado | Demissões, cultura, contratar executivos, decidir sem informação completa. |

## Materiais

**Estratégia e análise**
- **The Five Competitive Forces That Shape Strategy** e **Competitive Strategy** — Michael Porter.
- **A Economia da Estratégia** — Besanko, Dranove, Shanley e Schaefer.
- **Competition Demystified** — Greenwald e Kahn. **7 Powers** — Hamilton Helmer. **Measuring the Moat** — Mauboussin (2024).
- **The Investment Checklist** — Michael Shearn. **Marketing Management** — Kotler e Keller.
- **Case in Point**, 11ª ed. — Marc Cosentino. Os casos das práticas.

**Operações**
- **Supply Chain Management** — Chopra, Meindl e Kalra. **Concepts in Enterprise Resource Planning**, 4ª ed. — Monk e Wagner. **The Goal** — Goldratt e Cox.
- **Cost Accounting for Dummies** — Kenneth Boyd.

**Fontes oficiais, Brasil × EUA (as edições mais recentes)**
- Pagamentos:
  - Brasil: regulamento e relatórios do Pix e do SPI; Convenção da Cobrança da Febraban; recebíveis de cartão e arranjos de pagamento (CMN, Bacen);
  - EUA: FedNow, RTP e ACH (Nacha); Fed Payments Study; Regulation II e o relatório de intercâmbio; 10-K da Visa e da Mastercard.
- Crédito: Cadastro Positivo × CRS sobre score de crédito e CFPB sobre BNPL.
- Documento fiscal: MOC 7.0 da NF-e e a nota técnica do IBS/CBS.
- Impostos:
  - Brasil: EC 132, LC 214, LC 227, manual e perguntas da CBS;
  - EUA: South Dakota v. Wayfair, Tax Foundation, CRS sobre imposto corporativo e sobre a OBBBA.
- Giro:
  - Brasil: Lei da duplicata escritural, Relatório de Estabilidade Financeira do Bacen, boletim da ANBIMA;
  - EUA: Financial Stability Report do Fed, SIFMA Fact Book.
- Folha, forma jurídica e falência:
  - Brasil: manual do eSocial, Lei das S.A., Lei 11.101;
  - EUA: IRS Publication 15, Delaware, Chapter 11;
  - US GAAP × IFRS (EY).
- Câmbio e comércio exterior: marco cambial (Lei 14.286) × relatórios do CRS sobre tarifas.

**Leituras e research**
- **Zero to One**, **The Hard Thing About Hard Things**, **The Founder's Guide to VC Finance**, **Good to Great**.
- Research do Mercado Livre (Morgan Stanley).

## Mudar o curso

Os arquivos do curso ficam somente leitura durante as aulas. Para mudar o curso (material novo, uma unidade fraca), digite `! node .claude/scripts/course.js mode build` no Claude Code e abra um chat novo: o construtor assume. Outro comando só do aluno: `! node .claude/scripts/course.js reset --yes` reinicia seu progresso (com backup).

---

Feito com trail-creator.
