# Trilhas de Finanças e Business: fontes e estado do build

Notas de trabalho do build: de onde veio cada material, como os arquivos estão nomeados, o que falta baixar e as decisões já tomadas.
A apresentação do repositório está no [`README.md`](README.md).

Quatro cursos independentes, cada um uma cópia do esqueleto `trail-creator`.
Para construir um deles: abrir a pasta da trilha no Claude Code e começar o build. Sem `plan.json`, o hook de sessão leva à fase 1 (survey).

## Estado do build (2026-12-13)

| Trilha | Estado | Ementa | Tamanho |
|---|---|---|---|
| F1 Fundamentos de Finanças | Todas as unidades escritas e revisadas; `validate` sem erros. Falta decidir entre animar (fase 7) ou finalizar sem animações | Aprovada em 2026-12-12: [`course/map.json`](Trilha-F1-Fundamentos-de-Financas/course/map.json) (a versão legível fica em `.builder/work/ementa-proposta.md`, fora do git) | 54 unidades |
| F2 Mercados e Investimentos | Ementa aprovada; o build ainda não começou | [`EMENTA.md`](Trilha-F2-Mercados-e-Investimentos/EMENTA.md) | 67 unidades (52 aulas no núcleo + 2 módulos opcionais) |
| B1 Como Funcionam os Negócios | Ementa aprovada; o build ainda não começou | [`EMENTA.md`](Trilha-B1-Como-Funcionam-os-Negocios/EMENTA.md) | 47 unidades |
| B2 Setores da Economia | Ementa aprovada; o build ainda não começou | [`EMENTA.md`](Trilha-B2-Setores-da-Economia/EMENTA.md) | 36 unidades |

As ementas da F2, da B1 e da B2 foram aprovadas pelo Nicolas em 2026-12-13, como estão.
Elas foram desenhadas pela estrutura dos materiais (bookmarks, sumários, localização dos Items nos 10-K e dos artigos nas leis), sem ler o conteúdo.
Cada uma traz módulos, unidades, fontes com páginas do PDF, fluência, candidatas a animação, políticas e os pontos que ainda podem ser revistos.

**Para o builder de cada uma:** não desenhe a ementa do zero. Na fase 1 (survey), confira a estrutura com o `build.js outline`. Na fase 2, parta da `EMENTA.md`:
- as decisões dela valem;
- a conversa com o Nicolas cobre só os "Pontos em aberto" do fim do arquivo e as escolhas que a ementa não fixa (extração e animações);
- registre `syllabus_approved_at: 2026-12-13` no `plan.json`.

**Ordem sugerida:** F1 → B1 → B2 → F2. A B1 pede a contabilidade da F1; a B2 reaproveita as lentes da B1; a F2 pede a F1 inteira (e a Trilha-02 para CAPM e fatores).
O projeto de valuation da F1 (P6–P8) usa os relatórios da B2, que já estão baixados: dá para fazê-lo antes de cursar a B2.

Fontes: Notion e Drive da ITA Finance (pasta "Recursos/Books", "Treinamento 2026", curso Wharton de contabilidade)
e a apostila do curso Poli Finance 2022.1. Baixado em 2026-12-11.

Convenção de nomes em `materials/raw/`: `NN_PAPEL_Autor_Titulo.ext`. O papel é uma sugestão para a fase 2 (creation chat),
não uma decisão:
`PRINCIPAL` (ensina a partir dela), `APOIO` (outro ângulo ou aprofundamento), `SLIDES`/`TREINAMENTO` (aulas já divididas),
`GUIA` (notas curtas internas), `APOSTILA`, `EXERCICIOS`, `CASO`/`CASO-RESEARCH`, `LEITURA` (formação, sem exercícios), `REFERENCIA`.

## Trilha F1: Fundamentos de Finanças (67 arquivos, ~157 MB)

Contabilidade → matemática financeira → corporate finance → valuation → simulado de entrevista.

