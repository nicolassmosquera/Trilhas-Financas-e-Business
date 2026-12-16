# Trilha B2 — Setores da Economia · ementa proposta

Cada unidade de setor segue o mesmo roteiro: **como o setor ganha dinheiro → onde está o custo → regulação no Brasil e nos EUA → as métricas que o mercado olha → as empresas lado a lado**. As unidades leem os próprios relatórios: o Item 1 e o Item 7 dos 10-K, o Item 4 e o Item 5 dos 20-F e os releases brasileiros.

**O que não se repete da B1.** A B1 ensinou a infraestrutura e as lentes, e a B2 só as **aplica**, citando a unidade da B1 em uma linha:
- arranjo de cartão, MDR e intercâmbio (1.5–1.6), Pix e boleto (1.2–1.4);
- FIDC e private credit (2.2–2.3), recuperação judicial e Chapter 11 (3.3);
- supply chain, estoque e última milha (4.4–4.6);
- impostos e reforma tributária (módulo 5);
- cinco forças, 7 Powers e unit economics/SaaS (6.1–6.7), ler um 10-K (6.9), market sizing (6.11).

Nenhuma unidade da B2 reensina esses temas: ela parte deles. Contabilidade e valuation vêm da F1. A regulação prudencial de bancos e o mercado de capitais ficam para a F2 (módulo 5).

Legenda: **L** = lesson; **P** = prática. "Fluência" mostra a empresa ou situação reservada para a tarefa final, que a aula não usa.
Os slugs são abreviados aqui (por exemplo, `wmt-10k`); as páginas de cada seção estão em `.builder/work/secoes.md`.

## Módulo 1 · O método

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 1.1 | Anatomia de um setor e os relatórios brasileiros | `wmt-10k` Item 1; `amb-20f` Item 4; `mglu-3t26` | ler o sumário de um release novo (Cyrela) e dizer o que procurar | A cadeia de valor e o profit pool; as perguntas fixas do curso; 20-F × 10-K × release × ITR; as métricas não-GAAP ("EBITDA ajustado", "recorrente") e por que cada setor tem as suas |

## Módulo 2 · Consumo

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 2.1 | Varejo físico: giro, margem e o caixa dos fornecedores | `wmt-10k`, `mglu-3t26`, `ibge-pmc` | Costco (`cost-10k`) | Margem bruta baixa × giro alto; vendas mesmas lojas; ciclo de caixa negativo; clube de compras; crediário e cartão próprio da Magalu; PMC |
| 2.2 | E-commerce e marketplaces | `amzn-10k`, `meli-10k`, `mglu-3t26`, `census-ecom` | Shopify (`shop-10k`) | 1P × 3P; GMV × receita; take rate (B1 6.7) e retail media; logística própria como fosso; Mercado Pago como banco dentro do marketplace |
| 2.3 | Cerveja: escala, distribuição e o sistema de três camadas | `abev-20f`, `bud-20f`, `mapa-cerveja`, `ba-beer`, `crs-21a` | Molson Coors (`tap-10k`) | Custo por hectolitro; marca × escala; rota ao mercado no Brasil × three-tier americano (21ª Emenda); premiumização; Constellation e a cerveja importada |
| 2.4 | Refrigerantes e alimentos de marca: Coca-Cola × PepsiCo | `ko-10k`, `pep-10k` | engarrafador hipotético com números novos | O modelo de concentrado e o engarrafador; o sistema Coca-Cola no Brasil; Frito-Lay e a entrega direta na loja; marca e espaço de gôndola |
| 2.5 | Proteína animal: o ciclo do boi e do frango | `jbs-20f`, `tsn-10k`, `usda-ldp`, `conab-safra` | spread de frigorífico com números novos | Spread (preço da carne − gado/ração); ciclo pecuário BR × EUA; exportação e sanidade (SIF/USDA); diversificação geográfica da JBS |
| 2.6 | Varejo de moda: coleção, estoque e remarcação | `lren-2t26`, `itx-ar`, `tjx-10k`, `abit` | Azzas (`azza-2t26`) | Fast fashion (Inditex) × off-price (TJX) × varejo integrado (Renner); markdown, giro de estoque, crédito próprio; importação asiática e taxa das blusinhas |
| 2.7 | Marcas de moda: atacado × venda direta | `nke-10k`, `tpr-10k` | Tapestry | Margem de marca; wholesale × DTC; marketing como custo fixo; luxo acessível; câmbio e produção terceirizada |
| 2.8 | Franquias: o McDonald's como empresa de imóveis | `mcd-10k`, `zamp-3t26`, `ftc-franquia`, `abf`, `btg-bk` | franquia hipotética: royalties, aluguel e retorno do franqueado | Royalty + aluguel; master franqueado (Zamp/BK); a Lei de Franquias × FTC Franchise Rule; o retorno do franqueado |
| 2.9 | Restaurante operado: a economia da loja | `cmg-10k`, `sbux-10k` | Starbucks | AUV, margem de restaurante, payback de loja nova; Chipotle 100% própria × Starbucks licenciada; programas de fidelidade e float de cartões pré-pagos |
| 2.10 | Educação: diploma, financiamento e o app | `cogn-3t26`, `lope-10k`, `inep-censo`, `crs-studentloan` | Duolingo (`duol-10k`) | Presencial × EAD; ticket e evasão; FIES × Direct Loans; a regra 90/10 e os OPMs (Grand Canyon); freemium e assinatura |

