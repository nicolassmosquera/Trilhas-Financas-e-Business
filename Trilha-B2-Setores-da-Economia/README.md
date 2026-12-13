# Setores da Economia

Trilha de *Finanças e Business* (B2) que vem depois da B1 e aplica as lentes dela a cada setor da economia, sempre com empresas e regulação do Brasil e dos EUA.
São 29 setores em quatro blocos:
- consumo e serviços;
- tecnologia, mídia e telecom;
- energia, commodities e indústria;
- saúde, logística, imóveis e infraestrutura.

Cada aula mostra quatro coisas:
- como o setor ganha dinheiro e onde está o custo;
- o caminho do dinheiro numa transação típica;
- a regulação em cada país;
- as métricas que o mercado olha.

As empresas são lidas lado a lado, pelos relatórios anuais que elas mesmas entregam à SEC e pelos releases de resultados: Walmart e Magazine Luiza, JPMorgan e Itaú, Ambev e Coca-Cola, Petrobras e ExxonMobil, Sabesp e American Water.
O curso fecha com um projeto comparando um par Brasil × EUA do setor que você escolher.

Um curso socrático que roda dentro do [Claude Code](https://code.claude.com). O Claude é o tutor: ensina unidade por unidade, pergunta mais do que explica, acompanha seu progresso e lembra como você aprende.

## Começar

1. Instale o [Node.js](https://nodejs.org) 20+ e o Claude Code.
2. Abra esta pasta no Claude Code (`claude` num terminal dentro dela, ou o app desktop).
3. Diga oi. Na primeira vez, o tutor pergunta em que idioma você quer estudar (português ou inglês) e faz uma breve apresentação.

## Como funciona

- **Uma unidade por chat.** Quando uma unidade termina, abra um chat novo (ou digite `/clear`) e diga oi: a próxima começa. Pode parar a qualquer momento; o próximo chat retoma de onde você parou.
- **Quem pensa é você.** O tutor pergunta antes de explicar, porque o que você produz é o que fica. Quando quiser uma resposta direta, diga "só me fala".
- **Ler o relatório da empresa.** Cada aula parte do Item 1 (o negócio) e do Item 7 (a análise da administração) dos 10-K e 20-F, ou do release de resultados das brasileiras. O tutor completa com a economia do setor, que quase nunca está escrita, e avisa quando a informação é dele.
- **Fluências.** Quase toda unidade termina com uma tarefa nova que você faz sozinho, sem resposta única. Pode ser:
  - seguir o dinheiro numa transação do setor;
  - fazer um *market sizing*;
  - ler o Item 1 de uma empresa que a aula não usou e desenhar o modelo de negócio;
  - responder um caso no formato do *Case in Point*.

  Um segundo Claude, que não deu a aula, avalia o raciocínio contra uma condição fixa. Não passar nunca trava o curso.
- **Resumos.** Cada unidade deixa um resumo em `notes/`, com onde você tropeçou e o que revisar.
- **Comandos:** `/language` troca o idioma; `/revisit` reconstrói de memória uma unidade passada, começando pelas mais fracas.
- **Seus dados ficam aqui.** Progresso (`course/state.json`), as notas do tutor sobre você (`course/learner.md`) e seus resumos (`notes/`) são locais e não vão para o git.

## Pré-requisitos

- A trilha B1 inteira (pagamentos, impostos, giro e as lentes de análise)
- O módulo de contabilidade da trilha F1, incluindo a análise por índices
- Inglês de leitura (os relatórios americanos estão em inglês)

## Unidades

| Id | Título | O que cobre |
|---|---|---|
| 0 | Boas-vindas | Como o curso funciona; seu histórico, objetivos e ritmo. |
| **1** | **Consumo e serviços** | |
| 1.1 | Varejo: margem fina, giro alto e o ciclo de caixa | Margem bruta × giro, ciclo de caixa negativo, clube de assinatura (Costco), o varejo brasileiro e o crédito ao consumidor. |
| 1.2 | E-commerce e marketplaces | 1P × 3P, take rate, logística própria, publicidade e fintech embutida, AWS como outro negócio. |
| 1.3 | Bancos: spread, risco de crédito e capital | Captação × aplicação, PDD, Basileia, receita de tarifas; concentração bancária no Brasil × pulverização nos EUA. |
| 1.4 | Pagamentos e fintechs | Adquirência, carteiras digitais, neobancos; de onde vem a receita (MDR, float, crédito); o Pix contra o cartão. |
| 1.5 | Seguros: float, sinistralidade e índice combinado | Prêmio, sinistro, índice combinado, float investido, resseguro; regulação estadual nos EUA × SUSEP. |
| 1.6 | Bebidas: escala, distribuição e o three-tier system | Concentrado × engarrafador, distribuição direta no Brasil × fabricante-distribuidor-varejista nos EUA, marca e escala. |
| 1.7 | Alimentos e proteína animal | Ciclo do boi e do frango, spread entre gado e carne, câmbio e exportação; marcas de alimentos × commodity. |
| 1.8 | Moda: coleção, estoque e remarcação | Fast fashion × marca × off-price, giro de estoque, markdown, crediário próprio no Brasil. |
| 1.9 | Restaurantes e franquias | Economia da loja, royalties e aluguel (o McDonald's imobiliário), próprias × franqueadas; a regra de franquias da FTC. |
| 1.10 | Educação | Captação, evasão, ticket médio, EAD × presencial, financiamento estudantil (FIES × Direct Loans), assinatura no ed-tech. |
| P1 | Prática — consumo: um filing que a trilha não estudou | Ler o Item 1, desenhar o modelo de negócio, seguir o dinheiro e fazer um *market sizing*. |
| **2** | **Tecnologia, mídia e telecom** | |
| 2.1 | Software e nuvem | Licença × assinatura × consumo, métricas de SaaS (ARR, NRR, churn), margem da nuvem, ERP no Brasil. |
| 2.2 | Publicidade digital e plataformas | Leilão de anúncios, CPM e CPC, efeito de rede, capex de IA. |
| 2.3 | Semicondutores e a cadeia da IA | Projeto × fabricação (fabless × foundry), ciclos de capex, data centers e energia. |
| 2.4 | Telecom | Espectro, capex, ARPU, churn, pós × pré-pago, fibra; a consolidação no Brasil × três operadoras nos EUA. |
| 2.5 | Mídia e streaming | Assinatura × publicidade, custo do conteúdo e amortização, bundling, o declínio da TV a cabo. |
| P2 | Prática — TMT: comparar dois modelos | Comparar unit economics e intensidade de capital de dois negócios de TMT. |
| **3** | **Energia, commodities e indústria** | |
| 3.1 | Petróleo e gás | Upstream × downstream, lifting cost, reservas, preço internacional × política de preços da Petrobras, royalties e partilha. |
| 3.2 | Setor elétrico no Brasil | Geração, transmissão, distribuição e comercialização; leilões, mercado livre × cativo, tarifa e perdas. |
| 3.3 | Setor elétrico nos EUA e a demanda dos data centers | Utility regulada × gerador merchant, renováveis, nuclear e o contrato com as big techs. |
| 3.4 | Mineração | Custo-caixa e curva de custo, ciclo de preço, frete, royalties (CFEM), barragens. |
| 3.5 | Agronegócio | Produtor, trading, insumos e máquinas; safra, preço em Chicago e câmbio; Plano Safra × Farm Bill. |
| 3.6 | Aeroespacial e defesa | Backlog, certificação, aviação comercial × executiva × defesa, o governo como cliente. |
| 3.7 | Automóveis | Montadora, concessionária e financeira cativa; leis de franquia de concessionárias nos EUA; o elétrico. |
| P3 | Prática — commodities: o ciclo e o custo | Posicionar uma empresa na curva de custo e dizer o que acontece com ela quando o preço cai 30%. |
| **4** | **Saúde, logística, imóveis e infraestrutura** | |
| 4.1 | Saúde: planos, hospitais e verticalização | Sinistralidade (MLR), verticalização, PBMs, Medicare/Medicaid × SUS e saúde suplementar. |
| 4.2 | Farmacêutico | P&D e pipeline, patente e genérico, o caso dos GLP-1, preço regulado (CMED) × livre nos EUA. |
| 4.3 | Logística | Encomendas (hub and spoke), ferrovia e o operating ratio, concessão ferroviária no Brasil × ferrovia privada nos EUA. |
| 4.4 | Mobilidade e aviação | CASK × RASK, combustível e câmbio, fidelidade como negócio; o marketplace de mobilidade. |
| 4.5 | Construção e incorporação residencial | Landbank, VGV, venda na planta e POC, distrato; financiamento imobiliário (SFH, MCMV × Fannie/Freddie e a hipoteca de 30 anos). |
| 4.6 | Imóveis para renda: REITs, shoppings e galpões | Aluguel, vacância, cap rate, FFO; REIT × FII. |
| 4.7 | Saneamento e concessões | Tarifa e regulação por incentivo, metas de universalização, privatização da Sabesp, concessões de rodovias. |
| P4 | Prática — infraestrutura: a tarifa e o retorno | Do investimento à tarifa: quanto a empresa precisa cobrar para remunerar o capital. |
| **5** | **Síntese** | |
| 5.1 | Revisão — o mapa dos setores | Margem, giro, intensidade de capital e ciclo lado a lado: por que o ROIC difere entre setores. |
| P5 | Projeto — um par Brasil × EUA | Modelo de negócio, quem fica com quanto, regulação, métricas e riscos dos dois lados; a ponte para o projeto de valuation da F1. |

## Materiais

- **Relatórios anuais na SEC** (10-K ou 20-F, exercícios 2025 e 2026), de três a cinco empresas por setor, do Brasil e dos EUA:
  - consumo: Walmart, Costco, Amazon, MercadoLibre, Shopify, JPMorgan, Itaú, Nu, StoneCo, PayPal, Block, Progressive, Berkshire Hathaway, Ambev, AB InBev, Coca-Cola, Molson Coors, Constellation Brands, JBS, Tyson, PepsiCo, Nike, TJX, Tapestry, Inditex, McDonald's, Starbucks, Chipotle, Grand Canyon e Duolingo;
  - tecnologia, mídia e telecom: Microsoft, Alphabet, Meta, NVIDIA, TSMC, Vivo, TIM, AT&T, Verizon, T-Mobile, Netflix, Disney e Comcast;
  - energia, commodities e indústria: Petrobras, ExxonMobil, Chevron, Duke, NextEra, Constellation, Vistra, Vale, BHP, Rio Tinto, Freeport, ADM, Bunge, Corteva, Deere, Embraer, Boeing, Lockheed Martin, RTX, Ford, GM e Tesla;
  - saúde, logística, imóveis e infraestrutura: UnitedHealth, CVS, HCA, Eli Lilly, Pfizer, Novo Nordisk, FedEx, UPS, Union Pacific, Delta, Uber, D.R. Horton, Lennar, Simon Property, Prologis, Sabesp, American Water e Waste Management.
- **Releases de resultados (3T26 ou 2T26)** das brasileiras sem 20-F: Magazine Luiza, Azzas 2154, Renner, Zamp, Cogna, Totvs, Equatorial, SLC Agrícola, Hapvida, Hypera, Rumo, Cyrela, Porto Seguro e Motiva.
- **Dados oficiais de cada setor:**
  - Brasil: IBGE, SUSEP, MAPA, Conab, ABIT, ABF, INEP, Anatel, EPE, ANM, Anfavea, ANS, ANAC e o SINISA;
  - EUA: Census, FDIC, Brewers Association, USDA, FCC, EIA, USGS, FAA, CMS e BTS;
  - globais: IEA e o AI Index de Stanford;
  - leis do saneamento: Lei 11.445 e o Marco do Saneamento.
- **Explicações do Congressional Research Service e da FTC** sobre o que é particular dos EUA: álcool em três camadas, franquias, crédito estudantil, PBMs, Farm Bill, defesa, Fannie Mae e Freddie Mac, REITs, data centers e a rede elétrica.
- **Research:** Tegma (Safra), Burger King Brasil (BTG) e Odontoprev (Credit Suisse).

Algumas fontes são antigas porque são as últimas disponíveis: SUSEP 2023, CRS sobre seguros (2016), sobre concessionárias (2010) e sobre streaming (2020). O tutor avisa quando o número é antigo.

## Mudar o curso

Os arquivos do curso ficam somente leitura durante as aulas. Para mudar o curso (material novo, uma unidade fraca), digite `! node .claude/scripts/course.js mode build` no Claude Code e abra um chat novo: o construtor assume. Outro comando só do aluno: `! node .claude/scripts/course.js reset --yes` reinicia seu progresso (com backup).

---

Feito com trail-creator.
