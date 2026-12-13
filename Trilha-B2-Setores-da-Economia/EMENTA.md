# Trilha B2 — Setores da Economia: ementa

**Situação:** aprovada pelo Nicolas em 2026-12-13, como está. No build, o builder parte dela na fase 2 (creation chat) e registra a aprovação (`syllabus_approved_at`) no `plan.json`. Foi desenhada a partir da estrutura dos materiais, sem ler o conteúdo. As páginas dos Items de cada 10-K/20-F foram localizadas por script na camada de texto.

Páginas = índice do PDF (1 = primeira página do arquivo), não o número impresso.
Fluência: ✔ = a unidade termina com uma tarefa de transferência julgada.
Animação: ◐ = candidata. A decisão fica para a fase 7, depois de todas as unidades revisadas.
Um "≈" na página quer dizer que o redator confirma a faixa exata; "localizar" quer dizer que o script não achou os Items (20-F em formato de relatório anual).

**O que já está decidido** (`00_LEIA-ME_Fontes-das-Trilhas.md`):
- vem depois da B1 e reaproveita as lentes (forças, poderes, unit economics, ler um 10-K) e a infraestrutura (pagamentos, impostos, giro);
- cada setor com empresas e regulação do Brasil e dos EUA;
- conhecimento próprio `free`: o fluxo do dinheiro, quem fica com quanto e em quantos dias, e a economia de cada setor raramente estão nas fontes. Os filings e os dados oficiais ancoram os números;
- a fluência não tem resposta única: explicar o fluxo do dinheiro, *market sizing*, ler o Item 1 de um 10-K e desenhar o modelo de negócio, um caso no formato do *Case in Point*.

**Pré-requisitos:** B1 inteira; F1 módulo 1 (contabilidade) e 1.8 (índices).

**Formato de cada unidade de setor:** (1) como o setor ganha dinheiro e onde está o custo; (2) seguir o dinheiro numa transação típica; (3) a regulação e o que é particular do Brasil e dos EUA; (4) as métricas que o mercado olha; (5) as empresas lado a lado, pelo Item 1 (negócio) e o Item 7 (MD&A) ou, nas brasileiras sem 20-F, pelo release.

**Como citar os filings:** o slug é o ticker em minúsculas (`wmt`, `meli`, `itub` …). Nos 10-K, "I1" = Item 1 (Business), "I7" = Item 7 (MD&A); nos 20-F, "I4" = Item 4 (Information on the Company), "I5" = Item 5 (Operating and Financial Review). Os releases (`mglu`, `azza`, `lren`, `zamp`, `cogn`, `tots`, `eqtl`, `slce`, `hapv`, `hype`, `rail`, `cyre`, `pssa`, `motv`) entram inteiros.

## Módulo 0
| id | título | tipo | fontes | fl. | anim. |
|---|---|---|---|---|---|
| 0 | Boas-vindas | onboarding | — | — | — |

