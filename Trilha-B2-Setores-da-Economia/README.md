# Setores da Economia

Trilha de *Finanças e Business* (B2) que vem depois da B1 e aplica as lentes dela a cada setor da economia, sempre com empresas e regulação do Brasil e dos EUA.
São 49 unidades em nove módulos:
- o método: como ler um setor e os relatórios brasileiros;
- consumo: varejo, e-commerce, bebidas, proteína, moda, franquias, restaurantes e educação;
- serviços financeiros: bancos, banco digital, adquirência, seguros e o float;
- tecnologia, mídia e telecom: software e nuvem, publicidade digital, semicondutores, a economia da IA, telecom, streaming e conglomerados de mídia;
- energia e commodities: petróleo, refino e distribuição, setor elétrico no Brasil e nos EUA, mineração e agronegócio;
- indústria: aviação comercial, defesa, montadoras e a Tesla;
- saúde: planos, hospitais, farmácias e PBMs, farmacêutico;
- logística, mobilidade, imóveis e infraestrutura: encomendas, ferrovias, aviação, mobilidade, incorporação, REITs e FIIs, saneamento, concessões e resíduos;
- síntese: o mapa dos setores e um projeto.

Cada aula responde às mesmas cinco perguntas:
- como o setor ganha dinheiro;
- onde está o custo;
- qual é a regulação em cada país;
- que métricas o mercado olha;
- como as empresas se comparam, lidas lado a lado.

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
  - ler o relatório de uma empresa do setor que a aula não usou e responder às cinco perguntas;
  - avaliar a economia de uma empresa hipotética com números novos (margem, giro, *combined ratio*, RASK − CASK, *cap rate*, ROIC).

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
| **1** | **O método** | |
| 1.1 | Anatomia de um setor e os relatórios brasileiros | A cadeia de valor e o profit pool; as perguntas fixas do curso; 20-F × 10-K × release × ITR; as métricas não-GAAP ("EBITDA ajustado", "recorrente") e por que cada setor tem as suas. |
| **2** | **Consumo** | |
| 2.1 | Varejo físico: giro, margem e o caixa dos fornecedores | Margem bruta baixa × giro alto; vendas mesmas lojas; ciclo de caixa negativo; clube de compras; crediário e cartão próprio da Magalu; PMC. |
| 2.2 | E-commerce e marketplaces | 1P × 3P; GMV × receita; take rate (B1 6.7) e retail media; logística própria como fosso; Mercado Pago como banco dentro do marketplace. |
| 2.3 | Cerveja: escala, distribuição e o sistema de três camadas | Custo por hectolitro; marca × escala; rota ao mercado no Brasil × three-tier americano (21ª Emenda); premiumização; Constellation e a cerveja importada. |
| 2.4 | Refrigerantes e alimentos de marca: Coca-Cola × PepsiCo | O modelo de concentrado e o engarrafador; o sistema Coca-Cola no Brasil; Frito-Lay e a entrega direta na loja; marca e espaço de gôndola. |
| 2.5 | Proteína animal: o ciclo do boi e do frango | Spread (preço da carne − gado/ração); ciclo pecuário BR × EUA; exportação e sanidade (SIF/USDA); diversificação geográfica da JBS. |
| 2.6 | Varejo de moda: coleção, estoque e remarcação | Fast fashion (Inditex) × off-price (TJX) × varejo integrado (Renner); markdown, giro de estoque, crédito próprio; importação asiática e taxa das blusinhas. |
| 2.7 | Marcas de moda: atacado × venda direta | Margem de marca; wholesale × DTC; marketing como custo fixo; luxo acessível; câmbio e produção terceirizada. |
| 2.8 | Franquias: o McDonald's como empresa de imóveis | Royalty + aluguel; master franqueado (Zamp/BK); a Lei de Franquias × FTC Franchise Rule; o retorno do franqueado. |
| 2.9 | Restaurante operado: a economia da loja | AUV, margem de restaurante, payback de loja nova; Chipotle 100% própria × Starbucks licenciada; programas de fidelidade e float de cartões pré-pagos. |
| 2.10 | Educação: diploma, financiamento e o app | Presencial × EAD; ticket e evasão; FIES × Direct Loans; a regra 90/10 e os OPMs (Grand Canyon); freemium e assinatura. |
| **3** | **Serviços financeiros** | |
| 3.1 | Como um banco ganha dinheiro | Margem financeira, tarifas, PDD, índice de eficiência, ROE; o spread brasileiro × americano e por quê. |
| 3.2 | Estrutura do sistema bancário: concentração × fragmentação | Cinco bancos × 4.000; FGC × FDIC; o papel dos públicos (BB, Caixa, BNDES); bancos de investimento e universais; o que a F2 aprofunda. |
| 3.3 | O banco digital: Nubank | Custo por cliente, ativação, crédito como motor; captação barata; expansão para México e Colômbia; por que o Brasil gerou o Nu. |
| 3.4 | Adquirência e fintechs de pagamento | As linhas de receita (MDR, antecipação como receita financeira, software, banking) sobre o arranjo da B1 1.5; TPV e take rate; a economia do PayPal e do Venmo. |
| 3.5 | Seguros: o negócio de vender promessas | Prêmio, sinistralidade, combined ratio, reservas; auto no Brasil × EUA; Porto como ecossistema (consórcio, banco, saúde). |
| 3.6 | O float e a regulação dos seguros | O float da Berkshire; resseguro; a regulação estadual americana × SUSEP centralizada; mercado brasileiro em números. |
| **4** | **Tecnologia, mídia e telecom** | |
| 4.1 | Software e nuvem | Licença → assinatura; a nuvem como infraestrutura (Azure); custo de servir e capex; ERP brasileiro e a complexidade fiscal como fosso (métricas SaaS da B1 6.7). |
| 4.2 | Publicidade digital | Leilão, CPC e CPM; busca × feed; ad load e ARPU por região; antitruste americano e europeu. |
| 4.3 | Semicondutores: fabless, foundry e o gargalo | Projeto × fabricação; capex e escala da TSMC; ciclo do setor; controles de exportação; concentração em Taiwan. |
| 4.4 | A economia da IA: quem ganha dinheiro na cadeia | Chips → nuvem → modelos → aplicações; o capex dos hyperscalers; custo de treinar × inferir; energia e data centers. |
| 4.5 | Telecom: a economia da rede | ARPU, churn, capex/receita; móvel × fibra; pós-pago × pré-pago; torres vendidas. |
| 4.6 | Telecom: espectro, consolidação e regulação | Leilões de espectro (5G no Brasil, FCC); a venda da Oi móvel; FCC × Anatel; reclamações e qualidade. |
| 4.7 | Streaming: assinatura, conteúdo e escala | Custo de conteúdo e amortização; churn e preço; plano com anúncios; por que a escala decide. |
| 4.8 | Conglomerados de mídia: Disney e Comcast | Parques × mídia; o declínio da TV paga; esportes; regras de propriedade de mídia. |
| **5** | **Energia e commodities** | |
| 5.1 | Petróleo: da reserva ao barril | Reservas, lifting cost e breakeven; pré-sal; concessão × partilha × leasing federal; royalties; shale americano; OPEP. |
| 5.2 | Refino, distribuição e o preço dos combustíveis | Paridade de importação; margem de refino; distribuição e postos; a política de preços da Petrobras; ICMS monofásico (B1 5). |
| 5.3 | Setor elétrico brasileiro | Geração, transmissão e distribuição; ANEEL; leilões; parcela A × parcela B; perdas e revisão tarifária; a turnaround de distribuidoras da Equatorial; mercado livre. |
| 5.4 | Setor elétrico americano | Utility regulada (rate base × ROE autorizado) × geradora merchant; NextEra renovável; nuclear e data centers. |
| 5.5 | Mineração: minério de ferro e cobre | Curva de custo (C1), frete até a China, qualidade do minério; cobre e transição energética; CFEM × leasing federal; barragens (Mariana e Brumadinho). |
| 5.6 | Agronegócio: a fazenda e a trading | Custo por hectare e produtividade; safra e safrinha; originação, crush margin; Brasil × EUA no comércio mundial de soja e milho. |
| 5.7 | Agronegócio: insumos, máquinas e crédito | Sementes e defensivos; máquinas e o braço financeiro da Deere; Farm Bill × Plano Safra. |
| **6** | **Indústria** | |
| 6.1 | Aviação comercial: Boeing × Embraer | Carteira de pedidos, programa e curva de aprendizado; duopólio Airbus/Boeing; jatos regionais; certificação FAA × ANAC; crise do 737 MAX. |
| 6.2 | Defesa | Contratos cost-plus × preço fixo; o orçamento do DoD; programas longos; exportação de defesa (KC-390). |
| 6.3 | Montadoras: margem, financeira e concessionária | Margem por veículo; braço financeiro cativo; concessionárias e as leis estaduais de franquia; o mercado brasileiro (Anfavea), IPI e montadoras estrangeiras. |
| 6.4 | Tesla e a transição elétrica | Venda direta; créditos regulatórios; custo de bateria; energia; os chineses no Brasil. |
| **7** | **Saúde** | |
| 7.1 | Planos de saúde | Sinistralidade; verticalização (Hapvida) × Optum; reajuste ANS; Medicare Advantage e Medicaid. |
| 7.2 | Hospitais, farmácias e PBMs | Ocupação e receita por paciente; o pagador define o preço; o PBM no meio do caminho; integração vertical da CVS. |
| 7.3 | Farmacêutico: patente, P&D e preço | O ciclo de P&D; o abismo de patentes; GLP-1; preço nos EUA × CMED; genéricos e marcas no Brasil (Hypera). |
| **8** | **Logística, mobilidade, imóveis e infraestrutura** | |
| 8.1 | Encomendas e redes de entrega | Hub and spoke; custo por pacote; a Amazon como cliente e concorrente; transporte de veículos (Tegma). |
| 8.2 | Ferrovias | Operating ratio e PSR; ferrovia privada americana × concessão brasileira; grãos e o Arco Norte. |
| 8.3 | Aviação comercial | RASK × CASK; combustível e câmbio; o programa de fidelidade como banco; Chapter 11 das aéreas (B1 3.3). |
| 8.4 | Mobilidade: plataforma × frota | Uber como marketplace; locadora como financeira de carro (depreciação e valor residual); terceirização de frotas. |
| 8.5 | Incorporação e financiamento habitacional | VGV, POC, distratos e landbank; SFH, MCMV e poupança × hipoteca de 30 anos e Fannie/Freddie. |
| 8.6 | Imóveis de renda: REITs, FIIs e shoppings | REIT × FII; NOI, FFO, cap rate, vacância; galpões e shoppings nos dois países. |
| 8.7 | Saneamento | Monopólio natural; o marco de 2020 e as metas de 2033; a privatização da Sabesp; rate base americana. |
| 8.8 | Concessões e resíduos | Rodovias e aeroportos; TIR regulatória e reequilíbrio; aterros como ativo escasso. |
| **9** | **Síntese** | |
| 9.1 | O mapa dos setores | Margens, capital empregado, ciclicidade, regulação e concentração lado a lado; o que muda entre Brasil e EUA. |
| P1 | Projeto: um par Brasil × EUA | Análise completa de um setor por um par de empresas, com as perguntas fixas do curso. |