| Faixa | O que é |
|---|---|
| 01 | Berk & DeMarzo, *Corporate Finance* (livro principal) |
| 06 | Berman & Knight, *Financial Intelligence* (rev.): finanças para gestores (principal do módulo de gestão) |
| 02–05 | Marion, *Contabilidade Básica* 10ª ed. (PT); Merrill Lynch guide; Impostos e JCP; BR vs US GAAP |
| 10–11 | Wharton *Introduction to Financial Accounting*: os slides das 4 semanas (em ordem: W1-1 … W4-5), o relatório anual da 3M 2012 usado nos casos e a solução Excel do caso Relic Spotter |
| 20–22 | Treinamento ITA Finance 2026 (PT): 3 demonstrativos + Case Atlas (e planilha), matemática financeira (material, lista, gabarito), IFRS 16 / EBITDA ajustado / ROIC |
| 25 | Matemática financeira básica: aulas 01–07 (falta a aula 04 no Drive) |
| 30–36 | McKinsey *Valuation* (principal de valuation); Damodaran *Investment Valuation* e *Applied Corporate Finance*; Rosenbaum *Investment Banking*; guias internos (ROE/ROIC, Payout, SOTP, TIR real vs NTN-B); notas do Damodaran (custo de capital, múltiplos) |
| 40–41 | Apostila Poli Finance 2022.1; Material de Estudo PS 2025.1 da ITA Finance |
| 50–51 | *The 400 IB Questions & Answers*, *The Red Book* (prática / simulado) |
| 90 | Dicionário de Finanças |

## Trilha F2: Mercados e Investimentos (24 arquivos, ~119 MB)

SFN e macro → renda fixa → ações e portfólio (CAPM, fatores) → derivativos → crédito, captação e bancos → finanças pessoais; leituras (Graham, Munger) e aprofundamento de valuation como módulos opcionais.
Ementa proposta: [`EMENTA.md`](Trilha-F2-Mercados-e-Investimentos/EMENTA.md).
A Trilha-02 (Regressão e Análise de Dados) é pré-requisito natural dos módulos de CAPM, fatores e séries de retornos.

| Faixa | O que é |
|---|---|
| 01–03 | Bodie, Kane & Marcus, *Investments* (principal), mais o formulário e a notação do BKM |
| 10–14 | Fabozzi, *CFA L1 Fixed Income* com workbook; Tesouro Nacional; Órama Renda Fixa A–Z; Gatto, *Credit Investor's Handbook* |
| 20–21 | Hull, *Opções, Futuros e Outros Derivativos* (PT, 2016); Livro TOP Derivativos |
| 30–37 | Livro TOP CVM (principal do SFN); IBRI-CVM; SFN e mercado de capitais; conhecimentos bancários; Selic; CPA-10 e CPA-20 |
| 40–42 | Treinamento 2026: macroeconomia (apresentação e material teórico) e produtos financeiros; Blanchard, *Macroeconomia* |
| 50–51 | Graham, *The Intelligent Investor*; Munger, *Poor Charlie's Almanack* |
| 60–65 | **Herdado da F1** (pedido do Nicolas, 2026-12-12): Berk, McKinsey, Damodaran (os dois livros), Rosenbaum e o Material PS 2025.1. A F1 deixou de fora capítulos que pertencem à F2: títulos, carteira/CAPM, eficiência, opções, captação, dívida, leasing, risk management, bancos, IPO/M&A. A lista, com as páginas, está em `Trilha-F2-Mercados-e-Investimentos/.builder/work/herdado-da-F1.md`. |

## Trilha B1: Como Funcionam os Negócios (70 arquivos, ~274 MB)

Trilha transversal, sempre comparando **Brasil × EUA**. A ordem dos blocos:

