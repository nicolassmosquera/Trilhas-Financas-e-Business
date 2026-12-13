# Trilhas de Finanças e Business

Quatro cursos socráticos, em português, sobre finanças e sobre como as empresas funcionam por dentro.
Cada curso roda dentro do [Claude Code](https://code.claude.com): o Claude é o tutor, ensina uma unidade por conversa, pergunta mais do que explica, acompanha o progresso e lembra como o aluno aprende.
Ao fim de quase toda unidade há uma tarefa feita sozinho, julgada por um segundo Claude que não deu a aula.

O objetivo é formar alguém capaz de gerir empresas, gerir as próprias finanças e entender o mercado financeiro, lendo os números e a operação dos dois lados: **Brasil e EUA**.

## As trilhas

| Trilha | O que cobre | Ementa | Unidades | Estado |
|---|---|---|---|---|
| [**F1 · Fundamentos de Finanças**](Trilha-F1-Fundamentos-de-Financas/) | Contabilidade, finanças para gestores, matemática financeira, corporate finance e valuation, fechando com o valuation de uma empresa real numa planilha. Prática de entrevista de IB opcional | [`course/map.json`](Trilha-F1-Fundamentos-de-Financas/course/map.json) | 54 | Unidades escritas e revisadas; falta a etapa final (animações ou finalização) |
| [**B1 · Como Funcionam os Negócios**](Trilha-B1-Como-Funcionam-os-Negocios/) | A infraestrutura que toda empresa usa (pagamentos, documento fiscal, giro, folha, forma jurídica, falência, comex, operações), os impostos (reforma tributária × sales tax) e as lentes de análise (forças, poderes, unit economics, ler um 10-K) | [`EMENTA.md`](Trilha-B1-Como-Funcionam-os-Negocios/EMENTA.md) | 47 | Ementa aprovada |
| [**B2 · Setores da Economia**](Trilha-B2-Setores-da-Economia/) | 29 setores, de varejo a saneamento, cada um com empresas e regulação do Brasil e dos EUA, lidos pelos filings (10-K, 20-F, releases) e pelos dados oficiais | [`EMENTA.md`](Trilha-B2-Setores-da-Economia/EMENTA.md) | 36 | Ementa aprovada |
| [**F2 · Mercados e Investimentos**](Trilha-F2-Mercados-e-Investimentos/) | Sistema financeiro e macro, renda fixa, ações e portfólio, derivativos, crédito e captação, e finanças pessoais | [`EMENTA.md`](Trilha-F2-Mercados-e-Investimentos/EMENTA.md) | 67 | Ementa aprovada |

**Ordem sugerida:** F1 → B1 → B2 → F2.
- A B1 pede a contabilidade da F1.
- A B2 reaproveita as lentes da B1.
- A F2 pede a F1 inteira e, para CAPM e fatores, noções de regressão.

## Como estudar uma trilha

1. Instale o [Node.js](https://nodejs.org) 20+ e o Claude Code.
2. Abra a pasta da trilha no Claude Code (`claude` num terminal dentro dela, ou o app desktop).
3. Diga oi. Na primeira vez, o tutor pergunta o idioma (português ou inglês) e faz uma unidade de boas-vindas.

Uma unidade por conversa: ao terminar, abra uma conversa nova e diga oi, que a próxima começa.
Contas à mão vão por foto; planilhas, pelo arquivo ou por um print.
O progresso, as notas do tutor sobre o aluno e os resumos de cada unidade ficam na máquina e não são versionados.

Uma trilha só vira sala de aula depois de construída (o `course.js finalize` a passa de *build* para *classroom*). Enquanto está em construção, abrir a pasta põe o Claude no papel de construtor do curso.

## Como as trilhas são construídas

Cada trilha é uma cópia do esqueleto **trail-creator**, que transforma materiais de curso num curso socrático.
O construtor:
1. levanta a estrutura dos materiais;
2. combina a ementa com o criador;
3. extrai o texto só das páginas que a ementa cita;
4. escreve uma *skill* por unidade, com objetivo, marcos e tarefa de fluência;
5. revisa cada unidade com outro agente;
6. valida e finaliza.

O `CLAUDE.md` de cada trilha tem o protocolo completo.

## Organização do repositório

| Caminho | O que é |
|---|---|
| `Trilha-*/` | Os quatro cursos. Em cada um: `course/` (identidade e ementa), `.claude/skills/lesson-*/` (as unidades), `materials/` (catálogo e textos extraídos), `EMENTA.md` (ementa aprovada, nas trilhas ainda por construir) |
| [`00_LEIA-ME_Fontes-das-Trilhas.md`](00_LEIA-ME_Fontes-das-Trilhas.md) | De onde veio cada material, como estão nomeados, o que falta baixar, as decisões já tomadas e o estado do build |
| [`01_ROTEIRO-DE-BUSCA_Documentos-Oficiais.md`](01_ROTEIRO-DE-BUSCA_Documentos-Oficiais.md) | Onde e como buscar os documentos oficiais e os filings de cada tema e setor, Brasil e EUA |
| [`_extracoes/`](_extracoes/) | Textos extraídos dos livros com fórmulas (MinerU, local) e os scripts da extração |

## Materiais

Os cursos se apoiam em livros-texto (Berk & DeMarzo, McKinsey *Valuation*, Bodie-Kane-Marcus, Fabozzi, Hull, Porter, Chopra e outros), no material de treinamento da ITA Finance e da Poli Finance, nos slides de contabilidade financeira do Wharton e em fontes oficiais (Bacen, CVM, Receita, Planalto, Fed, SEC, IRS, CRS e os reguladores setoriais).

Os arquivos originais (`materials/raw/`) não são versionados: quase todos são protegidos por direito autoral.
Os textos extraídos (`materials/extracted/` e `_extracoes/`) estão no repositório para o tutor citar as páginas; se o repositório for público, convém tirá-los do git.