## Módulo 3 · Serviços financeiros

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 3.1 | Como um banco ganha dinheiro | `jpm-10k`, `itub-20f`, `fdic-qbp` | NIM, eficiência e ROE do agregado FDIC com números novos | Margem financeira, tarifas, PDD, índice de eficiência, ROE; o spread brasileiro × americano e por quê |
| 3.2 | Estrutura do sistema bancário: concentração × fragmentação | `itub-20f` (regulação), `jpm-10k` (supervisão), `fdic-qbp` | explicar a estrutura de um país hipotético | Cinco bancos × 4.000; FGC × FDIC; o papel dos públicos (BB, Caixa, BNDES); bancos de investimento e universais; o que a F2 aprofunda |
| 3.3 | O banco digital: Nubank | `nu-20f`, `itub-20f` | custo de servir e CAC de um banco hipotético | Custo por cliente, ativação, crédito como motor; captação barata; expansão para México e Colômbia; por que o Brasil gerou o Nu |
| 3.4 | Adquirência e fintechs de pagamento | `stne-20f`, `pypl-10k` | Block (`xyz-10k`) | As linhas de receita (MDR, antecipação como receita financeira, software, banking) sobre o arranjo da B1 1.5; TPV e take rate; a economia do PayPal e do Venmo |
| 3.5 | Seguros: o negócio de vender promessas | `pgr-10k`, `porto-3t26`, `susep` | combined ratio e resultado com números novos | Prêmio, sinistralidade, combined ratio, reservas; auto no Brasil × EUA; Porto como ecossistema (consórcio, banco, saúde) |
| 3.6 | O float e a regulação dos seguros | `brk-10k`, `crs-seguros`, `susep` | explicar o float de uma seguradora hipotética | O float da Berkshire; resseguro; a regulação estadual americana × SUSEP centralizada; mercado brasileiro em números |

## Módulo 4 · Tecnologia, mídia e telecom

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 4.1 | Software e nuvem | `msft-10k`, `tots-3t26` | Totvs (só o release) | Licença → assinatura; a nuvem como infraestrutura (Azure); custo de servir e capex; ERP brasileiro e a complexidade fiscal como fosso (métricas SaaS da B1 6.7) |
| 4.2 | Publicidade digital | `googl-10k` | Meta (`meta-10k`) | Leilão, CPC e CPM; busca × feed; ad load e ARPU por região; antitruste americano e europeu |
| 4.3 | Semicondutores: fabless, foundry e o gargalo | `nvda-10k`, `tsm-20f` | explicar a cadeia de um chip novo | Projeto × fabricação; capex e escala da TSMC; ciclo do setor; controles de exportação; concentração em Taiwan |
| 4.4 | A economia da IA: quem ganha dinheiro na cadeia | `ai-index`, `nvda-10k`, `msft-10k`, `googl-10k`, `meta-10k`, `crs-datacenters` | mapear a cadeia para uma aplicação nova | Chips → nuvem → modelos → aplicações; o capex dos hyperscalers; custo de treinar × inferir; energia e data centers |
| 4.5 | Telecom: a economia da rede | `vz-10k`, `t-10k`, `viv-20f`, `timb-20f` | T-Mobile (`tmus-10k`) | ARPU, churn, capex/receita; móvel × fibra; pós-pago × pré-pago; torres vendidas |
| 4.6 | Telecom: espectro, consolidação e regulação | `fcc-cmr`, `anatel`, `viv-20f`, `timb-20f` | explicar o efeito de uma fusão hipotética | Leilões de espectro (5G no Brasil, FCC); a venda da Oi móvel; FCC × Anatel; reclamações e qualidade |
| 4.7 | Streaming: assinatura, conteúdo e escala | `nflx-10k`, `crs-streaming` | o streaming de um estúdio hipotético | Custo de conteúdo e amortização; churn e preço; plano com anúncios; por que a escala decide |
| 4.8 | Conglomerados de mídia: Disney e Comcast | `dis-10k`, `cmcsa-10k`, `crs-midia` | explicar um conglomerado hipotético | Parques × mídia; o declínio da TV paga; esportes; regras de propriedade de mídia |