1. A infraestrutura comum que toda empresa usa:
   - receber e pagar: Pix × FedNow/ACH, boleto, cartão (incluindo o Durbin Amendment);
   - documento fiscal: NF-e × a invoice privada;
   - financiar o giro;
   - folha, forma jurídica e falência (Delaware, Chapter 11);
   - comércio exterior;
   - processos/ERP e supply chain.
2. Impostos: reforma tributária brasileira × sales tax estadual e imposto de renda corporativo americano.
3. As lentes de análise.

Os setores ficam todos na B2.
Pré-requisito: o módulo de contabilidade da F1.
Ementa proposta: [`EMENTA.md`](Trilha-B1-Como-Funcionam-os-Negocios/EMENTA.md), em sete módulos (pagamentos; documento fiscal e giro; folha, forma jurídica e falência; comex e operações; impostos; lentes; empreender).
Documentos oficiais baixados em 2026-12-11 (os mais recentes disponíveis). Roteiro de busca: `01_ROTEIRO-DE-BUSCA_Documentos-Oficiais.md`.

| Faixa | O que é |
|---|---|
| 01–09 | Porter (artigo das 5 forças e *Competitive Strategy*); Besanko, *A Economia da Estratégia*; *Competition Demystified*; *7 Powers*; *Measuring the Moat*; *The Investment Checklist*; Kotler, *Marketing Management*; *Cost Accounting for Dummies* |
| 10 | Cosentino, *Case in Point* |
| 11–13 | Chopra, Meindl & Kalra, *Supply Chain Management* (2016); Monk & Wagner, *Concepts in Enterprise Resource Planning* 4ª ed.; Goldratt & Cox, *The Goal* 3ª ed. (operações, gargalos) |
| 20, 24, 25 | Research: Mercado Livre (Morgan Stanley), BCG *Shopping in Brazil* (2015, antigo: só contexto), Research Brasil |
| 30–33 | *Good to Great*, *Zero to One*, *The Hard Thing About Hard Things*, *The Founder's Guide to VC Finance* |
| 50–54 | Pagamentos: Pix (relatório de gestão 2023–2025, regulamento, Pix Automático, SPI 2025) × FedNow, RTP e ACH (Nacha), estudo de pagamentos do Fed |
| 55 | Cartão: Res. CMN 4.734, Res. BCB 150, Regulation II (Durbin) e o relatório de interchange do Fed, 10-K da Visa (FY2026) e da Mastercard (FY2025) |
| 56–57 | Crédito: Cadastro Positivo × CRS sobre score de crédito, CFPB sobre BNPL (2025) |
| 50 (boleto) | Febraban: Convenção da Cobrança (FB-0061), Plataforma Centralizada de Recebíveis (30 bi boletos, 2026), Pesquisa de Tecnologia Bancária 2026 (vol. 2) |
| 60–61 | Documento fiscal: MOC 7.0 da NF-e/NFC-e, NT 2025.002 v1.53 (campos de IBS/CBS) |
| 63–66 | Impostos: EC 132, LC 214 compilada, LC 227/2026, manual da CBS e perguntas e respostas (Receita, Fazenda) × Wayfair, Tax Foundation (2026/2027), CRS sobre corporate tax e OBBBA |
| 70–72 | Giro: Lei 13.775 (duplicata escritural), REF do Bacen (out/2026), Boletim ANBIMA (xlsx) × Financial Stability Report do Fed (nov/2026), SIFMA Fact Book 2026 |
| 74–75 | Folha: manual do eSocial × IRS Pub 15 (2026) |
| 76–79 | Jurídico: Lei 6.404 × Delaware; Lei 11.101 × Chapter 11; US GAAP × IFRS (EY, 2026) |
| 80–82 | Câmbio e comex: Lei 14.286 × três relatórios do CRS sobre tarifas (até dez/2026) |

## Trilha B2: Setores da Economia (134 arquivos, ~760 MB)

Esta trilha vem depois da B1 e reaproveita as lentes. Cobre todos os setores, cada um com empresas e regulação do Brasil e dos EUA:

