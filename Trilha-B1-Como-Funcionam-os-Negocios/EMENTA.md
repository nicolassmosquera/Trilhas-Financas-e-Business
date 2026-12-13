# Trilha B1 — Como Funcionam os Negócios: ementa

**Situação:** aprovada pelo Nicolas em 2026-12-13, como está. No build, o builder parte dela na fase 2 (creation chat) e registra a aprovação (`syllabus_approved_at`) no `plan.json`. Foi desenhada a partir da estrutura dos materiais (bookmarks, sumários e a localização dos artigos nas leis), sem ler o conteúdo.

Páginas = índice do PDF (1 = primeira página do arquivo), não o número impresso.
Fluência: ✔ = a unidade termina com uma tarefa de transferência julgada.
Animação: ◐ = candidata. A decisão fica para a fase 7, depois de todas as unidades revisadas.
Os tamanhos foram estimados pela estrutura. Uma unidade pode ser dividida ou fundida depois que o redator a ler, com o seu acordo.
Um "≈" na página quer dizer que o redator confirma a faixa exata.

**O que já está decidido** (`00_LEIA-ME_Fontes-das-Trilhas.md`):
- trilha transversal, sempre **Brasil × EUA**;
- ordem dos blocos: infraestrutura comum → impostos → lentes de análise; os setores ficam na B2;
- conhecimento próprio `free`: como a operação funciona por dentro raramente está nas referências. As fontes oficiais ancoram as regras e os números;
- cada unidade de infraestrutura tem um marco de **"seguir o dinheiro e o documento"** (ex.: um boleto de R$ 100, do registro à liquidação);
- a fluência não tem resposta única: explicar o fluxo do dinheiro numa empresa nova, fazer um *market sizing*, ler o Item 1 de um 10-K e desenhar o modelo de negócio, ou responder um caso no formato do *Case in Point*.

**Pré-requisito:** o módulo de contabilidade da F1 (1.1 a 1.10). Custos, orçamento e preço (F1 2.2 a 2.4) já usaram o *Cost Accounting for Dummies*: a B1 só usa os capítulos que a F1 deixou de fora.

**Slugs** (curtos, para as citações):

