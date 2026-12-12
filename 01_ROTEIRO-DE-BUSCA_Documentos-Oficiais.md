# Roteiro de busca: documentos oficiais e atuais (Brasil e EUA)

Cada tema e cada setor é estudado **lado a lado**: como funciona no Brasil, como funciona nos EUA e o que é particular de cada um.
O Pix é particular do Brasil. O three-tier system da cerveja, o ACH e a sales tax estadual são particulares dos EUA.

**Quem baixa o quê:**
- 🤖 **Eu baixo** sozinho, porque são fontes públicas e estáveis: filings da SEC (EDGAR), leis do Planalto, normas e relatórios
  do Bacen, Fed, Census, EIA etc. Você só aprova a lista.
- 🙋 **Você baixa:** o que pede cadastro ou formulário (relatórios de consultoria) ou exige escolher a edição no site de RI
  (Formulários de Referência da CVM). Baixe para `~/Downloads` com o nome original e me avise: eu renomeio e distribuo.
  HTML vira PDF com **Imprimir → Salvar como PDF**.

## Regras de "atual"

- **Filings:** os do **exercício 2025**, publicados em 2026: 10-K (até ~março), 20-F (até ~abril), Formulário de Referência (até ~maio).
  No 10-K, o que interessa é o **Item 1 (Business)**, o **1A (Risk Factors)** e o **7 (MD&A)**. No FRE, a seção de **atividades do emissor**.
  Baixe o documento inteiro: a extração pega só as páginas citadas.
- **Relatórios anuais de órgãos e consultorias:** a edição mais recente. Dado de mais de 2 anos atrás só entra como contexto.
- **Leis e normas:** o texto compilado/vigente, com a data de download anotada.
- **Temas em movimento**, a conferir na hora de baixar: regulamentação complementar da reforma (PLP 108/2024); tarifas de importação
  dos EUA (2025–26) e a disputa judicial em torno delas; a lei tributária americana de 2025 ("One Big Beautiful Bill Act");
  a regra de open banking do CFPB (seção 1033); a lei de stablecoins (GENIUS Act, 2025).

## Os portais

| Brasil | EUA |
|---|---|
| **CVM / RI das empresas** (`ri.<empresa>.com.br` → Formulário de Referência) | **SEC EDGAR**: sec.gov/edgar/search → empresa → *Filing types* `10-K` ou `20-F` |
| **Bacen**: bcb.gov.br (Publicações, Estatísticas, Busca de normas) | **Federal Reserve**: federalreserve.gov (Payments Study, FedNow, Reg II) e frbservices.org |
| **Planalto**: planalto.gov.br (texto compilado) | **Congress / eCFR**: congress.gov (leis) e ecfr.gov (regulamentos vigentes) |
| **Fazenda / Receita**: gov.br/fazenda, gov.br/receitafederal | **IRS** (irs.gov) e **Tax Foundation** (taxfoundation.org, dados de impostos estaduais) |
| **IBGE**: ibge.gov.br | **Census Bureau** (census.gov), **BLS** (bls.gov), **BEA** (bea.gov) |
| **ANBIMA**: anbima.com.br | **SIFMA**: sifma.org (fact book do mercado de capitais) |
| Reguladores setoriais: ANEEL, ANP, ANS, ANATEL, ANTT, ANAC, Conab, EPE | Reguladores setoriais: FERC, EIA, CMS, FCC, FAA, USDA, TTB |

**Truque de busca:** `site:` mais `filetype:pdf`. Exemplo: `site:federalreserve.gov filetype:pdf payments study`.

---

# Trilha B1: Como Funcionam os Negócios (transversal)

## Bloco 1: a infraestrutura comum