## Módulo 1 — Consumo e serviços
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 1.1 | Varejo: margem fina, giro alto e o ciclo de caixa | lesson | wmt I1 pp.7-16, I7 pp.51-67; cost I1 pp.4-10, I7 pp.27-37; mglu pp.1-28; ibge-pmc pp.1-60 (partes) | ✔ | ◐ | Margem bruta × giro, ciclo de caixa negativo, clube de assinatura (Costco), o varejo brasileiro e o crédito ao consumidor |
| 1.2 | E-commerce e marketplaces | lesson | amzn I1 pp.4-8, I7 pp.34-51; meli I1 pp.5-23, I7 pp.63-94 (partes); shop I1 pp.8-14; census pp.1-3 | ✔ | ◐ | 1P × 3P, take rate, logística própria, publicidade e fintech embutida, AWS como outro negócio |
| 1.3 | Bancos: spread, risco de crédito e capital | lesson | itub I4 pp.51-178 (partes), I5 pp.179-228 (partes); jpm I1 pp.4-16, I7 pp.65+ (partes); fdic pp.1-32 | ✔ | ◐ | Captação × aplicação, PDD, Basileia, receita de tarifas; concentração bancária no Brasil × pulverização nos EUA |
| 1.4 | Pagamentos e fintechs | lesson | stne I4 pp.62-107; nu I4 pp.17-91 (partes); pypl I1 pp.5-21; xyz I1 pp.5-27 | ✔ | — | Adquirência, carteiras digitais, neobancos; de onde vem a receita (MDR, float, crédito); o Pix contra o cartão |
| 1.5 | Seguros: float, sinistralidade e índice combinado | lesson | pgr I1 pp.3-23; brk-b I1 pp.4-41 (partes de seguros); pssa pp.1-45; susep pp.1-25; crs-seguros pp.1-43 (partes) | ✔ | — | Prêmio, sinistro, índice combinado, float investido, resseguro; regulação estadual nos EUA × SUSEP |
| 1.6 | Bebidas: escala, distribuição e o three-tier system | lesson | abev I4 pp.49-73; bud I4 pp.42-76 (partes); ko I1 pp.5-22; tap I1 pp.9-22; stz I1 pp.15-35; crs-21a pp.1-4; mapa-cerveja pp.1-62 (partes); ba-cerveja pp.1-5 | ✔ | ◐ | Concentrado × engarrafador, distribuição direta no Brasil × fabricante-distribuidor-varejista nos EUA, marca e escala |
| 1.7 | Alimentos e proteína animal | lesson | jbs I4 pp.48-99 (partes); tsn I1 pp.5-16; pep I1 pp.4-21; usda-pecuaria pp.1-27 | ✔ | — | Ciclo do boi e do frango, spread entre gado e carne, câmbio e exportação; marcas de alimentos × commodity |
| 1.8 | Moda: coleção, estoque e remarcação | lesson | itx pp.1-85 (partes, relatório anual); nke I1 pp.6-18; tjx I1 pp.6-12; tpr I1 pp.5-19; lren pp.1-25; azza pp.1-45 (partes); abit pp.1-20 | ✔ | — | Fast fashion × marca × off-price, giro de estoque, markdown, crediário próprio no Brasil |
| 1.9 | Restaurantes e franquias | lesson | mcd ≈pp.3-37 (business e MD&A, formato próprio); sbux I1 pp.8-19; cmg I1 pp.5-10; zamp pp.1-3; btg-bk pp.1-50 (partes); abf pp.1-46 (partes); ftc-franquias pp.1-154 (partes) | ✔ | ◐ | Economia da loja, royalties e aluguel (o McDonald's imobiliário), próprias × franqueadas; a regra de franquias da FTC |
| 1.10 | Educação | lesson | cogn pp.1-35; lope I1 pp.8-51 (partes); duol I1 pp.10-22; inep pp.1-44 (partes); crs-fies-eua pp.1-149 (partes) | ✔ | — | Captação, evasão, ticket médio, EAD × presencial, financiamento estudantil (FIES × Direct Loans), assinatura no ed-tech |
| P1 | Prática — consumo: um filing que a trilha não estudou | practice | um 10-K ou 20-F do módulo não usado nas aulas (ex.: tap, tjx) | ✔ | — | Ler o Item 1, desenhar o modelo de negócio, seguir o dinheiro e fazer um *market sizing* |

## Módulo 2 — Tecnologia, mídia e telecom
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 2.1 | Software e nuvem | lesson | msft I1 pp.5-21, I7 pp.52-71 (partes); tots pp.1-30; ai-index pp.1-425 (partes) | ✔ | — | Licença × assinatura × consumo, métricas de SaaS (ARR, NRR, churn), margem da nuvem, ERP no Brasil |
| 2.2 | Publicidade digital e plataformas | lesson | googl I1 pp.5-15, I7 pp.50-73 (partes); meta I1 pp.9-19, I7 pp.104-132 (partes) | ✔ | ◐ | Leilão de anúncios, CPM e CPC, efeito de rede, capex de IA |
| 2.3 | Semicondutores e a cadeia da IA | lesson | nvda I1 pp.4-15; tsm I4 pp.15-23; crs-datacenters pp.1-20; ai-index (partes) | ✔ | ◐ | Projeto × fabricação (fabless × foundry), ciclos de capex, data centers e energia |
| 2.4 | Telecom | lesson | viv I4 pp.52-150 (partes); timb I4 pp.42-107 (partes); t I1 pp.6-17; vz I1 pp.5-18; tmus I1 pp.9-20; anatel pp.1-13; fcc pp.1-316 (partes) | ✔ | — | Espectro, capex, ARPU, churn, pós × pré-pago, fibra; a consolidação no Brasil × três operadoras nos EUA |
| 2.5 | Mídia e streaming | lesson | nflx I1 pp.4-8, I7 pp.37-51; dis I1 pp.7-32; cmcsa I1 pp.5-33 (partes); crs-streaming pp.1-18; crs-fcc-midia pp.1-36 (partes) | ✔ | — | Assinatura × publicidade, custo do conteúdo e amortização, bundling, o declínio da TV a cabo |
| P2 | Prática — TMT: comparar dois modelos | practice | dois filings do módulo | ✔ | — | Comparar unit economics e intensidade de capital de dois negócios de TMT |

## Módulo 3 — Energia, commodities e indústria
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 3.1 | Petróleo e gás | lesson | pbr 20-F (localizar Items 4 e 5; ≈pp.30-60 de risco e negócio); xom I1 pp.5-17; cvx I1 pp.4-21; iea pp.1-13; eia pp.1-33 | ✔ | ◐ | Upstream × downstream, lifting cost, reservas, preço internacional × política de preços da Petrobras, royalties e partilha |
| 3.2 | Setor elétrico no Brasil | lesson | ben pp.1-73 (partes); pde pp.1-20; eqtl pp.1-38 | ✔ | ◐ | Geração, transmissão, distribuição e comercialização; leilões, mercado livre × cativo, tarifa e perdas |
| 3.3 | Setor elétrico nos EUA e a demanda dos data centers | lesson | duk I1 pp.15-36; nee I1 pp.7-34; ceg I1 pp.13-36; vst I1 pp.10-34; crs-eletricidade pp.1-16; crs-datacenters pp.1-20 | ✔ | — | Utility regulada × gerador merchant, renováveis, nuclear e o contrato com as big techs |
| 3.4 | Mineração | lesson | vale 20-F (localizar Item 4); bhp 20-F (localizar); rio 20-F (localizar); fcx 10-K (localizar Item 1; I1A pp.53-78); anm pp.1-262 (partes: ferro e cobre); usgs pp.1-226 (partes) | ✔ | — | Custo-caixa e curva de custo, ciclo de preço, frete, royalties (CFEM), barragens |
| 3.5 | Agronegócio | lesson | slce pp.1-35; adm I1 pp.6-16; bg I1 pp.7-23; ctva I1 pp.7-20; de I1 pp.4-26; conab pp.1-104 (partes); wasde pp.1-40 (partes); crs-farm-bill pp.1-3 | ✔ | — | Produtor, trading, insumos e máquinas; safra, preço em Chicago e câmbio; Plano Safra × Farm Bill |
| 3.6 | Aeroespacial e defesa | lesson | erj I4 pp.35-90 (partes); ba I1 pp.4-11; lmt I1 pp.5-11; rtx I1 pp.4-20; faa pp.1-129 (partes); crs-defesa-orc pp.1-3; crs-defesa-compras pp.1-3 | ✔ | — | Backlog, certificação, aviação comercial × executiva × defesa, o governo como cliente |
| 3.7 | Automóveis | lesson | f I1 pp.5-29; gm I1 pp.5-23; tsla I1 pp.6-22; anfavea pp.1-148 (partes); crs-concessionarias pp.1-37 (partes) | ✔ | — | Montadora, concessionária e financeira cativa; leis de franquia de concessionárias nos EUA; o elétrico |
| P3 | Prática — commodities: o ciclo e o custo | practice | um filing do módulo e os dados oficiais do setor | ✔ | — | Posicionar uma empresa na curva de custo e dizer o que acontece com ela quando o preço cai 30% |

## Módulo 4 — Saúde, logística, imóveis e infraestrutura
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 4.1 | Saúde: planos, hospitais e verticalização | lesson | hapv pp.1-23; unh I1 pp.4-19; cvs I1 pp.6-64 (partes); hca I1 pp.3-50 (partes); ans pp.1-41; cms pp.1-3; crs-pbm pp.1-5; cs-odpv pp.1-58 (partes) | ✔ | ◐ | Sinistralidade (MLR), verticalização, PBMs, Medicare/Medicaid × SUS e saúde suplementar |
| 4.2 | Farmacêutico | lesson | lly I1 pp.7-33; pfe I1 pp.18-42; nvo I4 pp.8-22; hype pp.1-30; crs-preco-remedios pp.1-44 (partes) | ✔ | — | P&D e pipeline, patente e genérico, o caso dos GLP-1, preço regulado (CMED) × livre nos EUA |
| 4.3 | Logística | lesson | fdx I1 pp.6-36 (partes); ups I1 pp.5-19; unp I1 pp.8-16; rail pp.1-20; tegma pp.1-16; bts pp.1-66 (partes); crs-ferrovia pp.1-3; crs-transporte pp.1-17 | ✔ | — | Encomendas (hub and spoke), ferrovia e o operating ratio, concessão ferroviária no Brasil × ferrovia privada nos EUA |
| 4.4 | Mobilidade e aviação | lesson | dal I1 pp.7-28; uber I1 pp.7-15, I7 pp.91-124 (partes); anac pp.1-163 (partes) | ✔ | ◐ | CASK × RASK, combustível e câmbio, fidelidade como negócio; o marketplace de mobilidade |
| 4.5 | Construção e incorporação residencial | lesson | cyre pp.1-44; dhi I1 pp.4-18; len I1 pp.4-13; crs-fannie pp.1-28 | ✔ | — | Landbank, VGV, venda na planta e POC, distrato; financiamento imobiliário (SFH, MCMV × Fannie/Freddie e a hipoteca de 30 anos) |
| 4.6 | Imóveis para renda: REITs, shoppings e galpões | lesson | spg I1 pp.7-18; pld I1 pp.5-21; crs-reits pp.1-15 | ✔ | — | Aluguel, vacância, cap rate, FFO; REIT × FII |
| 4.7 | Saneamento e concessões | lesson | sbs I4 pp.46-77; motv pp.1-34; awk I1 pp.11-36; wm I1 pp.5-42 (partes); lei-14026 pp.1-28; lei-11445 pp.1-54 (partes); sinisa-agua pp.1-36 (partes); sinisa-esgoto pp.1-32 (partes) | ✔ | — | Tarifa e regulação por incentivo, metas de universalização, privatização da Sabesp, concessões de rodovias |
| P4 | Prática — infraestrutura: a tarifa e o retorno | practice | um filing do módulo | ✔ | — | Do investimento à tarifa: quanto a empresa precisa cobrar para remunerar o capital |

## Módulo 5 — Síntese
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 5.1 | Revisão — o mapa dos setores | review | as unidades anteriores | ✔ | ◐ | Margem, giro, intensidade de capital e ciclo lado a lado: por que o ROIC difere entre setores |
| P5 | Projeto — um par Brasil × EUA | practice | um par de empresas do mesmo setor, à escolha do aluno | ✔ | — | Modelo de negócio, quem fica com quanto, regulação, métricas e riscos dos dois lados; a ponte para o projeto de valuation da F1 |

Total: 1 onboarding + 29 aulas + 1 revisão + 5 práticas = 36 unidades.

## Políticas

- **Idioma:** as unidades são escritas em PT. O aluno escolhe entre PT e EN. Os filings ficam em inglês: termos com o original na primeira vez.
- **Conhecimento próprio:** `free` (decisão já tomada). O tutor ensina a economia do setor com o próprio conhecimento, marcando o que não vem do material; os filings e os dados oficiais ancoram os números e prevalecem quando discordam.
- **Exercícios e fluência:** em cada setor, uma das quatro formas (decidida pelo redator, variando ao longo da trilha):
  - seguir o dinheiro numa transação típica do setor;
  - *market sizing* com premissas defensáveis;
  - ler o Item 1 de uma empresa do setor que a aula não usou e desenhar o modelo de negócio;
  - um caso no formato do *Case in Point*.
  As práticas usam filings que as aulas não usaram.
- **Juiz:** `sonnet`, julgando pelo raciocínio (não há resposta única).
- **Animações:** poucas; as ◐ são fluxos de dinheiro e a comparação entre setores.
- **Fontes datadas:** SUSEP 2023, CRS sobre seguros (2016), concessionárias (2010) e streaming (2020), FCC 2024. O tutor avisa quando o número é antigo.

## Pontos em aberto

A ementa foi aprovada como está: vale o que ela propõe, inclusive a ordem dos módulos e o que está marcado como opcional. Os pontos abaixo podem ser revistos na creation chat, antes da extração.

1. 29 setores em 29 aulas: algum setor merece duas (bancos, elétrico, tecnologia)? Algum pode sair?
2. A B2 é feita depois da F1 (o projeto de valuation da F1 usa os relatórios dela): a P5 deve virar o projeto da F1 (P6–P8) ou ficar separada?
3. Faltam o release da Localiza, o relatório anual da Novo Nordisk, o *State of Fashion*, a LVMH, a Anatel e o anuário da ANP (a baixar à mão): sem eles, 4.4 fica sem locadora brasileira.
4. Os 20-F de Petrobras, Vale, BHP e Rio Tinto são em formato de relatório anual: na fase 3, localizar os Items à mão.