| Slug | Fonte |
|---|---|
| `porter-5f`, `porter-cs` | Porter, artigo das cinco forças (HBR) e *Competitive Strategy* |
| `besanko` | Besanko et al., *A Economia da Estratégia* |
| `greenwald` | Greenwald & Kahn, *Competition Demystified* |
| `helmer` | Helmer, *7 Powers* |
| `moat` | Mauboussin, *Measuring the Moat* (2024) |
| `shearn` | Shearn, *The Investment Checklist* |
| `kotler` | Kotler, *Marketing Management* |
| `boyd` | *Cost Accounting for Dummies* |
| `cip` | Cosentino, *Case in Point* (11ª ed.) |
| `chopra` | Chopra, Meindl & Kalra, *Supply Chain Management* |
| `erp` | Monk & Wagner, *Concepts in Enterprise Resource Planning* |
| `goal` | Goldratt & Cox, *The Goal* |
| `ms-meli`, `bcg-br`, `rb` | Research: Mercado Livre (Morgan Stanley, escaneado), BCG *Shopping in Brazil* (2015), Research Brasil (2018, macro) |
| `collins`, `thiel`, `horowitz`, `vc` | *Good to Great*, *Zero to One*, *The Hard Thing About Hard Things*, *The Founder's Guide to VC Finance* |
| `pix-gestao`, `pix-reg`, `pix-auto`, `spi` | Bacen: relatório de gestão do Pix 2023–2025, regulamento consolidado, guia do Pix Automático, relatório anual do SPI 2025 |
| `fb-cobranca`, `fb-pcr`, `fb-tec` | Febraban: Convenção da Cobrança (FB-0061), Plataforma Centralizada de Recebíveis, Pesquisa de Tecnologia Bancária 2026 |
| `fed-ps`, `fednow-faq`, `fednow`, `crs-fednow`, `rtp`, `ach`, `ach-vol` | Fed Payments Study 2025, FedNow (FAQ, folheto, CRS), RTP, Nacha (como funciona e volume) |
| `cmn-4734`, `bcb-150`, `bcb-ip`, `bcb-cartoes` | Recebíveis de cartão, arranjos de pagamento, tipos de instituição de pagamento, emissores de cartão |
| `reg-ii`, `reg-ii-rep` | Regulation II (Durbin) e o relatório de intercâmbio do Fed |
| `visa`, `ma` | 10-K da Visa (FY2026) e da Mastercard (FY2025) |
| `cad-pos`, `crs-score`, `bnpl-uso`, `bnpl-mkt` | Cadastro Positivo; CRS sobre score de crédito; CFPB sobre BNPL (uso e mercado) |
| `moc`, `nt-ibs` | MOC 7.0 da NF-e/NFC-e; NT 2025.002 (campos de IBS/CBS) |
| `ec132`, `lc214`, `lc227`, `cbs-man`, `cbs-pr`, `ref-pr` | Reforma tributária: EC 132, LC 214 compilada, LC 227/2026, manual e P&R da CBS, P&R da Fazenda |
| `wayfair`, `tf-sales`, `tf-index`, `crs-corp`, `crs-obbba` | Wayfair; Tax Foundation (alíquotas e índice); CRS sobre imposto corporativo e sobre a OBBBA |
| `duplicata`, `bcb-ref`, `anbima`, `fed-fsr`, `sifma` | Lei 13.775; Relatório de Estabilidade Financeira (out/2026); Boletim ANBIMA (xlsx); Financial Stability Report (nov/2026); SIFMA Fact Book 2026 |
| `esocial`, `irs15` | Manual do eSocial (MOS S-1.3); IRS Publication 15 (2026) |
| `l6404`, `delaware`, `l11101`, `ch11`, `ey-gaap` | Lei das S.A.; por que Delaware; Lei 11.101; Chapter 11 (uscourts); EY, US GAAP × IFRS |
| `l14286`, `crs-tar-auth`, `crs-ieepa`, `crs-tar-ativas` | Marco cambial; CRS sobre tarifas (autoridade, decisões judiciais, ações em vigor) |

## Módulo 0
| id | título | tipo | fontes | fl. | anim. |
|---|---|---|---|---|---|
| 0 | Boas-vindas | onboarding | — | — | — |