- **Consumo e serviços:** varejo/e-commerce, bancos/pagamentos, seguros, bebidas, alimentos/proteína, moda, restaurantes/franquias, educação.
- **Tecnologia, mídia e telecom:** tecnologia/IA, telecom, mídia/streaming.
- **Energia, commodities e indústria:** petróleo e gás, setor elétrico, mineração, agro, aeroespacial/defesa, automóveis.
- **Saúde, logística, imóveis e infraestrutura:** planos/hospitais, farmacêutico, logística, mobilidade/aviação, construção/imóveis, saneamento/concessões.

A lista de empresas e fontes de cada setor está em `01_ROTEIRO-DE-BUSCA_Documentos-Oficiais.md`.
Ementa proposta: [`EMENTA.md`](Trilha-B2-Setores-da-Economia/EMENTA.md), uma aula por setor (29) mais práticas e um projeto final comparando um par Brasil × EUA.

Aqui o nome começa pelo código do setor (`10-varejo`, `31-eletrico`, …) e depois vem o tipo:

| Tipo | O que é |
|---|---|
| `EMPRESA` (82) | Último relatório anual na SEC (10-K ou 20-F, FY2025 ou FY2026), de 3 a 5 empresas por setor, BR e EUA |
| `DADOS` (31) | Regulador ou estatística oficial do setor: IBGE, FDIC, SUSEP, MAPA, Conab, USDA, ABIT, ABF, INEP, Anatel, FCC, IEA, EIA, EPE, ANM, USGS, FAA, Anfavea, ANS, CMS, BTS, ANAC, SINISA, Marco do Saneamento, AI Index |
| `PRIMER` (18) | Explicações do CRS ou da FTC sobre a particularidade americana: álcool em três camadas, franquias, crédito estudantil, PBMs, Farm Bill, defesa, Fannie/Freddie, REITs, data centers |
| `EMPRESA` release (14) | Release de resultados 3T26 (2T26 para Azzas, Renner e Equatorial) das brasileiras sem 20-F: Magalu, Azzas, Renner, Zamp, Cogna, Totvs, Equatorial, SLC, Hapvida, Hypera, Rumo, Cyrela, Porto, Motiva |
| `RESEARCH` (3) | Tegma (Safra), Burger King Brasil (BTG), Odontoprev (Credit Suisse) |

Fontes datadas (as últimas disponíveis): SUSEP 2023, CRS sobre seguros (2016), sobre concessionárias de automóveis (2010) e sobre streaming (2020), FCC 2024.
A ANM entrou pelo Sumário Mineral 2026 e o INEP por um espelho da ABMES.

## O que falta (para baixar à mão)

- **B1, boleto e cartão:** dados da ABECS e o McKinsey Global Payments Report.
- **B2, Localiza:** o release mais recente, em ri.localiza.com (o site bloqueia downloads automáticos).
- **B2, outros:**
  - o Annual Report 2025 da Novo Nordisk (o 20-F dela só remete a ele);
  - o BoF–McKinsey *State of Fashion* e o relatório anual da LVMH (o da Inditex já está na B2);
  - o relatório de gestão da Anatel, que só está no SEI;
  - o Anuário da ANP, que só existe em xlsx ou docx por seção.
- **F1:** a aula 04 de matemática financeira.

## Decisões já tomadas com o Nicolas (para o builder, na fase 2)

- **B1 e B2: conhecimento próprio `free`.** Saber como a operação funciona por dentro é um dos objetivos do curso e quase nunca está nas referências.
  Isso inclui o fluxo do dinheiro e dos documentos, quem fica com quanto e em quantos dias, e a economia de plataformas (take rate, efeito de rede, CAC/LTV, métricas de SaaS).
  O tutor ensina isso com o próprio conhecimento, marcando o que não vem do material.
  As fontes oficiais ancoram as regras e os números.