| Tema | Brasil | EUA |
|---|---|---|
| **Visão geral dos pagamentos** | 🤖 Bacen *Relatório de Economia Bancária* (último) · 🙋 Febraban *Pesquisa de Tecnologia Bancária* | 🤖 **Federal Reserve Payments Study** (último) · 🙋 McKinsey *Global Payments Report* (último; cobre os dois) |
| **Pagamento instantâneo** | 🤖 Regulamento do **Pix** (Res. BCB 1/2020, vigente), Pix Automático, estatísticas | 🤖 **FedNow** (frbservices.org) e **RTP** (theclearinghouse.org); **Zelle** (P2P entre bancos) |
| **Transferências e débito em conta** | 🤖 TED/STR (bcb.gov.br) | 🤖 **ACH**: regras e estatísticas da **Nacha** (nacha.org); **Fedwire**; **cheque** (ainda forte no B2B) |
| **Boleto** (particularidade BR) | 🙋 Febraban e **Nuclea** (ex-CIP): cobrança registrada, Nova Plataforma de Cobrança | n/a (o equivalente prático é a *invoice* paga por ACH ou cheque) |
| **Cartão** | 🤖 Arranjos de pagamento no Bacen; registro de recebíveis (Res. CMN 4.734/2019) · 🙋 ABECS (estatísticas) | 🤖 **Durbin Amendment / Regulation II** (teto do intercâmbio no débito, ecfr.gov e federalreserve.gov) · 10-K da **Visa** e da **Mastercard** (o arranjo explicado por quem o opera) |
| **Crédito ao consumidor e score** | 🤖 Cadastro Positivo (Bacen) | 🤖 CFPB: relatórios sobre *credit reporting* e **BNPL** |
| **Nota fiscal / documento fiscal** | 🤖 Portal da **NF-e**: Manual do Contribuinte e Notas Técnicas da reforma · SPED | n/a, sem nota fiscal eletrônica nacional: a *invoice* é privada. **EDI** no varejo (padrões GS1/X12, visão geral) |
| **Financiar o giro** | 🤖 Lei da duplicata escritural (13.775/2018) · ANBIMA *Boletim de Mercado de Capitais* · Res. CVM 175 (FIDC) | 🤖 SIFMA *Capital Markets Fact Book* · **factoring / ABS** · Fed *Financial Stability Report* (seção de **private credit**) |
| **Folha e obrigações trabalhistas** | 🤖 eSocial (visão geral) | 🤖 IRS: payroll taxes (Form 941, W-2) · visão geral de **401(k)** e seguro-saúde pelo empregador |
| **Forma jurídica, governança e falência** | 🤖 Lei das S.A. (6.404/76, compilada, só os capítulos-chave) · Lei de recuperação judicial (11.101/2005) | 🤖 **Delaware** (por que todo mundo incorpora lá) · **Chapter 11** (uscourts.gov, visão geral) · **US GAAP × IFRS** (FASB) |
| **Câmbio e comércio exterior** | 🤖 Marco cambial (Lei 14.286/2021) · Portal Único Siscomex | 🤖 **Tarifas**: USTR e CBP (estado atual) · *Incoterms* (visão geral) |

Os livros deste bloco já estão na pasta: Chopra (supply chain) e Monk & Wagner (processos e ERP).

## Bloco 2: impostos

| Brasil | EUA |
|---|---|
| 🤖 **EC 132/2023** e **LC 214/2025** (IBS, CBS e imposto seletivo), compiladas | 🤖 Não há IVA federal: há **sales tax** estadual e local, cobrada só no varejo |
| 🤖 PLP 108/2024: verificar se virou lei | 🤖 **South Dakota v. Wayfair** (2018): nexo econômico, que obriga o e-commerce a recolher em cada estado |
| 🤖 Cartilha, perguntas e respostas e cronograma 2026–2033 (gov.br/fazenda) | 🤖 Imposto de renda corporativo: federal de 21% (TCJA 2017) mais estadual; mudanças da lei de 2025 |
| Regime atual (ICMS, PIS/COFINS, IPI, ISS, ST, Simples): guia "Impostos e JCP" (já na F1) | 🤖 Tax Foundation: *State Business Tax Climate Index* e tabelas de sales tax |