## Módulo 1 — Receber e pagar
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 1.1 | O mapa dos pagamentos: quem move o dinheiro | lesson | fed-ps pp.1-3; fb-tec pp.1-89 (partes); bcb-ip pp.1-2; bcb-150 pp.1-36 (partes) | ✔ | ◐ | Bancos, instituições de pagamento, arranjos, câmaras de liquidação, reservas no BC; os meios de pagamento por volume, BR × EUA |
| 1.2 | Pagamento instantâneo: Pix × FedNow e RTP | lesson | pix-reg pp.1-81 (partes); pix-gestao pp.1-27; spi pp.1-22; fednow-faq pp.1-9; fednow pp.1-4; crs-fednow pp.1-4; rtp pp.1-3 | ✔ | ◐ | DICT, SPI, liquidação bruta em tempo real, quem paga a conta; por que o Pix pegou e o FedNow não; Zelle. Marco: seguir um Pix de R$ 100 |
| 1.3 | Débito recorrente: Pix Automático e ACH | lesson | pix-auto pp.1-51 (partes); ach pp.1-10; ach-vol pp.1-2 | ✔ | — | Autorização, agendamento e liquidação em lote; o ACH como espinha do B2B e da folha nos EUA; o cheque que ainda existe |
| 1.4 | O boleto, do registro à liquidação | lesson | fb-cobranca pp.1-39; fb-pcr pp.1-5 | ✔ | ◐ | Cobrança registrada, código de barras, CIP/Nuclea, compensação, float; a *invoice* paga por ACH ou cheque. Marco: seguir um boleto de R$ 100 |
| 1.5 | Cartão: o arranjo de quatro partes | lesson | visa pp.5-35; ma pp.8-37; bcb-cartoes pp.1-29; cmn-4734 pp.1-8 | ✔ | ◐ | Emissor, credenciadora, bandeira, subcredenciador; MDR, intercâmbio, taxa de bandeira; prazo de liquidação e antecipação de recebíveis. Marco: seguir uma compra de R$ 100 no crédito |
| 1.6 | Quem fica com quanto: intercâmbio e o Durbin Amendment | lesson | reg-ii pp.1-25 (partes); reg-ii-rep pp.1-48 (partes); visa pp.67-86 (partes) | ✔ | — | O teto do intercâmbio no débito americano, bancos isentos, roteamento; o modelo econômico das bandeiras |
| 1.7 | Crédito ao consumidor: score, Cadastro Positivo e BNPL | lesson | cad-pos pp.1-36; crs-score pp.1-23; bnpl-uso pp.1-35 (partes); bnpl-mkt pp.1-15 | ✔ | — | Birôs, score positivo × negativo, FICO; parcelado sem juros brasileiro × BNPL americano |
| P1 | Prática — o fluxo de pagamentos de uma empresa nova | practice | os materiais do módulo | ✔ | — | Desenhar, para um e-commerce que vende no Brasil e nos EUA, por onde entra o dinheiro, quanto fica no caminho e em quantos dias |

## Módulo 2 — O documento fiscal e o capital de giro
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 2.1 | NF-e × invoice: o que o documento fiscal carrega | lesson | moc pp.16-48; nt-ibs pp.1-96 (partes) | ✔ | ◐ | Autorização pela SEFAZ, chave de acesso, DANFE, eventos (cancelamento, manifestação); a invoice privada e o EDI nos EUA. Marco: seguir uma NF-e de venda |
| 2.2 | Financiar o giro: duplicata, desconto, FIDC e factoring | lesson | duplicata pp.1-4; bcb-ref pp.1-117 (partes: crédito às empresas e mercado de capitais); anbima (xlsx) | ✔ | — | Duplicata escritural, desconto e antecipação, FIDC, factoring; quem financia o giro no Brasil |
| 2.3 | O giro nos EUA: crédito bancário, ABS e private credit | lesson | sifma pp.39-72; fed-fsr pp.6-37 (partes) | ✔ | — | Linhas rotativas, commercial paper, ABS, o crescimento do private credit; por que o mercado de capitais pesa mais lá |

## Módulo 3 — Pessoas, forma jurídica e quebra
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 3.1 | A folha de pagamento: eSocial × payroll americano | lesson | esocial pp.13-40; irs15 pp.11-35 (partes) | ✔ | — | CLT, encargos, FGTS, 13º e férias, eventos do eSocial; withholding, FICA, FUTA, W-2, Form 941, 401(k) e seguro-saúde. Marco: o custo total de um salário de R$ 10.000 e de US$ 10.000 |
| 3.2 | Forma jurídica e governança: S.A. e Ltda. × Delaware | lesson | l6404 pp.1-4, 29-55, 63-65; delaware pp.1-6 | ✔ | — | Sociedade por ações, direitos do acionista, assembleia, administração, dividendo mínimo; C-corp e LLC, por que Delaware |
| 3.3 | Quando a empresa quebra: recuperação judicial × Chapter 11 | lesson | l11101 pp.16-50 (arts. 47-160, partes); ch11 pp.1-19 | ✔ | — | Plano, assembleia de credores, stay period, classes e prioridade (art. 83), DIP financing; cram-down |