## Módulo 5 · Energia e commodities

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 5.1 | Petróleo: da reserva ao barril | `pbr-20f`, `xom-10k`, `eia-aeo`, `iea-weo` | Chevron (`cvx-10k`) | Reservas, lifting cost e breakeven; pré-sal; concessão × partilha × leasing federal; royalties; shale americano; OPEP |
| 5.2 | Refino, distribuição e o preço dos combustíveis | `pbr-20f`, `vbbr-3t26`, `xom-10k` (downstream) | margem por m³ de uma distribuidora hipotética | Paridade de importação; margem de refino; distribuição e postos; a política de preços da Petrobras; ICMS monofásico (B1 5) |
| 5.3 | Setor elétrico brasileiro | `eqtl-2t26`, `epe-ben`, `epe-pde` | uma distribuidora hipotética com números novos | Geração, transmissão e distribuição; ANEEL; leilões; parcela A × parcela B; perdas e revisão tarifária; a turnaround de distribuidoras da Equatorial; mercado livre |
| 5.4 | Setor elétrico americano | `duk-10k`, `nee-10k`, `vst-10k`, `crs-eletricidade`, `crs-datacenters` | Constellation (`ceg-10k`) | Utility regulada (rate base × ROE autorizado) × geradora merchant; NextEra renovável; nuclear e data centers |
| 5.5 | Mineração: minério de ferro e cobre | `vale-20f`, `bhp-20f`, `anm`, `usgs` | Freeport ou Rio Tinto | Curva de custo (C1), frete até a China, qualidade do minério; cobre e transição energética; CFEM × leasing federal; barragens (Mariana e Brumadinho) |
| 5.6 | Agronegócio: a fazenda e a trading | `slce-3t26`, `adm-10k`, `conab-safra`, `wasde` | Bunge (`bg-10k`) | Custo por hectare e produtividade; safra e safrinha; originação, crush margin; Brasil × EUA no comércio mundial de soja e milho |
| 5.7 | Agronegócio: insumos, máquinas e crédito | `ctva-10k`, `de-10k`, `crs-farmbill` | explicar a cadeia de um insumo novo | Sementes e defensivos; máquinas e o braço financeiro da Deere; Farm Bill × Plano Safra |

## Módulo 6 · Indústria

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 6.1 | Aviação comercial: Boeing × Embraer | `ba-10k`, `erj-20f`, `faa-forecast` | explicar o backlog de um fabricante hipotético | Carteira de pedidos, programa e curva de aprendizado; duopólio Airbus/Boeing; jatos regionais; certificação FAA × ANAC; crise do 737 MAX |
| 6.2 | Defesa | `lmt-10k`, `erj-20f` (defesa), `crs-approp`, `crs-procurement` | RTX (`rtx-10k`) | Contratos cost-plus × preço fixo; o orçamento do DoD; programas longos; exportação de defesa (KC-390) |
| 6.3 | Montadoras: margem, financeira e concessionária | `gm-10k`, `f-10k`, `anfavea`, `crs-dealers` | explicar a economia de uma montadora hipotética | Margem por veículo; braço financeiro cativo; concessionárias e as leis estaduais de franquia; o mercado brasileiro (Anfavea), IPI e montadoras estrangeiras |
| 6.4 | Tesla e a transição elétrica | `tsla-10k`, `gm-10k` (EV), `anfavea` | explicar o caso de uma montadora elétrica entrante | Venda direta; créditos regulatórios; custo de bateria; energia; os chineses no Brasil |