## Bloco 3: as lentes

Já estão na pasta: Porter, Besanko, *7 Powers*, *Competition Demystified*, Mauboussin, Kotler, Chopra e Monk & Wagner. Não é preciso buscar nada.

---

# Trilha B2: Setores da Economia (BR × EUA)

Kit por setor:
- 1 primer: o research de cobertura que você tiver, ou o relatório anual do setor;
- o filing de 2 a 3 empresas de cada país;
- o dado oficial / regulador de cada país.

Os filings da SEC 🤖 eu baixo. Os FREs 🙋 você baixa no RI. Muitas brasileiras também arquivam **20-F** na SEC
(marcadas com ⓢ abaixo); para essas, eu baixo o 20-F e o FRE fica opcional.

## Consumo e serviços

| Setor | Empresas BR | Empresas EUA | Dado / regulador BR | Dado / regulador EUA | Particularidade EUA |
|---|---|---|---|---|---|
| **Varejo e e-commerce** | Mercado Livre (10-K), Magalu, Assaí | **Amazon, Walmart, Costco**, Shopify | IBGE PMC · 🙋 NielsenIQ *Webshoppers* | Census *Monthly/Quarterly Retail & E-commerce* · NRF | Clubes de atacado, retail media, sales tax por estado |
| **Bancos, pagamentos, fintech** | Itaú ⓢ, Nubank ⓢ, StoneCo ⓢ | **JPMorgan, Visa, Mastercard**, PayPal, Block | Bacen REB | **FDIC Quarterly Banking Profile** · Fed | Sistema bancário fragmentado (milhares de bancos), cartão de crédito como produto central |
| **Seguros** | BB Seguridade, Porto | **Progressive**, Berkshire Hathaway (GEICO e o *float*) | SUSEP | NAIC | Regulação **estadual** |
| **Bebidas** | Ambev ⓢ | **AB InBev** ⓢ (dona da Budweiser), **Molson Coors, Constellation Brands**, Coca-Cola | 🤖 MAPA *Anuário da Cerveja* | **TTB** · Brewers Association | **Three-tier system** (produtor → distribuidor → varejo, obrigatório por lei) |
| **Alimentos e proteína** | JBS ⓢ, BRF/MBRF | **Tyson**, PepsiCo | Conab | USDA ERS | Integração vertical na carne |
| **Moda e vestuário** | Lojas Renner, Azzas 2154 | **Nike, TJX**, Tapestry · globais: 🙋 Inditex, LVMH | ABIT · 🙋 **BoF–McKinsey *State of Fashion*** | Census · tarifas (USTR) | *Off-price* (TJX) e o peso das tarifas na importação |
| **Restaurantes e franquias** | Zamp (Burger King BR) | **McDonald's, Starbucks, Chipotle** | ABF (franquias) | FTC: **Franchise Disclosure Document** | McDonald's como negócio imobiliário |
| **Educação** | Cogna, Yduqs | Grand Canyon Education, Duolingo | INEP/MEC (Censo da Educação Superior) | NCES · Dept. of Education (*student loans*) | Dívida estudantil e universidades sem fins lucrativos |

## Tecnologia, mídia e telecom

| Setor | Empresas BR | Empresas EUA | Dado / regulador BR | Dado / regulador EUA | Particularidade EUA |
|---|---|---|---|---|---|
| **Tecnologia e a cadeia da IA** | Totvs | **Nvidia, Microsoft, Alphabet, Amazon (AWS), Meta**, TSMC ⓢ | n/a | 🤖 Stanford **AI Index** | Capex de data center, concentração em hyperscalers |
| **Telecom** | Vivo (Telefônica Brasil ⓢ), TIM ⓢ | **Verizon, AT&T**, T-Mobile | ANATEL | **FCC** | Leilão de espectro, cabo × fibra |
| **Mídia e streaming** | (Globo é fechada; usar o setor) | **Netflix, Disney**, Comcast | ANCINE | n/a | Fim do *bundle* da TV a cabo |