## Materiais

- **Relatórios anuais na SEC** (10-K ou 20-F, exercícios 2025 e 2026), de três a cinco empresas por setor, do Brasil e dos EUA:
  - consumo: Walmart, Costco, Amazon, MercadoLibre, Shopify, JPMorgan, Itaú, Nu, StoneCo, PayPal, Block, Progressive, Berkshire Hathaway, Ambev, AB InBev, Coca-Cola, Molson Coors, Constellation Brands, JBS, Tyson, PepsiCo, Nike, TJX, Tapestry, Inditex, McDonald's, Starbucks, Chipotle, Grand Canyon e Duolingo;
  - tecnologia, mídia e telecom: Microsoft, Alphabet, Meta, NVIDIA, TSMC, Vivo, TIM, AT&T, Verizon, T-Mobile, Netflix, Disney e Comcast;
  - energia, commodities e indústria: Petrobras, ExxonMobil, Chevron, Duke, NextEra, Constellation, Vistra, Vale, BHP, Rio Tinto, Freeport, ADM, Bunge, Corteva, Deere, Embraer, Boeing, Lockheed Martin, RTX, Ford, GM e Tesla;
  - saúde, logística, imóveis e infraestrutura: UnitedHealth, CVS, HCA, Eli Lilly, Pfizer, Novo Nordisk, FedEx, UPS, Union Pacific, Delta, Uber, D.R. Horton, Lennar, Simon Property, Prologis, Sabesp, American Water e Waste Management.
- **Releases de resultados (3T26 ou 2T26)** das brasileiras sem 20-F: Magazine Luiza, Azzas 2154, Renner, Zamp, Cogna, Totvs, Equatorial, Vibra, SLC Agrícola, Hapvida, Hypera, Rumo, Azul, Cyrela, Multiplan, Porto Seguro e Motiva; a transcrição do resultado da Localiza e o relatório gerencial do fundo HGLG11.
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