## Módulo 7 · Saúde

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 7.1 | Planos de saúde | `hapv-3t26`, `unh-10k`, `ans-panorama`, `cms-nhe` | Odontoprev (`cs-odpv`) | Sinistralidade; verticalização (Hapvida) × Optum; reajuste ANS; Medicare Advantage e Medicaid |
| 7.2 | Hospitais, farmácias e PBMs | `hca-10k`, `cvs-10k`, `crs-pbm` | explicar um hospital hipotético | Ocupação e receita por paciente; o pagador define o preço; o PBM no meio do caminho; integração vertical da CVS |
| 7.3 | Farmacêutico: patente, P&D e preço | `lly-10k`, `pfe-10k`, `hype-3t26`, `crs-drugprices` | Novo Nordisk (`nvo-20f`) | O ciclo de P&D; o abismo de patentes; GLP-1; preço nos EUA × CMED; genéricos e marcas no Brasil (Hypera) |

## Módulo 8 · Logística, mobilidade, imóveis e infraestrutura

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 8.1 | Encomendas e redes de entrega | `ups-10k`, `fdx-10k`, `bts`, `safra-tegma` | avaliar a economia de uma transportadora nova (margem, densidade, perda do grande cliente) | Hub and spoke; custo por pacote; a Amazon como cliente e concorrente; transporte de veículos (Tegma) |
| 8.2 | Ferrovias | `unp-10k`, `rail-3t26`, `crs-railauto`, `crs-surface` | operating ratio com números novos | Operating ratio e PSR; ferrovia privada americana × concessão brasileira; grãos e o Arco Norte |
| 8.3 | Aviação comercial | `dal-10k`, `azul-3t26`, `anac` | RASK, CASK e resultado de uma aérea hipotética | RASK × CASK; combustível e câmbio; o programa de fidelidade como banco; Chapter 11 das aéreas (B1 3.3) |
| 8.4 | Mobilidade: plataforma × frota | `uber-10k`, `rent-transcr`, `anac` | explicar a economia de uma locadora hipotética | Uber como marketplace; locadora como financeira de carro (depreciação e valor residual); terceirização de frotas |
| 8.5 | Incorporação e financiamento habitacional | `cyre-3t26`, `dhi-10k`, `crs-fannie` | Lennar (`len-10k`) | VGV, POC, distratos e landbank; SFH, MCMV e poupança × hipoteca de 30 anos e Fannie/Freddie |
| 8.6 | Imóveis de renda: REITs, FIIs e shoppings | `pld-10k`, `hglg11`, `spg-10k`, `mult-3t26`, `crs-reit` | NOI, cap rate e FFO de um ativo hipotético | REIT × FII; NOI, FFO, cap rate, vacância; galpões e shoppings nos dois países |
| 8.7 | Saneamento | `sbs-20f`, `awk-10k`, `lei-14026`, `lei-11445`, `sinisa` | explicar a concessão de um município hipotético | Monopólio natural; o marco de 2020 e as metas de 2033; a privatização da Sabesp; rate base americana |
| 8.8 | Concessões e resíduos | `motv-3t26`, `wm-10k` | explicar uma concessão rodoviária hipotética | Rodovias e aeroportos; TIR regulatória e reequilíbrio; aterros como ativo escasso |

## Módulo 9 · Síntese

| id | Unidade | Fontes | Fluência | Cobre |
|---|---|---|---|---|
| 9.1 | O mapa dos setores | todas as anteriores | classificar um setor novo nos eixos do mapa | Margens, capital empregado, ciclicidade, regulação e concentração lado a lado; o que muda entre Brasil e EUA |
| P1 | Projeto: um par Brasil × EUA | escolha do aluno (de preferência um par que não foi fluência) | o relatório do projeto | Análise completa de um setor por um par de empresas, com as perguntas fixas do curso |

Total: 49 unidades + a 0 (boas-vindas).