## Energia, commodities e indústria

| Setor | Empresas BR | Empresas EUA | Dado / regulador BR | Dado / regulador EUA | Particularidade EUA |
|---|---|---|---|---|---|
| **Petróleo e gás** | Petrobras ⓢ, PRIO | **ExxonMobil, Chevron** | ANP · EPE (*Balanço Energético Nacional*) | 🤖 **EIA** (*Annual Energy Outlook*) · IEA *World Energy Outlook* | Shale |
| **Setor elétrico** | Eletrobras ⓢ, **CPFL**, Equatorial | **NextEra, Duke, Constellation Energy**, Vistra | ANEEL · EPE (PDE) · CCEE (mercado livre de energia) | **FERC**, comissões estaduais (PUCs), ISOs (PJM, ERCOT) · EIA | Regulação estadual, mercados regionais, nuclear e data centers |
| **Mineração** | Vale ⓢ | **Freeport-McMoRan** · globais: BHP ⓢ, Rio Tinto ⓢ | ANM | USGS *Mineral Commodity Summaries* | Minerais críticos |
| **Agronegócio** | SLC Agrícola, (cadeia da soja) | **Deere, ADM, Bunge, Corteva** | Conab · MAPA | 🤖 **USDA WASDE** e ERS | Subsídios (Farm Bill) |
| **Aeroespacial e defesa** | Embraer ⓢ | **Boeing, Lockheed Martin, RTX** | n/a | DoD (orçamento) · FAA | O governo como cliente |
| **Automóveis** | (montadoras são estrangeiras; usar Anfavea) | **Tesla, GM, Ford** | Anfavea | NHTSA · EPA | Lei das concessionárias (*dealer franchise laws*) |

## Saúde, logística, imóveis e infraestrutura

| Setor | Empresas BR | Empresas EUA | Dado / regulador BR | Dado / regulador EUA | Particularidade EUA |
|---|---|---|---|---|---|
| **Saúde: planos e hospitais** | Hapvida, Rede D'Or, Odontoprev | **UnitedHealth, HCA, CVS** | ANS | 🤖 **CMS** (*National Health Expenditure*) | Seguro pelo empregador, Medicare/Medicaid, PBMs |
| **Farmacêutico** | Hypera | **Eli Lilly, Pfizer** · global: Novo Nordisk ⓢ | Anvisa · CMED (preço) | **FDA** | Preço livre e patentes (GLP-1 como caso) |
| **Logística e transporte** | Rumo, Tegma, JSL | **UPS, FedEx, Union Pacific** | ANTT | Surface Transportation Board · BTS | Ferrovia de carga privada e lucrativa |
| **Mobilidade e aviação** | Localiza, Azul/Gol | **Uber, Delta** | ANAC | FAA · BTS | n/a |
| **Construção e imóveis** | MRV, Cyrela | **D.R. Horton, Lennar** · REITs: **Prologis**, Simon | Abrainc · Bacen (crédito imobiliário) | Census (*housing starts*) · **Fannie Mae / Freddie Mac** | Hipoteca fixa de 30 anos, REITs |
| **Saneamento e concessões** | **Sabesp** ⓢ, Motiva | **American Water Works**, Waste Management | ANA · Marco do Saneamento (Lei 14.026/2020) | EPA | Utilities municipais |

## Ordem prática de busca

1. **Agora:** 🙋 os itens da B1 que precisam de você (Febraban, Nuclea, ABECS, McKinsey Payments) e os FREs dos setores
   que começarem primeiro. Eu baixo em paralelo os 🤖 da B1.
2. **Depois:** os setores da B2 em ondas de 3 a 4, na ordem em que forem construídos. Os primers de consultoria 🙋 só da onda da vez.