## Módulo 4 — Comércio exterior e operações
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 4.1 | Câmbio e comércio exterior: marco cambial × tarifas | lesson | l14286 pp.1-10; crs-tar-auth pp.1-38 (partes); crs-ieepa pp.1-7; crs-tar-ativas pp.1-7; chopra pp.193-226 (partes) | ✔ | — | Contrato de câmbio, Siscomex, Incoterms; a política tarifária americana (232, 301, IEEPA) e a disputa judicial. Marco: seguir uma importação de US$ 10.000 |
| 4.2 | Processos de negócio e ERP: do pedido ao caixa | lesson | erp pp.21-38, 69-96, 137-178 | ✔ | ◐ | Order-to-cash, procure-to-pay, record-to-report; como o ERP integra vendas, estoque e contabilidade |
| 4.3 | Produção e gargalos | lesson | goal pp.10-346 (capítulos escolhidos pelo redator); erp pp.97-136 | ✔ | ◐ | Teoria das restrições, throughput, estoque e despesa operacional; MRP e planejamento da produção |
| 4.4 | Supply chain: ajuste estratégico, drivers e métricas | lesson | chopra pp.22-103 | ✔ | — | Responsividade × eficiência, os seis drivers, métricas da cadeia |
| 4.5 | Estoque e disponibilidade | lesson | chopra pp.323-418 | ✔ | ◐ | Lote econômico, estoque de ciclo e de segurança, nível de serviço |
| 4.6 | Distribuição, e-commerce e transporte | lesson | chopra pp.104-150, 460-503 | ✔ | — | Redes de distribuição, última milha, modais e o custo do frete |
| 4.7 | Custeio para decidir: por ordem, ABC e rateio | lesson | boyd pp.67-100, 233-274 | ✔ | — | Custeio por ordem, ABC, custos de suporte e comuns, rentabilidade por cliente e produto |

## Módulo 5 — Impostos: Brasil × EUA
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 5.1 | O sistema que está saindo e por que reformar | lesson | ec132 pp.1-30 (partes: art. 156-A p.4, art. 195 p.11, art. 153 p.3); ref-pr pp.1-25 | ✔ | — | ICMS, ISS, PIS, COFINS e IPI; cumulatividade, guerra fiscal, substituição tributária; o desenho do IVA dual (IBS + CBS) e do Imposto Seletivo |
| 5.2 | Como funciona o IVA dual | lesson | lc214 pp.1-22 (arts. 1-57); cbs-man pp.1-51 (partes); cbs-pr pp.1-12 | ✔ | ◐ | Fato gerador, base, alíquota de referência, não cumulatividade plena e crédito financeiro |
| 5.3 | Split payment e a nota fiscal da reforma | lesson | lc214 pp.16-21 (arts. 31-46); nt-ibs pp.1-96 (partes); moc (revisão) | ✔ | ◐ | O recolhimento na liquidação financeira, os campos de IBS/CBS na NF-e. Marco: seguir uma venda de R$ 100 com split payment |
| 5.4 | Regimes diferenciados, Simples, Imposto Seletivo e a transição | lesson | lc214 pp.39-57 (arts. 125-182), 93-114 (transição, a partir do art. 342), 114-137 (IS, arts. 409-494); lc227 pp.1-114 (partes: o Comitê Gestor) | ✔ | — | Reduções de 30% e 60%, Simples e o "por fora", cashback, o calendário 2026–2033 |
| 5.5 | Sales tax estadual e o caso Wayfair | lesson | wayfair pp.1-27; tf-sales pp.1-9; tf-index pp.1-137 (partes) | ✔ | — | Imposto no consumo final, nexus econômico, alíquotas por estado e município, o marketplace facilitator |
| 5.6 | Imposto de renda corporativo: EUA × Brasil | lesson | crs-corp pp.1-22; crs-obbba pp.1-71 (partes) | ✔ | — | Os 21% federais, impostos estaduais, depreciação acelerada e a OBBBA; IRPJ/CSLL e lucro real × presumido (revisão da F1 1.9) |
| P2 | Prática — a carga tributária de um produto | practice | os materiais do módulo | ✔ | — | O imposto embutido num produto vendido no Brasil (antes e depois da reforma) e nos EUA (estado com e sem sales tax) |