- **B1 e B2: o tutor precisa ser adaptado.** Não são trilhas de exatas.
  Cada unidade de infraestrutura tem um marco de "seguir o dinheiro e o documento" (ex.: um boleto de R$ 100, do registro à liquidação).
  A fluência não tem resposta única. Ela pode ser:
  - explicar o fluxo do dinheiro numa empresa nova;
  - fazer um *market sizing*;
  - ler o Item 1 de um 10-K e desenhar o modelo de negócio;
  - responder um caso no formato do *Case in Point*.
- **O curso de finanças tem que ser completo: mercado, gestão e pessoa física.** O objetivo do Nicolas é gerir empresas e as próprias finanças, e o mercado financeiro também.
  - **F1 ganha um módulo de finanças para gestores**, com *Financial Intelligence* como principal, apoiado por Marion, Berk (giro e planejamento) e *Cost Accounting for Dummies* (na B1):
    - fluxo de caixa e capital de giro (ciclo de caixa, prazos médios);
    - orçamento e projeção;
    - custos, margem de contribuição, ponto de equilíbrio e preço;
    - indicadores para decidir.
  - O módulo de entrevista de IB (400 IB, Red Book) vira prática opcional, não o fechamento da trilha.
  - **F2 ganha um módulo de finanças pessoais**, com os materiais de produtos (Órama, Tesouro, CPA-10/20) e o tutor completando:
    - orçamento e reserva de emergência;
    - IR de pessoa física sobre investimentos e come-cotas;
    - previdência (PGBL × VGBL);
    - financiamento de imóvel (SAC × Price);
    - alocação por objetivo;
    - as decisões do dia a dia: consórcio × financiamento, alugar × comprar (imóvel e carro), leasing;
    - crédito ao consumidor (rotativo do cartão, cheque especial, CDC, consignado) e o custo efetivo total;
    - seguros, título de capitalização (e por que costuma ser ruim).
    - O material trata previdência, seguros, capitalização e leasing (TOP CVM, apostila de conhecimentos bancários, SFN).
      Consórcio de pessoa física e alugar × comprar quase não aparecem: o tutor ensina com o próprio conhecimento.
- **F1: valuation termina num projeto.** Avaliar uma empresa real numa planilha, com os relatórios da B2; o aluno manda o arquivo ou um print.
- **F1 e F2: SAC × Price, taxa over e 252 dias úteis, CDI e NTN-B** entram conforme a ementa. O tutor completa onde o material for raso.
- **Extração:** os livros com fórmulas de F1 e F2 estão extraídos em `_extracoes/` (a fila terminou em 2026-12-12, inclusive o research escaneado do Mercado Livre, pelo MinerU); ver o README de lá.
  B1 e B2 usam a camada de texto.

## O que ficou de fora e por quê

- **Vídeos** (aulas do Wharton, YouTube do Treinamento 2026, cursos Wall Street Prep, Bocconi, Illinois): a trilha não ingere vídeo.
  O *More Introduction to Financial Accounting* do Wharton só tem vídeos no Drive. Se valer a pena, dá para tirar transcrições depois.
- **CFA Curriculum / Schweser**: muito grandes. Bodie, Fabozzi e Hull cobrem o mesmo núcleo.
- **Pastas Econometria e Economia** (centenas de PDFs genéricos): a Trilha-02 já cobre econometria; o Blanchard ficou como apoio de macro.
- **Trading / análise técnica, Excel/VBA, Comunicação, GMAT, Principles (Brealey-Myers), Brigham**: fora do escopo ou duplicados.
  Brealey-Myers e Brigham são alternativas ao Berk, se você preferir trocar o livro principal.
- **Duplicatas**: o segundo Marion, o Hull 7ª ed. em inglês, a cópia repetida do workbook do Fabozzi.

## Copyright

Quase tudo aqui é material protegido. O `.gitignore` de cada trilha já exclui `materials/raw/`. Se algum repositório for público,
considere excluir também `materials/extracted/`.