## Módulo 6 — As lentes de análise
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 6.1 | As cinco forças e a análise setorial | lesson | porter-5f pp.1-17; porter-cs pp.33-63; besanko pp.332-359; moat pp.13-32 | ✔ | — | Rivalidade, entrantes, substitutos, poder de compradores e fornecedores; mapa do setor, profit pool |
| 6.2 | Estratégias genéricas e posicionamento | lesson | porter-cs pp.64-76; besanko pp.361-409 | ✔ | — | Custo × diferenciação × foco, "preso no meio", criação de valor |
| 6.3 | Vantagem competitiva e barreiras de entrada | lesson | greenwald pp.29-74; besanko pp.62-92; moat pp.40-55 | ✔ | — | Vantagens de oferta e de demanda, economias de escala, como medir a vantagem |
| 6.4 | Os 7 Powers e o fosso | lesson | helmer pp.28-180 (partes); moat pp.55-69 | ✔ | — | Escala, rede, contraposicionamento, custo de troca, marca, recurso exclusivo, processo; quando cada poder surge |
| 6.5 | Jogos competitivos: guerra de preços, entrada e cooperação | lesson | greenwald pp.140-173, 235-274; besanko pp.246-331 (partes) | ✔ | ◐ | Dilema do prisioneiro, comprometimento, dissuasão de entrada, cooperação tácita |
| 6.6 | As fronteiras da empresa: fazer, comprar ou diversificar | lesson | besanko pp.134-211 | ✔ | — | Integração vertical, terceirização, contratos, diversificação |
| 6.7 | Economia de plataformas e unit economics | lesson | helmer pp.41-50; ms-meli pp.1-72 (partes, escaneado); conhecimento do tutor | ✔ | ◐ | Take rate, efeito de rede, CAC, LTV, payback, métricas de SaaS (ARR, churn, NRR) |
| 6.8 | Marketing: segmento, posicionamento, marca e preço | lesson | kotler pp.410-496, 751-800 | ✔ | — | Segmentação, posicionamento, brand equity, estratégias de preço |
| 6.9 | Ler um 10-K e entender o negócio | lesson | visa pp.5-66 (Items 1 e 1A); shearn pp.43-194 (partes); ey-gaap pp.1-63 (partes) | ✔ | — | Items 1, 1A e 7; o que perguntar sobre o negócio, o cliente e o caixa; as diferenças de GAAP × IFRS que mudam os números |
| 6.10 | Avaliar a gestão e a alocação de capital | lesson | shearn pp.195-344 (partes); collins (caps. sobre liderança nível 5 e o conceito do porco-espinho) | ✔ | — | Histórico, incentivos, alocação de capital, crescimento e M&A |
| 6.11 | Market sizing e o método de caso | lesson | cip pp.30-97 | ✔ | — | Estimativas de mercado, perguntas de fatores, o Ivy Case System |
| P3 | Prática — Case in Point I | practice | cip pp.100-123, 139-145 | ✔ | — | Harley-Davidson, Coors e Netflix |
| P4 | Prática — Case in Point II | practice | cip pp.146-322 (três ou quatro casos escolhidos pelo redator) | ✔ | — | Casos de lucratividade, entrada em mercado e M&A |
| P5 | Projeto — o modelo de negócio de uma empresa real | practice | um 10-K da B2 escolhido pelo aluno; ms-meli (exemplo) | ✔ | — | Ler o Item 1, desenhar o modelo de negócio, as forças, o poder e o fluxo do dinheiro |

## Módulo 7 — Empreender (leituras)
| id | título | tipo | fontes | fl. | anim. | cobre |
|---|---|---|---|---|---|---|
| 7.1 | De zero a um: monopólio, segredos e distribuição | lesson | thiel pp.21-45, 61-103 | ✔ | — | Monopólio × competição, vantagem do último a chegar, lei de potência, distribuição |
| 7.2 | Financiar uma startup: rodadas, diluição e preferências | lesson | vc pp.6-64, 66-102 | ✔ | ◐ | Ações, opções, notas conversíveis, pre/post-money, pool de opções, liquidation preference e waterfall |
| P6 | Prática — a tabela de capitalização | practice | vc pp.106-124 | ✔ | — | Os três exemplos passo a passo do livro, com números novos |
| 7.3 | Gerir quando dá errado | lesson | horowitz pp.52-199 (partes) | ✔ | — | Demissões, cultura, contratar executivos, decidir sem informação completa |

Total: 1 onboarding + 40 aulas + 6 práticas = 47 unidades. O módulo 7 (empreender) é opcional.

## Políticas

- **Idioma:** as unidades são escritas em PT. O aluno escolhe entre PT e EN.
- **Conhecimento próprio:** `free` (decisão já tomada). O tutor ensina a operação por dentro com o próprio conhecimento, marcando o que não vem do material; as fontes oficiais ancoram regras e números, e prevalecem quando discordam.
- **Exercícios e fluência:**
  - **Infraestrutura (módulos 1 a 4):** a fluência é explicar o fluxo do dinheiro e do documento numa situação nova (outra empresa, outro meio de pagamento, outro país), com quem fica com quanto e em quantos dias.
  - **Impostos (módulo 5):** um cálculo com números novos, que o tutor confere antes de julgar.
  - **Lentes (módulo 6):** aplicar a lente a uma empresa que a unidade não usou, de preferência um 10-K da B2; *market sizing*; um caso no formato do *Case in Point*.
  - **Práticas:** fluxo de pagamentos, carga tributária, Case in Point, o projeto de modelo de negócio e a tabela de capitalização.
- **Juiz:** `sonnet`, com rubrica adaptada: não há resposta única, então o julgamento é pelo raciocínio (o fluxo fecha? as premissas do sizing são defensáveis?).
- **O tutor precisa ser adaptado** (decisão já tomada): não é trilha de exatas. O redator escreve marcos de "seguir o dinheiro e o documento" e fluências de resposta aberta.
- **Animações:** só depois de todas as unidades revisadas. As ◐ são diagramas de fluxo (dinheiro, documento, imposto), onde o movimento é a ideia.
- **Fora da B1, de propósito:**
  - os setores, todos na B2;
  - Kotler fora dos caps. 9, 10 e 16; Chopra fora dos caps. 1–4, 6, 11–12 e 14; Besanko parte V (organização interna);
  - Greenwald caps. 5–7 e 10–13 (casos longos) ficam como leitura opcional;
  - *Cost Accounting for Dummies* nos capítulos que a F1 já usou (3, 6, 11, 12);
  - BCG *Shopping in Brazil* (2015) e o Research Brasil (2018): só contexto histórico.

## Pontos em aberto

A ementa foi aprovada como está: vale o que ela propõe, inclusive a ordem dos módulos e o que está marcado como opcional. Os pontos abaixo podem ser revistos na creation chat, antes da extração.

1. O módulo 7 (empreender) fica, fica opcional ou sai?
2. Impostos vêm antes das lentes, como no LEIA-ME. Faz sentido trazer as lentes antes (6.1–6.4), para a infraestrutura já ser lida com elas?
3. O research do Mercado Livre é escaneado, mas o MinerU já o extraiu (`_extracoes/`): conferir a qualidade só nas páginas que a 6.7 usar.
4. Faltam os dados da ABECS e o McKinsey Global Payments Report (a baixar à mão): sem eles, 1.5 usa o Bacen e os 10-K.
