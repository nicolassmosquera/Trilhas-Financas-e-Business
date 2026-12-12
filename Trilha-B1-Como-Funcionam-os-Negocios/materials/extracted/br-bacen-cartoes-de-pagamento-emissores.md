---
slug: br-bacen-cartoes-de-pagamento-emissores
source: materials/raw/55_PAGAMENTOS_BR_Bacen_Cartoes-de-Pagamento-Emissores.pdf
pages: 29
extracted_pages: 1-29
extracted_with: pdftotext -layout (text layer), outside build.js
quality: unchecked
---

## Page 1

Instruções para Elaboração e Remessa de Informações Relativas aos
                Cartões de Pagamento – Emissores




 Departamento de Operações Bancárias e de Sistema de Pagamentos – Deban
                   Consultoria de Estudos e Pesquisas
                             Junho / 2019

## Page 2

Histórico de revisão

 Data             Descrição
 27/09/2018       Versão inicial
 21/12/2018       - Referência à nova carta circular;
                  - Esclarecimentos adicionais para os arquivos EMISSOR.TXT e LUCREMIS.TXT;
                  - Inclusão do arquivo DATABASE.TXT (seção 2.6);
                  - Remoção do Exemplo 3;
                  - Remoção de perguntas na seção 6 que não mais se aplicam.
 02/01/2019       - Correção do tamanho e inclusão de esclarecimentos no campo Data-base do arquivo
                  DATABASE.TXT (seção 2.6).
 09/01/2019       - Inclusão da seção 7 (Orientações para solicitação de dispensa de envio do documento 6308),
                  com orientações sobre a solicitação de dispensa de envio do documento 6308 e lembrete para que
                  emissoras que não atuem também como credenciadoras em arranjos de pagamento integrantes do
                  SPB solicitem dispensa de envio do documento 6334.
 15/02/2019       - Esclarecimento de que a codificação dos arquivos texto deve ser ISO-8859-1;
                  - Atualização do link para informações adicionais sobre o STA;
                  - Atualização das datas mencionadas no exemplo 5.1.
 11/03/2019       - Inclusão de numeração das páginas.
 27/06/2019       - Esclarecimento na introdução sobre as instituições que devem ou não enviar o documento 6308;
                  - Esclarecimento de que os campos "IF" no cabeçalho dos arquivos nas seções 2.1 a 2.6 são o
                  ISPB ou os 8 primeiros dígitos do CNPJ;
                  - Inclusão de exemplo no campo "Data-base" da seção 2.6 e da mensagem de erro esperada caso
                  o preenchimento seja incorreto;
                  - Inclusão de orientações adicionais sobre como enviar as informações, na seção 3;
                  - Inclusão de orientações adicionais sobre como alterar informações, na seção 3.1;
                  - Inclusão da seção 3.2 com os erros mais frequentes e a maneira mais apropriada de resolvê-los;
                  - Exclusão de referência a questionário qualitativo no Exemplo 1 da seção 4 e esclarecimento de
                  que cartões devem ser considerados;
                  - Exclusão da antiga pergunta 14, que fazia referência ao questionário qualitativo;
                  - Inclusão de orientações adicionais sobre o pedido de dispensa, na seção 7;
                  - Alteração do nome do arquivo-resposta de ASPB018 para ASPB008.




                                                                                                                     2

## Page 3

1     Introdução

       O objetivo deste documento é servir como material de consulta, sendo destinado aos técnicos
responsáveis pela elaboração e envio das informações referentes aos cartões de pagamentos, definidas
pelo Anexo II da Carta Circular nº 3.922, de 21 de dezembro de 2018.
       Conforme estabelece o parágrafo único do art. 6º da Carta Circular nº 3.922, de 2018, emissores
que já enviavam o 6308 antes da edição do normativo devem enviar os dados referentes ao terceiro
trimestre de 2018 até 31 de janeiro de 2019. Não houve alterações no conteúdo dos arquivos, com
exceção da inclusão do arquivo DATABASE.TXT. Além disso, emissoras que não atuem também
como credenciadoras em arranjos de pagamento integrantes do SPB devem solicitar dispensa de envio
do documento 6334, conforme estabelece do art. 4º da Carta Circular nº 3.922, de 2018.
       Instituições ainda não autorizadas pelo BCB, mesmo que já tenham solicitado autorização,
NÃO devem enviar o documento e também NÃO devem solicitar dispensa de envio. Se uma instituição
não autorizada a funcionar pelo BCB tentar enviar o documento 6308, o resultado da validação (mais
detalhes na seção 3) será “O documento não pode ser recebido pois não consta na lista de esperados”.
       Participantes de arranjos fechados integrantes do SPB também devem enviar o documento
6308, informando zero nos campos de fatos que não se aplicarem a seus arranjos. Os valores para as
dimensões devem ser selecionados entre as opções disponíveis da forma mais apropriada.
       As informações deverão ser prestadas trimestralmente, com os dados organizados por trimestre,
e devem ser encaminhadas ao Banco Central do Brasil até o último dia útil do mês subsequente ao de
encerramento do trimestre de referência. A título de exemplo, abaixo segue modelo do arquivo
CONCEMIS.TXT, referente ao primeiro trimestre de 2013:
CONCEMIS201307200000000000000020
2013129PC02000002227000000096000000020622626000000000069666000000002777000000000002000000002209662
2013129PC02000026926000000976000000622206698000000699696267000000066292000000002276000000006868828
2013128PD02000667666000222669000022269097822000000062896660000002682027000000000866000000000000000
2013128PD02002266660000626789000092206296668000000000066226000007966886000000000006000000000000000
2013128PC08000000002000000002000000000000660000000000000000000000000002000000000000000000000000000
2013128PC02000268762000062966000026626667922000000666626060000000960860000000026086000000660298997
2013128PC02000672692000292870000067629622722000002206800789000006276676000000066769000002600266206
2013128CC02000069080000026697000020606869896000000226080826000000229208000000006266000000670292676
2013128CC02000276262000268666000276922286766000000000000000000000267070000000000000000022828966660
2013127PC02000002660000000696000000820626029000000266668766000000029266000000000862000000026826888

        No tópico 2, constam as orientações referentes ao leiaute, bem como a descrição dos campos,
dos arquivos destinados ao envio das informações quantitativas. O tópico 3, descreve os procedimentos
de envio dos arquivos; o tópico 4, com base em exemplos fornecidos, são apresentados os procedi-
mentos adotados na apuração de algumas estatísticas; o tópico 5 descreve a metodologia utilizada para
rateio dos pontos e dos custos no âmbito dos programas de recompensa; no tópico 6 são reportadas as
perguntas mais frequentes com as respectivas respostas e o tópico 7 dá orientações sobre a solicitação
de dispensa do documento 6308.


2     Leiaute dos arquivos e descrição dos campos

2.1    Arquivo EMISSOR.TXT:

Conteúdo: Identificação da instituição ou das instituições emissoras de cartões de pagamento perten-
centes ao conglomerado financeiro, cujos dados são reportados nos demais arquivos. No caso de con-
glomerado financeiro, a instituição líder deve ser reportada, obrigatoriamente, na primeira linha de


                                                                                                     3

## Page 4

informações. Se a instituição não participar de conglomerado, o arquivo deve conter apenas uma linha
com os dados da própria instituição.

                                              Registro tipo HEADER
                       Conteúdo do
Posição    Picture                     Especificação do conteúdo
                          campo
001– 008 X(008) Nome do arquivo 'EMISSOR '
009 – 016 9(008)     Data              Data de geração do arquivo (AAAAMMDD)
                                       ISPB ou os 8 (oito) primeiros dígitos do CNPJ da instituição (ou da instituição
017 – 024 9(008)     IF
                                       líder de conglomerado)(1)
                     Quantidade de
025 – 032 9(008)                       Quantidade de registros, excluindo-se a linha de cabeçalho
                     registros
(1) No caso de conglomerados financeiros, deverão ser identificadas as instituições financeiras participantes do conglo-
merado, somando-se suas informações, às estatísticas do conglomerado.

                                                Registro tipo FILLER
                       Conteúdo do                                                                            Número
Posição     Picture                    Especificação do conteúdo
                          campo                                                                               decimais
                     Código do parti- Código ISPB ou os 8 (oito) primeiros dígitos do CNPJ da institui-
000 – 008 9(008) cipante do con- ção emissora de cartões de pagamento pertencente ao conglome- 000 – 008
                     glomerado         rado financeiro(1)
                     Nome do partici-
                                       Nome da instituição emissora de cartões de pagamento pertencente
009 – 058 X(050) pante do conglo-                                                                              009 – 058
                                       ao conglomerado financeiro(1)
                     merado
 059– 062 9(004) Ano                   Ano de referência da informação                                         059– 062
063 – 063 9(001) Trimestre             Trimestre de referência da informação                                   063 – 063
(1) No caso de conglomerados financeiros, deverão ser identificadas as instituições financeiras participantes do conglo-
merado, somando-se suas informações, às estatísticas do conglomerado.


2.2   Arquivo PORTADOR.TXT:

Conteúdo: Informações referentes às tarifas cobradas dos portadores dos cartões de pagamento emi-
tidos pela instituição ou pelas instituições pertencentes ao conglomerado e sobre os programas de re-
compensa/fidelidade.

                                               Registro tipo HEADER
                       Conteúdo do
Posição     Picture                    Especificação do conteúdo
                          campo
 001– 008 X(008) Nome do arquivo 'PORTADOR'
009 – 016 9(008) Data                  Data de geração do arquivo (AAAAMMDD)
                                       ISPB ou os 8 (oito) primeiros dígitos do CNPJ da instituição (ou da instituição
017 – 024 9(008) IF
                                       líder de conglomerado)(1)
                     Quantidade de
025 – 032 9(008)                       Quantidade de registros, excluindo-se a linha de cabeçalho
                     registros
(1) No caso de conglomerados financeiros, deverão ser identificadas as instituições financeiras participantes do conglo-
merado, somando-se suas informações, às estatísticas do conglomerado.

                                                Registro tipo FILLER
                       Conteúdo do                                                                           Número
Posição     Picture                      Especificação do conteúdo
                          campo                                                                              decimais
 001– 004    9(004)   Ano                Ano de referência da informação                                         0



                                                                                                                        4

## Page 5

                                                 Registro tipo FILLER
                       Conteúdo do                                                                                 Número
Posição     Picture                        Especificação do conteúdo
                          campo                                                                                    decimais
005 – 005    9(001)   Trimestre            Trimestre de referência da informação                                       0
                                           Categoria atribuída a um cartão de pagamento, sob uma certa de-
                                           nominação, que lhe agrega um conjunto de vantagens, diferenci-
006 – 007    9(002)   Produto
                                           ando-o de acordo com o perfil do portador. Ver tabela de domínios
                                           "Produto".
                                           É a detentora de todos os direitos e deveres da utilização da marca
008 – 009    9(002)   Bandeira             estampada no cartão, inclusive as bandeiras pertencentes aos emis-         0
                                           sores. Ver tabela de domínios "Bandeira".
                                           Define se o cartão de crédito é emitido em parceria com comerci-
                      Modalidade     do
010 – 010   X(001)                         ante/entidade ou não. Ver tabela de domínios "Modalidade do Car-
                      Cartão
                                           tão"
                                           Em relação ao cartão de pagamento, é a especificação da função
011 – 011   X(001)    Função               nele disponibilizada. Na transação é a forma de pagamento esco-
                                           lhida pelo portador e aceita pelo estabelecimento credenciado.
                                           É o menor valor das tarifas de anuidade praticadas pelo emissor na
                      Tarifa de anui-      data final de cada trimestre, para cada combinação de bandeira/pro-
012 – 017    9(006)                                                                                                   2
                      dade mínima          duto/portador. No caso de isenção de cobrança dessa tarifa, de um
                                           ou mais portadores, deverá ser informada como "000000" (zero).
                                           Média simples das tarifas de anuidade praticadas pelo emissor em
                                           cada trimestre, para cada combinação de bandeira/produto (receita
                                           trimestral das tarifas de anuidade dividida pelo número de cartões
                      Tarifa de anui-
018 – 023    9(006)                        com incidência de cobrança da tarifa no trimestre). No caso de par-        2
                      dade média
                                           celamento, considerar a receita integral das tarifas de anuidade cujo
                                           vencimento da primeira parcela recaia no trimestre de referência
                                           da informação.
                                           É o maior valor das tarifas de anuidade praticadas pelo emissor na
                      Tarifa de anui-
024 – 029    9(006)                        data final de cada trimestre, para cada combinação de bandeira/pro-        2
                      dade máxima
                                           duto/portador.
                      Desvio padrão da     Desvio padrão das tarifas de anuidade praticadas pelo emissor na
030 – 035    9(006)   tarifa de anui-      data final de cada trimestre, para cada combinação de bandeira/pro-        2
                      dade                 duto/portador.
                                           É o estoque de pontos acumulados pelos portadores de cartões, no
                      Estoque de pon-      âmbito dos programas de recompensa, no final do trimestre de re-
                      tos    creditados    ferência. Corresponde à soma dos pontos adquiridos no decorrer
036 - 047    9(012)                                                                                                   0
                      nas contas dos       do trimestre ao estoque de pontos no seu início, deduzindo-se os
                      portadores           pontos transferidos para os programas de fidelidade/recompensa de
                                           terceiros e aqueles expirados no trimestre.
                      Quantidade de
                      pontos adquiri-
                      dos no âmbito        Somatório da quantidade de pontos creditados nas contas dos por-
048 - 059    9(012)                                                                                                   0
                      dos programas de     tadores no decorrer do trimestre de referência.
                      recompensa do
                      emissor
                      Quantidade de
                                           Somatório da quantidade de pontos transferidos para os programas
                      pontos converti-
060 - 071    9(012)                        de fidelidade/recompensa de terceiros no decorrer do trimestre de          0
                      dos    (transferi-
                                           referência.
                      dos)
                                       Somatório da quantidade de pontos expirados no decorrer do tri-
                      Quantidade de
072 - 083    9(012)                    mestre de referência, no âmbito dos programas de recompensa do                 0
                      pontos expirados
                                       emissor




                                                                                                                              5

## Page 6

                                                Registro tipo FILLER
                        Conteúdo do                                                                          Número
Posição     Picture                      Especificação do conteúdo
                          campo                                                                              decimais
                      Gasto efetivo do   Valor total gasto no trimestre, referente aos repasses para paga-
                      emissor com pro-   mento pela aquisição de bens ou utilização de serviços pelos por-
084 - 095    9(012)                                                                                              2
                      gramas de re-      tadores de cartões, no âmbito dos programas de fidelidade/recom-
                      compensa           pensa de terceiros.




                                                Modalidade do Cartão
Código       Nome
             Cartão emitido com bandeira de crédito sem associação com outra marca comercial, industrial ou sem fins
     P
             lucrativos e cartões com função débito e pré-pago.
             Cartão emitido com bandeira de crédito, e em parceria com comerciante. Ao portador desse cartão é con-
             cedido um limite de crédito pelo banco emissor da bandeira, que pode ser utilizado em qualquer estabele-
     H
             cimento credenciado para aceitar essa bandeira, e um limite de crédito pelo comerciante parceiro, que pode
             ser utilizado apenas nos estabelecimentos do comerciante parceiro
             Cartão emitido com bandeira de crédito em parceria com uma empresa, com objetivo de fidelizar o portador
     C
             por intermédio da sua afinidade com a marca parceira.
Obs: Os códigos “P”, “H” e “C” devem ser informados com caracteres maiúsculos.


                                                       Bandeira
                           Código        Nome
                                1        VISA
                                2        MasterCard
                                3        American Express
                                4        Diners Club
                                5        Hipercard
                                6        Bandeira própria
                                7        Cheque Eletrônico
                                8        Elo
                                99       Outras


                                                       Produto
                           Código        Nome
                           1             Classic Nacional
                           2             Classic Internacional
                           3             Gold
                           4             Platinum
                           5             Infinite
                           6             Electron
                           7             Standard Nacional
                           8             Standard Internacional



                                                                                                                        6

## Page 7

                                                        Produto
                           Código         Nome
                           9              Eletronic
                           10             Black
                           11             Redeshop/Maestro/MastercardMaestro
                           12             Green
                           13             Blue
                           14             Blue Box
                           15             Profissional Liberal
                           16             Cheque eletrônico
                           17             Corporativo
                           18             Empresarial
                           19             Compras
                           20             Outros


                                                        Função
                           Código         Nome
                                D         Débito
                                C         Crédito
                                 E        Pré-pago
                           Obs: Os códigos “D”, “C” e “E” devem ser informados com ca-
                           racteres maiúsculos.

2.3   Arquivo LUCREMIS.TXT:
Conteúdo: Informações referentes às receitas e despesas oriundas do portfolio dos cartões de paga-
mento. Em arranjos fechados, o IAP deve proceder a um rateio das receitas e custos entre as atividades
desempenhadas (emissão e credenciamento principalmente) da maneira que julgar mais apropriada,
mantendo o mesmo critério ao longo do tempo, permitindo sua replicação pelo BCB se requisitado.

                                              Registro tipo HEADER
                       Conteúdo do
Posição    Picture                     Especificação do conteúdo
                          campo
 001– 008 X(008) Nome do arquivo 'LUCREMIS'
009 – 016 9(008) Data                  Data de geração do arquivo (AAAAMMDD)
                                       ISPB ou os 8 (oito) primeiros dígitos do CNPJ da instituição (ou da instituição
017 – 024 9(008) IF
                                       líder de conglomerado)(1)
                     Quantidade de
025 – 032 9(008)                       Quantidade de registros, excluindo-se a linha de cabeçalho
                     registros
(1) No caso de conglomerados financeiros, deverão ser identificadas as instituições financeiras participantes do conglo-
merado, somando-se suas informações, às estatísticas do conglomerado.

                                                  Registro tipo FILLER
                       Conteúdo do                                                                           Número
Posição     Picture                      Especificação do conteúdo
                          campo                                                                              decimais
 001– 004    9(004)   Ano                Ano de referência da informação                                         0


                                                                                                                        7

## Page 8

                                               Registro tipo FILLER
                       Conteúdo do                                                                             Número
Posição     Picture                      Especificação do conteúdo
                          campo                                                                                decimais
005 – 005    9(001)   Trimestre          Trimestre de referência da informação                                     0
                                         Receitas oriundas das tarifas de intercâmbio pagas pelos credenci-
                      Receita da tarifa
006 – 017    9(012)                      adores em virtude de transações com cartões de pagamento de sua          2
                      de intercâmbio
                                         emissão
                                         Receita das tarifas cobradas dos portadores de cartões de sua emis-
                      Receita de tarifas são, tais como anuidade, reposição de cartão por roubo, multas por
018 – 029    9(012)                                                                                               2
                      aos portadores     atraso no pagamento, taxas por transações internacionais, renova-
                                         ção do cartão, etc.
                      Receita de incen-
                      tivos de emissão Receitas obtidas junto aos credenciadores, provenientes de incen-
030 – 041    9(012)                                                                                               2
                      e por fatura- tivos à emissão de cartões de pagamento
                      mento
                                         Receitas originadas pelo crédito rotativo bem como aquelas gera-
                      Receita    finan-
042 – 053    9(012)                      das por ganhos financeiros decorrentes de inadimplência (multas,         2
                      ceira
                                         juros, etc.)
                      Receita por re-
                      passes de marke- Recursos obtidos junto aos credenciadores ou bandeiras, proveni-
054 – 065    9(012)                                                                                               2
                      ting e propa- entes de repasses para aplicação em marketing e propaganda
                      ganda
                                         Outras receitas oriundas das atividades de emissor de cartões de
                                         pagamentos, tais como:
                                         – Receita de float
                                         – Receita de seguros
                      Outras receitas – Receita advinda da adesão ao programa de pontuação e da con-
066 – 077    9(012)                                                                                               2
                      do emissor         versão dos pontos em bens e serviços
                                         – Receita de tarifa por inatividade
                                         – Receita com reversão de chargeback
                                         – Outras receitas não relacionadas anteriormente (excluindo-se re-
                                         ceitas de crédito)
                      Custo de gerenci- Custo incorrido no gerenciamento de risco referente a fraudes, per-
078 – 089    9(012)                                                                                               2
                      amento de risco das e chargeback, bem como as perdas propriamente ditas
                                        Despesas incorridas no processamento de transações com cartões
                                        de pagamentos, tais como:
                                        – Despesas incorridas no processo de autorização
                      Despesas     com
090 – 101    9(012)                     – Despesas incorridas nos processos de conferência de saldos e li-        2
                      processamento
                                        mites
                                        – Despesas com depreciação de equipamentos
                                        – Despesas com terceirizados (pessoal e empresas contratadas)
                      Custo com mar-
                                        Custo com marketing e propaganda relacionados à atividade de
102 – 113    9(012)   keting e propa-                                                                             2
                                        emissor de cartões de pagamentos
                      ganda
                      Custo com taxas
114 – 125    9(012)                     Custos referentes às taxas pagas à bandeira                               2
                      pagas à bandeira
                                        Custo com recuperação de crédito por inadimplência, bem como
                      Custo com ina-
126 – 137    9(012)                     com o provisionamento para fazer face aos créditos de liquidação          2
                      dimplência
                                        duvidosa, conforme Resolução 2.682




                                                                                                                          8

## Page 9

                                                Registro tipo FILLER
                        Conteúdo do                                                                            Número
Posição     Picture                       Especificação do conteúdo
                          campo                                                                                decimais
                                           Outros custos, em reais, incorridos nas atividades de emissor de
                                           cartões de pagamentos, tais como:
                                           – Custo com provisões civis e trabalhistas
                                           – Custo advindo das atividades de estabelecimento de relaciona-
                                           mento comercial com os portadores do cartões de pagamentos, tais
                                           como centrais de help desk, sistema de gerenciamento de informa-
                                           ções – MIS, portal na Internet, etc.
                                           – Custo atribuído à compra ou fabricação dos cartões de paga-
138 - 149 9(012) Outros Custos                                                                                       2
                                           mento, bem como ao processo de inserção dos dados no cartão
                                           – Custo referente aos serviços de postagem ou de entrega dos car-
                                           tões de pagamento aos portadores
                                           – Custo referente ao processo de cobrança das faturas encaminha-
                                           das aos portadores (postagem, tarifas interbancárias, etc.)
                                           – Custo com despesas administrativas, incluindo gasto de
                                           pessoal
                                           – Outros custos não relacionados anteriormente
                       Despesa com im- Despesas efetuadas com o pagamento de impostos diretos (ISS,
150 - 161 9(012)                                                                                                     2
                       postos diretos      PIS, Cofins)
                       Custos com pro-
                       gramas de re- Custos advindos das vantagens que o emissor oferece ao portador
162 - 173 9(012) compensa e de do cartão, tais como descontos na tarifa de anuidade, programas de                    2
                       retenção de cli- recompensa, seguros, etc.
                       entes(1)
(1) Custos com programas de recompensa e de retenção de clientes:
- Custo com repasse aos parceiros de recompensas no âmbito dos Programas de fidelidade/Recompensa de terceiros, em
virtude de aquisição de bens ou utilização de serviços pelos portadores de carões de crédito;
- Custo proveniente da renúncia ou da redução da tarifa de anuidade;
- Custo com seguros de viagem e bagagens;
- Custo com os benefícios tipo cash-back;
- Custo com brindes entregues aos portadores;
- Custo com prêmios distribuídos aos portadores;
- Custo com serviços de socorro mecânico, inclusive reboque, utilizados pelos portadores;
- Custo referente à renúncia de receitas provenientes da redução da taxa de juros do crédito rotativo dos cartões (dispên-
dios);
- Valor creditado nas faturas dos portadores em virtude de descontos obtidos em estabelecimentos comerciais;
- Custo com repasses de recursos referentes a conversão de pontos para doações a instituições beneficentes;
- Demais custos não relacionados, referentes aos pagamentos efetuados aos parceiros de recompensa ou diretamente aos
portadores;
- Custo com manutenção de salas VIP;
- Custo com serviços de Concierge (relacionados aos cartões).


2.4   Arquivo CONCEMIS.TXT:

Conteúdo: Informações referentes ao estoque de cartões de pagamento, emitidos e ativos; à quantidade
e valor das compras realizadas e ao valor financiado no rotativo.

                                                Registro tipo HEADER
                         Conteúdo do
Posição     Picture                    Especificação do conteúdo
                            campo
001– 008     X(008)    Nome do arquivo 'CONCEMIS'
009 – 016    9(008)    Data            Data de geração do arquivo (AAAAMMDD)
                                       ISPB ou os 8 (oito) primeiros dígitos do CNPJ da instituição (ou da instituição
017 – 024    9(008)    IF
                                       líder de conglomerado)(1)



                                                                                                                          9

## Page 10

                                               Registro tipo HEADER
                       Conteúdo do
Posição     Picture                    Especificação do conteúdo
                          campo
                     Quantidade de
025 – 032 9(008)                       Quantidade de registros, excluindo-se a linha de cabeçalho
                     registros
(1) No caso de conglomerados financeiros, deverão ser identificadas as instituições financeiras participantes do conglo-
merado, somando-se suas informações, às estatísticas do conglomerado.

                                                Registro tipo FILLER
                       Conteúdo do                                                                              Número
Posição     Picture                       Especificação do conteúdo
                          campo                                                                                 decimais
001– 004     9(004)   Ano                 Ano de referência da informação                                           0
005 – 005    9(001)   Trimestre           Trimestre de referência da informação                                     0
                                          Categoria atribuída a um cartão de pagamento, sob uma certa de-
                                          nominação, que lhe agrega um conjunto de vantagens, diferenci-
006 – 007    9(002)   Produto                                                                                      0
                                          ando-o de acordo com o perfil do portador. Ver tabela de domínios
                                          "Produto".
                                          Define se o cartão de crédito é emitido em parceria com comerci-
                      Modalidade     do
008 – 008   X(001)                        ante/entidade ou não. Ver tabela de domínios "Modalidade do Car-
                      cartão
                                          tão". Ver tabela de domínios "Modalidade do cartão".
                                          Em relação ao cartão de pagamento, é a especificação da função
                                          nele disponibilizada. Na transação é a forma de pagamento esco-
009 – 009   X(001)    Função
                                          lhida pelo portador e aceita pelo estabelecimento credenciado. Ver
                                          tabela de domínios "Função"
                                          É a detentora de todos os direitos e deveres da utilização da marca
010 – 011    9(002)   Bandeira            estampada no cartão, inclusive as bandeiras pertencentes aos emis-       0
                                          sores. Ver tabela de domínios "Bandeira".
                                          É a soma da quantidade de cartões emitidos (estoque), ativados ou
                      Quantidade de       não, apurada no final do trimestre de referência. Os cartões emiti-
012 – 020    9(009)                                                                                                0
                      cartões emitidos    dos e que tenham sido objeto de cancelamento não deverão integrar
                                          esta estatística
                                          É a quantidade de cartões ativos no final de cada trimestre (esto-
                                          que). Deverão ser considerados como ativos todos os cartões por
                      Quantidade de
021 – 029    9(009)                       intermédio dos quais tenha sido efetuada pelo menos uma transa-          0
                      cartões ativos
                                          ção no período que abrange os doze meses anteriores ao último dia
                                          do trimestre de referência.
                                          É a soma do valor das operações nacionais, líquidas de IOF, reali-
                      Montante finan-     zadas com cartões de pagamento emitidos pela instituição. Deve
030 – 044    9(015)   ceiro das transa-   ser considerado o valor total das compras, independentemente do          2
                      ções nacionais      número de parcelas que o portador do cartão escolha para liquidar
                                          a obrigação (em Reais).
                                          É a soma do valor das operações internacionais, líquidas de IOF,
                      Montante finan-
                                          realizadas com cartões de pagamento emitidos pela instituição.
                      ceiro das transa-
045 – 059    9(015)                       Deve ser considerado o valor total das compras, independente-            2
                      ções internacio-
                                          mente do número de parcelas que o portador do cartão escolha para
                      nais
                                          liquidar a obrigação (em Reais).
                                          É a contagem das operações nacionais realizadas com cartões de
                      Quantidade de
                                          pagamento emitidos pela instituição. As operações realizadas para
060 – 071    9(012)   transações nacio-                                                                            0
                                          liquidação de forma parcelada deverão ser consideradas como uma
                      nais
                                          única transação, e não pelo número de parcelas.
                                          É a contagem das operações internacionais, realizadas com cartões
                      Quantidade de
                                          de pagamento emitidos pela instituição. As operações realizadas
072 – 083    9(012)   transações inter-                                                                            0
                                          para liquidação de forma parcelada deverão ser consideradas como
                      nacionais
                                          uma única transação, e não pelo número de parcelas.




                                                                                                                       10

## Page 11

                                                Registro tipo FILLER
                        Conteúdo do                                                                          Número
Posição     Picture                      Especificação do conteúdo
                          campo                                                                              decimais
                                       Soma do valor financiado no rotativo quando do vencimento das
                      Valor financiado faturas no trimestre de referência. É o valor total das compras me-
084 – 098    9(015)                                                                                               2
                      no rotativo      nos o valor pago das faturas, desconsiderando-se a rolagem da dí-
                                       vida, expresso em Reais.



2.5   Arquivo CONTATOS.TXT:

Conteúdo: Informações cadastrais do diretor responsável pela área onde está alocado o portfolio de
cartões de pagamento, de dois técnicos designados como responsáveis pela elaboração e envio das
informações, bem como o fornecimento um endereço eletrônico institucional para contatos relaciona-
dos à prestação das informações dos cartões de pagamento.

                                               Registro tipo HEADER
                       Conteúdo do
Posição     Picture                    Especificação do conteúdo
                          campo
 001– 008 X(008) Nome do arquivo 'CONTATOS'
009 – 016 9(008) Data                  Data de geração do arquivo (AAAAMMDD)
                                       ISPB ou os 8 (oito) primeiros dígitos do CNPJ da instituição (ou da instituição
017 – 024 9(008) IF
                                       líder de conglomerado)(1)
                     Quantidade de
025 – 032 9(008)                       Quantidade de registros, excluindo-se a linha de cabeçalho
                     registros
(1) No caso de conglomerados financeiros, deverão ser identificadas as instituições financeiras participantes do conglo-
merado, somando-se suas informações, às estatísticas do conglomerado.

                                                Registro tipo FILLER
                       Conteúdo do                                                                           Número
Posição     Picture                      Especificação do conteúdo
                           campo                                                                             Decimais
001– 004    9(004)    Ano                  Ano de referência da informação.                                      0
005 – 005   9(001)    Trimestre            Trimestre de referência da informação.                                0
006 – 006   X(001)    Tipo de contato      Diretor, técnico responsável ou e-mail institucional.(1)
                                           Nome do contato - diretor responsável pela área de cartões ou téc-
007 – 056 X(050) Nome
                                           nico responsável pelo envio das informações(2)
                                           Cargo ocupado pelo técnico responsável. Quando se tratar das in-
057 – 106 X(050) Cargo                     formações do diretor utilizar a expressão "Diretor responsável pela
                                           área de cartões"(2)
                                           Número do telefone do diretor ou técnico, com o código de área e
107 – 156 X(050) Número telefone
                                           com o ramal, se for o caso.(2)
                                           Endereço eletrônico corporativo do diretor ou do técnico respon-
157 – 206 X(050) E-mail
                                           sável da instituição e ainda o endereço institucional.
(1) Utilizar os códigos: "D" para o diretor de SPB, "T" para os técnicos responsáveis e "I" para institucional.
(2) Deixar em branco quando se tratar do e-mail institucional.
Obs. Além do diretor de SPB, deverão ser informados dois técnicos responsáveis pelas informações e um e-mail
institucional.

Orientações para preenchimento dos campos dos registros tipo FILLER:

[Nome] – este campo deverá ser preenchido da esquerda para a direita, completando-se as posições
restantes com espaços. Utilizar iniciais no formato maiúsculo.



                                                                                                                      11

## Page 12

[Cargo] – este campo deverá ser preenchido da esquerda para a direita, completando-se as posições
restantes com espaços. Utilizar iniciais no formato maiúsculo.
[Número telefone] – este campo deverá ser preenchido da esquerda para a direita, completando-se
as posições restantes com espaços.
[E-mail] – este campo deverá ser preenchido da esquerda para a direita, completando-se as posições
restantes com espaços. Utilizar caracteres no formato minúsculo.


2.6   Arquivo DATABASE.TXT:

Conteúdo: Arquivo contendo a data-base a que as informações dos demais arquivos se referem. O
arquivo não contém registros do tipo “filler”. Há apenas um registro do tipo “header”.

                                             Registro tipo HEADER
                        Conteúdo do
 Posição     Picture                   Especificação do conteúdo
                            campo
 001– 008    X(008)    Nome do arquivo 'DATABASE'
 009 – 016   9(008)    Data            Data de geração do arquivo (AAAAMMDD).
                                       Código composto pelo ISPB ou pelos8 (oito) primeiros algarismos do CNPJ da
 017 – 024    9(008)   Emissor
                                       entidade ou instituição financeira que atua como emissor.
                                       Data-base dos arquivos enviados (AAAAMM), correspondendo ao último mês
                                       do trimestre de referência. Por exemplo, a data-base do quarto trimestre de
 025 – 030    9(006)   Data-base       2018 é 201812, a do primeiro trimestre de 2019 é 201903, a do segundo tri-
                                       mestre de 2019 é 201906, a do terceiro trimestre de 2019 é 201909 e assim por
                                       diante.


Caso a data-base informada não esteja como especificado, o erro apresentado no CRD (veja seção 3)
será “Rejeitado pelo CRD – O documento não pode ser recebido pois não consta na lista de esperados”.




                                                                                                                 12

## Page 13

3   Orientações para envio das informações trimestrais, referentes aos cartões de pagamento

        No processo de envio das informações referentes aos cartões de pagamento deverão ser obser-
vados os seguintes procedimentos:
(1)     O responsável pela elaboração das informações da instituição financeira ou do conglomerado
deverá compactar os arquivos EMISSOR.TXT; CONCEMIS.TXT; LUCREMIS.TXT;
PORTADOR.TXT, CONTATOS.TXT e DATABASE.TXT na raiz de um arquivo denominado
BACEN.ZIP. O arquivo ZIP não deve conter qualquer outro arquivo além desses e os arquivos não
devem ser compactados em um diretório ou pasta (ver figura abaixo). Se os arquivos não estiverem na
raiz do arquivo .zip, algum arquivo não estiver presente no arquivo ou o nome de algum arquivo não
for exatamente como especificado, o STA retornará um erro indicando que a lista de arquivos no .zip
não é a esperada. Outros erros comuns são acrescentar um espaço entre a extensão do arquivo e o nome
ou não exibir a extensão dos arquivos em computadores Windows, de forma que o nome do arquivo
torna-se <NOME DO ARQUIVO>.TXT.TXT.




(2)O formato (ou codificação) dos arquivos texto (.TXT) deve ser ISO 8859-1. Arquivos enviados com
codificação diferente da especificada não são lidos corretamente e ocasionam erros indicando que data-
base ou ISPB diferentes dos informados estão presentes no arquivo DATABASE.TXT ou que há linhas
com número de caracteres diferente do informado ou arquivos com número de linhas diferente do
informado.

(3)    Nas situações mencionadas acima (problemas nos arquivos e não propriamente no conteúdo
dos arquivos), o status do envio no STA será “arquivo rejeitado”. Nesse caso, é necessário verificar a
razão do problema no CRD (https://www3.bcb.gov.br/crd), no menu Documentos > Processamento,
informando no campo “Protocolo de recebimento” o protocolo do envio no STA.

(4)    Caso o arquivo agregue informações de conglomerado financeiro, o campo destinado à identi-
ficação da instituição financeira na linha de cabeçalho dos cinco arquivos deve ser preenchido com o
código ISPB da instituição líder do conglomerado, pois somente ela está autorizada a enviá-los.

(5)     Enviar o arquivo BACEN.zip por intermédio do aplicativo STA, conforme instruções
disponíveis            no            site         do            BCB             na          internet
(https://www.bcb.gov.br/acessoinformacao/sistematransferenciaarquivos), documento 6308 – Relató-
rio de Cartões de Pagamento – Emissores (ASPB008). A verificação da instituição que originou o
arquivo far-se-á pela identificação do operador que efetuou o login no aplicativo, de modo que este
deve estar cadastrado em nome da instituição identificada no cabeçalho dos arquivos.




                                                                                                   13

## Page 14

(6)    O recebimento do protocolo de envio pelo STA assegura apenas a recepção do arquivo, sem
contudo garantir o seu processamento. Esse protocolo não serve, portanto, como comprovante da re-
messa.

(7)     No recebimento do arquivo no ambiente de TI do Banco Central, serão executadas as rotinas
de validação das informações, quando os arquivos serão criticados segundo os parâmetros definidos
(leiaute, existência de chave repetida, erro nos arquivos enviados, formatação dos dados, etc).

(8)     Após a validação pelo Banco Central, que pode levar de alguns minutos a algumas horas, será
gerado um arquivo-resposta (também denominado ASPB008) contendo as informações referentes ao
resultado da validação e processamento dos arquivos. O status do envio no STA será “arquivo aceito”
se a validação for bem-sucedida e “arquivo rejeitado” se a validação for malsucedida.

(9)    O operador da instituição deverá receber o arquivo ASPB008 de resposta, selecionando o res-
pectivo protocolo e clicando no link “Receber”.

(10) Caso o conteúdo desse arquivo indique que o processamento do arquivo ASPB008 foi execu-
tado com sucesso, os dados serão carregados nos servidores do Banco Central e as informações serão
consideradas como recebidas.

(11) Se o arquivo-resposta indicar a ocorrência de falha no processamento dos dados, será gerado
um relatório de erros e as informações serão consideradas como não recebidas pelo Banco Central.
Nesse caso, a instituição deverá corrigir o arquivo BACEN.ZIP e encaminhá-lo novamente, repetindo
esse procedimento até receber a confirmação da inexistência de erros no processo de validação. Atentar
para o fato de que o arquivo BACEN.ZIP deverá conter os seis arquivos compactados internamente
em todas as remessas. Trimestres e anos informados de forma incorreta não geram erro na validação
de envio do arquivo. Esses erros são identificados posteriormente, gerando a necessidade de reenvio
dos trimestres afetados. Por exemplo, se ao invés de enviar dados de 2018/1 um participante enviar
incorretamente dados de 2017/1, enviados um ano antes e já validados, os dados de 2017/1 serão
sobrescritos e ele precisará reenviar os dados de 2017/1 e 2018/1.

3.1   Orientações para envio de arquivos com retificação das informações trimestrais sobre car-
      tões de pagamento

     Caso o emissor necessite alterar informações já encaminhadas, ele deverá corrigir os dados na
cópia do arquivo BACEN.zip já encaminhado ao Banco Central, alterar a data dos cabeçalhos de cada
arquivo .txt, e reencaminhar o arquivo BACEN.zip corrigido por meio do Sistema de Transferência de
Arquivos – STA. Atentar para o fato de que o arquivo BACEN.ZIP deverá conter os seis arquivos
compactados internamente em todas as remessas, incluindo os arquivos que não sofreram alteração.
Paralelamente, o emissor deverá encaminhar e-mail à caixa corporativa cartoes.deban@bcb.gov.br,
informando sobre a remessa, os dados que foram corrigidos, o motivo da correção e o número de
protocolo da remessa. Não deve ser utilizado o BcCorreio. Caso os dados sejam referentes a alguma
data-base anterior a 31/12/2018, o status inicial do documento no STA será “arquivo rejeitado”, mas
após a comunicação ao BCB, o documento será reprocessado e, caso não sejam encontrados erros, o
status será alterado para “arquivo aceito”.

     Especial atenção deve ser dedicada aos casos em que se está alterando dimensões de determinado
registro. Nesse caso, além do novo registro com as dimensões e fatos corrigidos, o registro com as
dimensões enviadas incorretamente deve ser enviado com os fatos zerados. Caso contrário os dois



                                                                                                   14

## Page 15

registros continuarão válidos. Por exemplo, foi enviado incorretamente o registro abaixo, em que a
modalidade do cartão reportada é “H” quando deveria ser “P”.

                                                                         Mon-        Montante     Quanti-
                                                                         tante fi-   financeiro   dade de   Quanti-       Valor
                        Moda-                       Quanti-    Quanti-   nanceiro    das tran-    transa-   dade de       finan-
                        lidade                      dade de    dade de   das tran-   sações in-   ções      transa-       ciado
       Tri-      Pro-   do car-      Fun-   Ban-    cartões    cartões   sações      ternacio-    nacio-    ções inter-   no ro-
Ano    mestre    duto   tão          ção    deira   emitidos   ativos    nacionais   nais         nais      nacionais     tativo
2018   4         20     H            D      99      145        144       124555      2345         245       134           14455


Para corrigir essa informação, é necessário enviar os seguintes dois registros:

                                                                         Mon-        Montante     Quanti-
                                                                         tante fi-   financeiro   dade de   Quanti-       Valor
                        Moda-                       Quanti-    Quanti-   nanceiro    das tran-    transa-   dade de       finan-
                        lidade                      dade de    dade de   das tran-   sações in-   ções      transa-       ciado
       Tri-      Pro-   do car-      Fun-   Ban-    cartões    cartões   sações      ternacio-    nacio-    ções inter-   no ro-
Ano    mestre    duto   tão          ção    deira   emitidos   ativos    nacionais   nais         nais      nacionais     tativo
2018   4         20     H            D      99      0          0         0           0            0         0             0
2018   4         20     P            D      99      145        144       124555      2345         245       134           14455


     A correção de dados já ratificados ou retificados na rotina de análise da consistência das infor-
mações somente poderá ser efetuada mediante autorização do Bacen, que deve ser solicitada através
do endereço de e-mail cartoes.deban@bcb.gov.br.

3.2    Erros mais frequentes e como resolvê-los

 Mensagem de erro                      Causas mais prováveis                     Como corrigir o problema
 “VCRD0029 – Não foi encon-            1) A data-base informada não é março,     1) Corrigir a data-base informada no ar-
 trado nenhum leiaute de entrada       junho, setembro ou dezembro               quivo DATABASE.TXT conforme especi-
 válido para o documento na data-      (20xx03, 20xx06, 20xx09 e 20xx12 no       ficação da seção 2.6 deste documento;
 base e formato de envio especifi-     arquivo DATABASE.TXT);                    2) Entrar em contato com os responsáveis
 cados.”                               2) A data base é anterior a 201812;       pelo documento 6308 através do e-mail
                                                                                 cartoes.deban@bcb.gov.br;
 “VCRD5001 – O arquivo com-            1) O arquivo BACEN.ZIP não contém         1) Criar e acrescentar ao BACEN.ZIP o ar-
 pactado enviado deve conter da-       um arquivo DATABASE.TXT;                  quivo DATABASE.TXT, especificado na
 tabase.txt      no      formato:      2)     O      nome      do     arquivo    seção 2.6;
 'DATABASE' + aaaammdd +               DATABASE.TXT está incorreto. Por          2) Certificar-se de que o nome do arquivo
 99999999 + aaaamm, onde               exemplo, há espaço(s) antes ou depois     é de fato DATABASE.TXT;
 aaaammdd é o dia do envio do          do “.”, como em DATABASE . TXT            3) Compactar os arquivos texto na raiz do
 arquivo, 99999999 é o CNPJ da         ou o nome do arquivo foi alterado no      arquivo BACEN.ZIP e não em uma pasta
 instituição prestadora da infor-      Windows para DATABASE.TXT,                ou diretório.
 mação, aaaamm é a data-base da        mas sem que a extensão fosse exibida,     4) Certificar-se de que a codificação dos ar-
 informação.”                          fazendo com que seu nome final seja       quivos texto é a ISO 8859-1.
                                       DATABASE.TXT.TXT.
                                       3) Os arquivos estão compactados em
                                       uma pasta e não na raiz do arquivo
                                       .zip;
                                       4) A codificação do arquivo texto é di-
                                       ferente da ISO 8859-1;
 “VCRD3001 – O documento               1) A data-base informada não é março,     1) Corrigir a data-base informada no ar-
 não pode ser recebido pois não        junho, setembro ou dezembro               quivo DATABASE.TXT conforme especi-
 consta na lista de esperados.”        (20xx03, 20xx06, 20xx09 e 20xx12 no       ficação da seção 2.6 deste documento;
                                       arquivo DATABASE.TXT);                    2) Entrar em contato com os responsáveis
                                       2) A data base é anterior a 201812;       pelo documento 6308 através do e-mail
                                       3) A instituição não é uma instituição    cartoes.deban@bcb.gov.br;
                                       autorizada a funcionar pelo BCB;


                                                                                                                               15

## Page 16

                                     4) A instituição é autorizada a funcio-   3) NÃO enviar o documento 6308; NÃO é
                                     nar pelo BCB, mas ainda não possui        necessário solicitar dispensa ou comunicar
                                     cadastro no Sisbacen;                     o BCB por e-mail ou por qualquer outro
                                     5) O CNPJ/ISPB informado não é o de       meio;
                                     uma instituição autorizada a funcionar    4) Realizar o cadastro no Sisbacen de
                                     pelo BCB.                                 acordo com instruções disponíveis em
                                                                               https://www.bcb.gov.br/acessoinforma-
                                                                               cao/sisbacen;
                                                                               5) O CNPJ/ISPB informado deve ser o da
                                                                               instituição autorizada a funcionar pelo
                                                                               BCB; não é possível utilizar o CNPJ/ISPB
                                                                               de outra empresa do grupo;
                                                                               6) Em qualquer outra situação, entre em
                                                                               contato através do e-mail cartoes.de-
                                                                               ban@bcb.gov.br.
“VCRD0010 – Não foi possível         1) O arquivo DATABASE.TXT não             1) Certificar-se de que o conteúdo do ar-
recuperar a data-base.”              está de acordo com a especificação da     quivo está de acordo com a especificação;
                                     seção 2.6 deste documento.                erros comuns são informar os 14 dígitos do
                                                                               CNPJ ao invés dos 8 dígitos que compõem
                                                                               o ISPB e informar a data-base em formato
                                                                               diferente de 20xx03, 20xx06, 20xx09 ou
                                                                               20xx12.
“ECAR001 – Erro: lista de ar-        1) O arquivo BACEN.ZIP não contém         1) Certificar-se de que os seis arquivos fo-
quivos dentro do zip incorreta.      todos os seis arquivos esperados;         ram incluídos no arquivo compactado
Arquivos de emissores devem          2) O nome dos arquivos estão incorre-     BACEN.ZIP;
conter os seguintes arquivos: -      tos. Por exemplo, há espaço(s) antes      2) Certificar-se de que os nomes dos seis
concemis.txt - emissor.txt - lu-     ou depois do “.”, como em                 arquivos são os nomes especificados nas
cremis.txt - portador.txt - conta-   DATABASE . TXT ou o nome do ar-           seções 2.1 a 2.6 deste documento.
tos.txt - database.txt.”             quivo foi alterado no Windows para        3) Compactar os arquivos texto na raiz do
                                     DATABASE.TXT, mas sem que a ex-           arquivo BACEN.ZIP e não em uma pasta
                                     tensão fosse exibida, fazendo com que     ou diretório.
                                     seu        nome         final      seja
                                     DATABASE.TXT.TXT.
                                     3) Os arquivos estão compactados em
                                     uma pasta e não na raiz do arquivo
                                     .zip;
Mensagens referentes a pro-          1) O número de linhas é diferente do      1) Certificar-se de que o número de linhas
blema em linhas inexistentes ou      número de linhas especificado no ca-      do arquivo corresponde ao número de li-
a quantidade de caracteres dife-     beçalho;                                  nhas declarado no cabeçalho; linhas em
rente do que foi reportado           2) A codificação do arquivo texto é di-   branco (mesmo que sem nenhum caracte-
                                     ferente da ISO 8859-1;                    res) também são contadas como linhas pre-
                                                                               sentes no arquivo e devem ser removidas;
                                                                               geralmente são acrescentadas por engano
                                                                               após a última linha com conteúdo nos ar-
                                                                               quivo;
                                                                               2) Certificar-se de que a codificação dos ar-
                                                                               quivos texto é a ISO 8859-1.




                                                                                                                          16

## Page 17

4       Descrição de exemplos

Exemplo 1: Cálculo das tarifas ao portador

        Abaixo segue um exemplo simulado, cliente por cliente, de um banco emissor para um trimes-
tre qualquer:

    Dado agregado
                                                                                                        Tarifa re-                  Ou-
                                                                      Tarifa     Anui-     Tarifa por                Tarifa por
     Fun-                                                                                               posição do                  tras
               Produto     Bandeira       Modalidade    Cliente      emissão     dade      transação                  serviços
     ção                                                                                                 plástico                 tarifas
                                                                       (R$)      (R$)         (R$)                      (R$)
                                                                                                           (R$)                    (S/N)
    Crédito    Produto A   Bandeira A        Puro        João         0,00       120,00       0,0          0,00         0,00        N
    Crédito    Produto A   Bandeira A        Puro        Maria        5,00       160,00       1,2          0,00         2,00        N
    Crédito    Produto A   Bandeira A        Puro        Joana        0,00        0,00        1,0         10,00         3,00        N
    Crédito    Produto A   Bandeira A        Puro        José         10,00      90,00        0,5          0,00         1,00        S
    Crédito    Produto A   Bandeira A        Puro       Tereza        12,00      120,00       0,0          5,00         2,00        N
    Crédito    Produto A   Bandeira A        Puro       Roberto       0,00       20,00        0,0          7,00         0,00        N


        As quatro primeiras agregações são as dimensões de análise. A quinta coluna identifica o cli-
ente e as seis colunas restantes são as variáveis de análise, as tarifas cobradas. As tarifas constantes no
exemplo acima são as tarifas efetivamente cobradas e não as tarifas que constam na tabela de preços.
Interessante notar que as isenções totais de tarifa entram com valor nulo na tabela. Não há valor
negativo na tabela. Não devem ser contabilizados ganhos com pontuação e similares.
       Ressalte-se que cada cartão emitido com incidência de cobrança da tarifa no trimestre deve ser
considerado, seja de porte do titular ou do dependente do cartão. Da mesma forma, cada função deve
ser considerada, ou seja, um mesmo cartão com duas funções deve ser considerado duas vezes.
              A tabela agregada resultante seria conforme a seguinte1:

    Dado agregado
                                                                         Anuidade         Anuidade      Anuidade          Anuidade
     Função         Produto             Bandeira       Modalidade
                                                                          média            mínima       máxima            Desv padr
     Crédito        Produto A         Bandeira A          Puro            85,00             0,00         160,00             62,53


A tarifa de anuidade média reportada nessa linha é a média simples da anuidade cobrada do por-
tador dos clientes desagregados:

                                                                     ∑𝑛𝑖=1 𝑇𝐴𝑖
                                                            ̅̅̅̅ =
                                                            𝑇𝐴
                                                                         𝑛

Em que:
̅̅̅̅: Tarifa de anuidade efetiva média;
𝑇𝐴
𝑇𝐴𝑖 : Tarifa de anuidade do i-ésimo portador no período;
𝑛: Número de portadores do cartão na desagregação em questão no período.

No exemplo acima, a tarifa média de anuidade foi resultado da operação:

                                                    120 + 160 + 0 + 90 + 120 + 20
                                             ̅̅̅̅
                                             𝑇𝐴 =                                 = 85
                                                                  6


1
 Para fins didáticos, foram apresentadas aqui apenas as estatísticas referentes à tarifa de anuidade, as estatísticas referentes
às demais tarifas devem seguir o mesmo padrão, estando localizadas nas próximas colunas à direita na tabela.


                                                                                                                                        17

## Page 18

       As estatísticas de mínimo e máximo referem-se às tarifas de anuidade mínimas e máximas
efetivamente cobradas em compras realizadas na agregação no período. O mínimo é o menor valor
observado dentre todas as observações no período analisado, incluindo as isenções de tarifa com
valor zero. O máximo é o maior valor observado dentre todas as tarifas cobradas no período analisado.
A coluna “Anuidade desv.pad” é o desvio padrão das taxas de desconto cobradas naquela desagrega-
ção específica segundo a fórmula:

                                                          𝑛
                                                     1
                                                              ̅̅̅̅)2
                                              𝜎𝑇𝐴 = √ ∑(𝑇𝐴𝑖 − 𝑇𝐴
                                                     𝑛
                                                         𝑖=1



Em que:
𝜎𝑇𝐴 : Desvio-padrão da Tarifa de anuidade no período.
̅̅̅̅: Tarifa de anuidade efetiva média ponderada pelo volume;
𝑇𝐴
𝑇𝐴𝑖 : Tarifa de anuidade da i-ésima operação da agregação no período;
𝑛: Número de portadores de cartões ativos no período.

Como exemplo para os portadores e partindo de ̅̅̅̅
                                              𝑇𝐴 igual a 85, calculado acima, teríamos:

               𝑛
                    (120 − 85)2 + (160 − 85)2 + (0 − 85)2 + (90 − 85)2 + (120 − 85)2 + (20 − 85)2
     𝜎𝑇𝐴 = √∑                                                                                     = 62,53
                                                          6
              𝑖=1




                                                                                                            18

## Page 19

Exemplo 2: Montante financiado pelo crédito rotativo

        O objetivo dessa informação é conseguir inferir o montante de compras pelo cartão que é
financiado (exceto parcelado pelo lojista). A estatística a ser informada não é referente ao estoque de
crédito rotativo do cartão, nem às novas concessões da linha de crédito vinculada ao cartão de crédito;
dado que, pela natureza rotativa do crédito, cada novo vencimento da fatura corresponderia a uma nova
concessão de crédito.
        O cálculo do montante financiado pelo crédito rotativo é o máximo entre zero e a diferença
entre as compras realizadas, cuja fatura vence no período específico, e o montante pago na fatura do
período, segundo a fórmula:

                                            𝑀𝐹𝑡 = max[𝐶𝑜𝑚𝑝𝑡 − 𝑃𝑎𝑔𝑡 ; 0]
Em que:
𝑀𝐹𝑡 : Montante financiado no t-ésimo mês, com t=1, 2, 3,..., 12;
𝐶𝑜𝑚𝑝𝑡 : Compras realizadas cuja fatura vença dentro do período de referência t;
𝑃𝑎𝑔𝑡 : Montante pago das faturas vencidas dentro do período de referência t.

       Exemplificando, supondo uma taxa de juros de 10% ao mês no crédito rotativo, se tivermos o
seguinte fluxo de compras, fatura e pagamento:

                               Dados desagregados

                               Data         Evento                                Valor
                               02/jan       Compra - Fatura Jan                    50,00
                               10/jan       Compra - Fatura Jan                    20,00
                               25/jan       Compra - Fatura Jan                    70,00

                               01/fev       Compra - Fatura Fev                    50,00

                               05/fev       Total Fatura Jan                      140 00
                               05/fev       Pagto parcial -Fatura Jan              50,00

                               15/fev       Compra - Fatura Fev                    20,00
                               24/fev       Compra - Fatura Fev                    15,00

                               05/mar       Total Fatura Fev                      184 00
                               05/mar       Pagto parcial -Fatura Fev              50,00

                               06/mar       Compra- Fatura Mar                     30,00
                               15/mar       Compra- Fatura Mar                    150,00
                               20/mar       Compra- Fatura Mar                     15 00

                               05/abr       Total Fatura Mar                      342,40
                               05/abr       Pagto parcial- Fatura Mar             200,00

        As compras em vermelho venceriam no dia 5 de fevereiro, as compras em azul no dia 5 de
março e as compras em verde no dia 5 de abril. Note que, embora a compra do dia 1º de fevereiro tenha
sido realizada antes do vencimento da fatura do dia 5 de fevereiro, como será faturada apenas após
esse dia, ela entra no cálculo da fatura vincenda no dia 5 de março.
        Para as compras realizadas no mês de janeiro, o cálculo seria:



                                                                                                    19

## Page 20

                               𝑀𝐹𝑗𝑎𝑛 = max[(50 + 20 + 70) − 50; 0] = 90


 Para o mês de fevereiro:
                               𝑀𝐹𝑓𝑒𝑣 = max[(50 + 20 + 15) − 50; 0] = 35


        Note que a fatura referente às compras do mês de fevereiro não contém apenas as compras
realizadas neste mês, mas também o estoque da dívida e os juros do portador do cartão, pois, assumindo
a taxa de juros de 10% ao ano, a fatura resulta da soma das compras, mais o estoque da dívida mais os
juros conforme a fórmula abaixo:

                               𝐹𝑎𝑡𝑓𝑒𝑣 = [50 + 20 + 15 + (90 × 1,1)] = 184

 No mês de março, o montante financiado sairia da diferença:

                              𝑀𝐹𝑚𝑎𝑟 = max[(30 + 150 + 15) − 200; 0] = 0


       Note que, como a diferença foi negativa e os valores a serem informados devem ser positivos
ou zero, o total financiado em março seria zero.
       A soma do total financiado no trimestre sairia da soma do total financiado mês a mês, ou seja:

                                     𝑀𝐹1°𝑡𝑟𝑖𝑚 = 90 + 35 + 0 = 125

       A tabela agregada informada seria:

                                                Montante financiado
                                 Data
                                                pelo crédito rotativo
                                 Janeiro                90,00
                                 Fevereiro              35,00
                                 Março                   0,00
                                 Trimestre             125,00




                                                                                                   20

## Page 21

5     Metodologia utilizada para rateio dos pontos e dos custos no âmbito dos programas de recom-
      pensa
5.1    Estoque de pontos acumulados nas contas dos portadores:
        A informação desse campo refere-se ao estoque de pontos acumulados nas contas dos portadores
de cartões de crédito até o final do trimestre de referência. Devem ser considerados os pontos creditados
em virtude dos pagamentos das faturas pelos portadores que aderiram aos programas de recompensa,
bem como aqueles provenientes de ações de marketing junto aos portadores de cartões que resultam em
crédito de pontos nas suas contas.
        Os programas de recompensas que não têm o modelo de acúmulo de pontos, porém o uso do
cartão de crédito gera determinados benefícios financeiros que são transferidos diretamente ao portador
(cash back, por exemplo), devem ser contabilizados no campo “Custos com Programas de fideli-
dade/Recompensa de terceiros e de retenção de clientes”, do arquivo LUCREMIS.TXT, pelo montante
(em reais) transferido aos portadores.
       O valor informado nesse campo deve corresponder ao resultado da soma da “Quantidade de
pontos adquiridos no âmbito dos programas de recompensa do emissor” (no decorrer do trimestre de
referência) e do “Estoque de pontos acumulados nas contas dos portadores” (no trimestre anterior), de-
duzindo-se a “Quantidade de pontos convertidos (transferidos) para os Programas de fidelidade/Recom-
pensa de terceiros” (no decorrer do trimestre de referência) e a “Quantidade de pontos expirados” (no
decorrer do trimestre de referência).
       No cálculo de cada um dos termos utilizados nessa operação, os emissores que consolidam o
estoque de pontos dos programas de recompensa por “conta” (CPF-MF), sem possibilidade de discrimi-
nação da informação por Bandeira/Produto/Modalidade do cartão, devem utilizar critério de rateio es-
pecífico, que será detalhado em seguida.
1) Para cada combinação Bandeira/Produto/Modalidade, converter o valor das transações (nacionais e
internacionais) com cartões de crédito para dólar (USD x somatório dos saldos diários das faturas fe-
chadas), utilizando a cotação dessa moeda na data de corte das faturas para cálculo dos pontos;
2) Multiplicar os valores obtidos no item anterior pelo respectivo fator de conversão (pontos por USD)
estabelecido no âmbito do programas de recompensa do emissor para cada combinação Bandeira/Pro-
duto. Utilizar o fator de conversão básico dos programas de recompensa de cada combinação Ban-
deira/Produto (fator de conversão médio, caso haja diferenciação no mesmo);
3) Somar os produtos obtidos no item anterior para cada combinação Bandeira/Produto/Modalidade e
calcular a proporção de cada combinação em relação ao resultado da soma dos produtos (fração de
rateio);
4) Distribuir o estoque de pontos existente (real) entre os grupos definidos pelas combinações Ban-
deira/Produto/Modalidade, multiplicando-o pela respectiva proporção calculada no item anterior (ra-
teio).
5.2    Quantidade de pontos adquiridos no âmbito dos programas de recompensa do emissor
       A informação desse campo refere-se ao somatório da quantidade de pontos creditados nas contas
dos portadores de cartões de crédito no decorrer do trimestre de referência. Devem ser considerados os
pontos creditados em virtude dos pagamentos das faturas pelos portadores que aderiram aos programas
de recompensa, bem como aqueles provenientes de ações de marketing junto aos portadores de cartões
que resultam em crédito de pontos nas suas contas.

## Page 22

        Os emissores que consolidam o estoque de pontos dos programas de recompensa por “conta”
(CPF-MF), sem possibilidade de discriminação da informação por Bandeira/Produto/Modalidade do
cartão, devem adotar o seguinte critério de rateio:
        Para alocar a quantidade total de pontos creditados nas “contas” dos portadores de cartões de
crédito (quantidade real de pontos) no decorrer do trimestre de referência, considerando a desagregação
por Bandeira/Produto/Modalidade, deve ser utilizada a seguinte metodologia:
1) Para cada combinação Bandeira/Produto/Modalidade, converter o valor das transações (nacionais e
internacionais) com cartões de crédito no trimestre de referência para dólar (USD x somatório dos saldos
diários das faturas fechadas), utilizando a cotação dessa moeda na data de corte das faturas para cálculo
dos pontos;
3) Multiplicar os valores obtidos no item anterior pelo respectivo fator de conversão (pontos por USD)
estabelecido no âmbito dos programas de recompensa do emissor para cada combinação Bandeira/Pro-
duto. Utilizar o fator de conversão básico dos programas de recompensa de cada combinação Ban-
deira/Produto (fator de conversão médio, caso haja diferenciação no mesmo);
4) Somar os produtos obtidos no item anterior para cada combinação Bandeira/Produto/Modalidade e
calcular a proporção de cada combinação em relação ao resultado da soma dos produtos (fração de
rateio);
5) Distribuir a quantidade de pontos creditados nas contas dos portadores no decorrer do trimestre de
referência (real) entre os grupos definidos pelas combinações Bandeira/Produto/Modalidade multipli-
cando-o pela respectiva razão calculada no item anterior (rateio).
5.3   Quantidade de pontos convertidos (transferidos)
       A informação desse campo refere-se ao somatório da quantidade de pontos transferidos das con-
tas dos portadores de cartões de crédito para os Programas de fidelidade/Recompensa de terceiros no
decorrer do trimestre de referência.
        Os emissores que consolidam o estoque de pontos dos programas de recompensa por “conta”
(CPF-MF), sem possibilidade de discriminação da informação por Bandeira/Produto/Modalidade do
cartão, devem observar a mesma metodologia (critério de rateio) utilizada para distribuição do quanti-
tativo de pontos informado no campo “Quantidade de pontos adquiridos no âmbito dos programas de
recompensa” do emissor no trimestre.
5.4   Quantidade de pontos expirados:
       A informação desse campo refere-se ao somatório da quantidade de pontos expirados, e deduzi-
dos das “contas” dos portadores de cartões de crédito, no âmbito dos programas recompensa do emissor.
        Os emissores que consolidam o estoque de pontos dos programas de recompensa por “conta”
(CPF-MF), sem possibilidade de discriminação da informação por Bandeira/Produto/Modalidade do
cartão, devem observar a mesma metodologia (critério de rateio) utilizada para distribuição do quanti-
tativo de pontos informado no campo “Quantidade de pontos adquiridos no âmbito dos programas de
recompensa” do emissor no trimestre.
5.5   Gasto efetivo do emissor com programas de fidelidade e de recompensa:
        Nesse campo deve ser informado o valor total gasto pelo emissor no trimestre de referência (em
Reais), referente aos pagamentos efetuados aos parceiros de recompensas, em virtude da aquisição de
bens ou utilização de serviços pelos portadores de cartões de crédito, no âmbito dos Programas de fide-
lidade/Recompensa de terceiros.
                                                                                                       2

## Page 23

        As informações relativas aos gastos efetivos do emissor no trimestre, pela aquisição de bens ou
serviços no âmbito dos programas de recompensa poderão ser obtidas por meio de dados contábeis
(notas fiscais pagas aos parceiros dos programas de recompensas).
       Os montantes transferidos no âmbito dos programas que não geram estoque de pontos, pois a
quantidade total de pontos gerados são resgatados/transferidos para os respectivos programas de fideli-
dade/recompensa de terceiros, devem ser contabilizados nesse campo.
        Tendo em conta a necessidade de desagregação dessa informação por Bandeira/Produto/Moda-
lidade do cartão, ao montante transferido para os Programas de fidelidade/Recompensa de terceiros deve
ser aplicada a mesma metodologia (critério de rateio) utilizada para distribuição do quantitativo de pon-
tos informado no campo “Quantidade de pontos adquiridos no âmbito dos programas de recompensa”
do emissor no trimestre.




                                                                                                       3

## Page 24

6   Perguntas frequentes

1 – Devo informar os valores referentes a que tipos de cartões?

Resposta: As instituições líderes de conglomerado financeiro deverão prestar informações referentes a
cartão de pagamento com função crédito, débito ou pré-pago, de bandeira própria ou de alguma socie-
dade de cartão de pagamento, ou do tipo híbrido ou co-branded. Cartão híbrido é aquele emitido com
função crédito e em parceria com comerciante. Ao portador desse cartão é concedido um limite de cré-
dito pelo banco emissor da bandeira, que pode ser utilizado em quaisquer estabelecimentos credenciados
para aceitar essa bandeira, e um limite de crédito concedido pelo estabelecimento parceiro, que pode ser
utilizado apenas nos estabelecimentos do parceiro. Cartão co-branded é um cartão de crédito emitido
em parceria com uma empresa, com objetivo de fidelizar o portador por intermédio da sua afinidade
com a marca parceira.
       Não devem ser considerados os cartões do tipo private label (cartão de loja), gift cards, cartões
destinados para o pagamento de serviços públicos específicos, tais como transporte público e telefonia
pública ou cartões oferecidos no âmbito de programa destinado a conceder benefícios a pessoas naturais
em função de relações de trabalho, de prestação de serviços ou similares, instituído por lei ou por ato do
Poder Executivo federal, estadual ou municipal, etc. Resumindo, apenas os cartões de crédito, de débito
e pré-pagos aceitos de modo universal serão considerados.

2 – Sou instituição líder de conglomerado financeiro. Devo prestar informações apenas dos cartões por
mim emitidos ou de todos os emissores pertencentes ao conglomerado?

Resposta: As instituições líderes de conglomerado financeiro deverão prestar informações referentes a
todos os emissores pertencentes ao conglomerado. Em relação à construção da série de tempo, a insti-
tuição líder do conglomerado deverá incluir em seus quantitativos os dados históricos relativos a todas
as instituições que, no momento do envio das informações, pertencem ao conglomerado. Assim, mesmo
que a instituição “A” tenha passado a integrar o conglomerado apenas em 2002, a instituição líder do
conglomerado deverá acrescer a suas informações os dados de “A” a partir do primeiro trimestre de
1999. No caso em que uma instituição “B” deixou de fazer parte do conglomerado, por ter sido vendida
a outro conglomerado, em 2003, por exemplo, a instituição líder não informará dados referentes da
instituição “B”, mesmo nos anos (1999 a 2002) em que a instituição “B” pertencia ao conglomerado. Se
uma instituição “C”, pertencente ao conglomerado, deixou de existir por fusão ou incorporação, em
2002, por exemplo, a instituição líder do conglomerado deverá incluir em seus dados históricos os dados
da instituição “C”.

3 - Na informação “Anuidade”, como devo considerar as anuidades pagas de forma parcelada?

Resposta: A informação “Anuidade” deverá ser prestada pelas estatísticas (mínimo, média, máximo e
desvio-padrão) do valor integral das anuidades cobradas dos portadores, independentemente do seu re-
cebimento e da forma de pagamento. Como referência temporal, deverá ser considerado o mês de ven-
cimento da primeira parcela. Isto é, se você parcelou em dez vezes uma anuidade de R$100 reais cuja
primeira parcela seria devida no mês de agosto, considere a anuidade de R$100 no mês de agosto.

4 - Deve ser informada a tarifa recebida do portador referente ao IOF, por exemplo, sobre transações
com cartão de crédito no exterior?


                                                                                                        4

## Page 25

Resposta: Não. As tarifas informadas são as que o banco emissor, em benefício próprio, cobra do por-
tador.

5 - Como devo prestar a informação “Tarifa de reposição do plástico” para os cartões múltiplos (mesmo
plástico que congrega a função crédito, débito, saque, etc)?

Resposta: Essa informação deverá ser prestada pela média das tarifas cobradas pela reposição do plástico
(preços de tabela praticados pelo emissor), levando-se em consideração, inclusive, os cartões múltiplos.
Desse modo, caso o banco seja emissor de cartões com função débito, função crédito e múltiplo, a “Ta-
rifa de reposição do plástico” informada, por exemplo, para a função crédito, será a média simples entre
a tarifa do plástico com função crédito e a tarifa do plástico com múltiplas funções. O mesmo procedi-
mento deverá ser adotado para o cartão com função débito.

6 - Nos cartões múltiplos, devo considerar o valor cobrado pelos saques em conta-corrente, na informa-
ção “Tarifa por transação”?

Resposta: Não. O valor informado no item “Tarifa por transação” deve referir-se tão somente às tarifas
cobradas em razão da utilização da função débito ou da função crédito. Quaisquer outras tarifas não
relacionadas a essas funções devem ser desconsideradas.

7 – As receitas e os custos inerentes ao negócio “cartões de pagamentos” impactam a rentabilidade de
outros segmentos no banco? Como devo prestar as informações desses componentes?

Resposta: Sobre as receitas e os custos inerentes ao negócio “cartões de pagamento” e que impactam a
rentabilidade de outros segmentos deve ser aplicado critério próprio de rateio, de forma que melhor
evidencie a parcela atribuída ao negócio objeto da consulta. O emissor deverá viabilizar a reprodução
do critério de rateio adotado, caso solicitado pelo BCB. Ou seja, o que se quer são os custos e a rentabi-
lidade referentes ao negócio cartões de pagamentos. Sempre que não houver uma separação clara entre,
por exemplo, os custos, o banco emissor deve utilizar algum critério de rateio.

8 – Qual deve ser o procedimento para prestar informação da quantidade de cartões emitidos no decorrer
do período?

Resposta: Para cada trimestre do período considerado, deverá ser informado o estoque final (EF(t+1)) da
quantidade de cartões emitidos, ativados ou não, até o último dia desse trimestre, devendo somar ao
estoque inicial (EI) os cartões emitidos e subtrair os cartões cancelados nesse trimestre, independente-
mente do motivo.

                     𝐸𝐹(𝑡+1) = 𝐸𝐼(𝑡) + 𝑒𝑚𝑖𝑡𝑖𝑑𝑜𝑠 𝑛𝑜 𝑡𝑟𝑖𝑚𝑒𝑠𝑡𝑟𝑒 − 𝑐𝑎𝑛𝑐𝑒𝑙𝑎𝑑𝑜𝑠 𝑛𝑜 𝑡𝑟𝑖𝑚𝑒𝑠𝑡𝑟𝑒

9 – Qual deve ser o procedimento para prestar informação da quantidade de cartões ativos no decorrer
do período?

Resposta: Para cada trimestre do período considerado, deverá ser informado o estoque final (EF(t+1)) da
quantidade de cartões ativados, até o último dia desse trimestre, devendo subtrair os cartões cancelados
ou os considerados inativos por qualquer motivo. Deverão ser considerados como ativos todos os cartões


                                                                                                        5

## Page 26

por intermédio dos quais tenha sido efetuada ao menos uma transação no período de doze meses anteri-
ores ao último dia do trimestre de referência.

                𝐸𝐹(𝑡+1) = 𝐸𝐼(𝑡) + 𝑎𝑡𝑖𝑣𝑎𝑑𝑜𝑠 𝑛𝑜 𝑡𝑟𝑖𝑚𝑒𝑠𝑡𝑟𝑒 − 𝑐𝑎𝑛𝑐𝑒𝑙𝑎𝑑𝑜𝑠 𝑜𝑢 𝑖𝑛𝑎𝑡𝑖𝑣𝑜𝑠 𝑛𝑜 𝑡𝑟𝑖𝑚𝑒𝑠𝑡𝑟𝑒


10 – Como devo proceder para prestar as informações de quantidade e valor das transações com cartões
de pagamento, nos casos em que o portador opte por liquidar a obrigação de forma parcelada (pelo lojista
ou pelo emissor)?

Resposta: As informações de quantidade e valor das transações com cartões de pagamento, a serem
liquidadas de forma parcelada (parcelamento do lojista ou do emissor, não se incluindo aqui o crédito
rotativo) deverão ser prestadas de modo a evidenciar o valor da transação e não das parcelas. Por exem-
plo, uma compra cujo valor seja de R$600,00 para liquidação em seis parcelas, deverá ser informado
como 1 (uma) transação no valor de R$600,00 e não como 6 (seis) transações no valor de R$100,00.

11 – Como devo prestar as informações do valor financiado no crédito rotativo, nos casos de rolagem
da dívida, bem como naqueles em que o crédito concedido seja liquidado no decorrer do trimestre de
referência?

Resposta: O valor financiado no rotativo deverá ser calculado pela diferença entre o valor das compras
lançadas na fatura e o correspondente valor de pagamento dessa fatura que será utilizado para liquidar
essas compras, desconsiderado-se o valor de rolagem da dívida. Se o valor das compras em determinado
período for menor do que o valor dos pagamentos, considere que o valor financiado é igual e zero. Para
mais detalhes, ver Exemplo 2.


12 – Se cobro anuidade diferenciada para o titular do cartão e para os dependentes, como devo consi-
derá-la?

Resposta: No caso de anuidade diferenciada para o titular e para os dependentes, informar a tarifa mé-
dia simples, considerando-se todos os dependentes mais o titular.

13 – O valor da tarifa ao portador será a nominal ou a efetiva?

Resposta: A tarifa ao portador será a efetiva e não a tarifa de “tabela”, isto é, a tarifa informada deve
refletir, pela média simples, o que de fato foi cobrado dos portadores. A tarifa máxima seria igual à
nominal.

14 – Devo somar os cartões adicionais à informação de quantidade de cartões emitidos e ativos?

Resposta: Sim. Os cartões adicionais deverão ser somados à informação de quantidade de cartões emi-
tidos e ativos. Assim, a informação de quantidade referente a um cartão que tenha dois cartões adicio-
nais associados deverá ser 3 (três).

15 – Como devo preencher o campo “Modalidade do cartão” nas informações referentes a cartões de
débito?

                                                                                                            6

## Page 27

Resposta: O campo “Modalidade do cartão”, nas informações referentes a cartões de débito deverá ser
preenchido com o caractere “P” (Puro).

16 – Quem deve prestar as informações referentes aos cartões emitidos por um banco, cuja carteira foi
vendida no decorrer do período?

Resposta: As informações referentes ao período anterior à aquisição da carteira deverão ser prestadas
pelo adquirente. Caso as informações referentes ao período anterior à aquisição não a tenham sido trans-
feridas ao adquirente, este deverá providenciá-las junto ao banco que lhe vendeu a carteira. Se, por
qualquer motivo, houver recusa por parte do banco que vendeu a carteira, o Banco Central deverá ser
comunicado pelo e-mail cartoes.deban@bcb.gov.br.

17 – As informações sobre rentabilidade devem guardar correspondência com as informações contábeis?

Resposta: As informações sobre rentabilidade, constantes do Anexo I – Rentabilidade, poderão ser pres-
tadas com base nas informações contábeis pertinentes. Quaisquer critérios eventualmente adotados a
fim de adaptar as informações contábeis às solicitadas no relatório deverão ser utilizados nas futuras
remessas dessas informações.

18 – As informações de chargeback, constantes do Anexo I – Rentabilidade, deverão evidenciar os ca-
sos pendentes de análise ou aqueles já solucionados?

Resposta: O critério a ser utilizado na determinação do fato gerador dos custos com chargeback, com-
ponente do item "Custo de gerenciamento de risco” do Anexo I – Rentabilidade, é o lançamento no
extrato do portador (exclusão ou devolução do valor) ou do estabelecimento (débito do estabelecimento).
Na conclusão do processo, se for apurado que a responsabilidade pelo prejuízo não cabe ao banco emis-
sor, o valor reembolsado deverá ser lançado como receita.

19 – As informações referentes à “Provisão civil e trabalhista”, integrante do item “Outros Custos” do
Anexo I – Rentabilidade, deverão evidenciar as causas pendentes de análise ou aquelas já soluciona-
das?

Resposta: O critério a ser utilizado na determinação do fato gerador do custo com Provisões civis e tra-
balhistas, integrante do item “Outros Custos” do Anexo I – Rentabilidade, é quando da constituição da
provisão, sendo informado como receita quando da decisão favorável ao emissor.

20 – Que código identificador utilizo no cabeçalho dos arquivos?

Resposta: O código identificador do emissor, que consta da linha de cabeçalho dos arquivos “.txt”, de-
verá ser preenchido tomando-se os oito primeiros algarismos que compõem o número geral que identi-
fica o emissor no Cadastro Nacional da Pessoa Jurídica – CNPJ, da Receita Federal.




                                                                                                         7

## Page 28

7   Orientações para solicitação de dispensa de envio do documento 6308

        O art. 4º da Carta Circular nº 3.922, de 21 de dezembro de 2018, prevê que instituições autoriza-
das a funcionar pelo BCB que não participem de arranjos de pagamentos como emissoras devem solici-
tar dispensa de envio do documento 6308 (e também do 6334 caso também não sejam credenciadoras).
Para tanto, devem acessar o Sistema de Controle de Remessa de Documentos (CRD)
(https://www3.bcb.gov.br/crd), assegurando-se de que o usuário solicitando a dispensa tenha acesso à
transação SCRD002 (se necessário, verificar as informações para acesso ao Sisbacen em
https://www.bcb.gov.br/acessoinformacao/sisbacen).

       No CRD, selecionar o item de menu Documentos >> Dispensa e, então, clicar no botão “Incluir
dispensa”. A tela apresentada na Figura 1 será exibida:




Figura 1: Tela de inclusão de solicitação de dispensa no CRD


        Os campos devem ser preenchidos da seguinte maneira:
            Primeiramente, a opção “SPB” deve ser selecionada no campo “Sistema de negócio” e
              6308 no campo “Documento”.
            No campo “Entidade supervisionada”, deve ser incluída a IdBacen ou o CNPJ da insti-
              tuição solicitando a dispensa.
            No campo “Data-base início”, deve ser informada a primeira data-base para a qual se
              solicita a dispensa. Para o quarto trimestre de 2018, trimestre inicial de vigência da Carta
              Circular nº 3.922, de 21 de dezembro de 2018, deve ser informada a data-base
              31/12/2018.
            Para que a dispensa seja válida por prazo indeterminado, o campo “Data-base fim” deve
              ser deixado em branco, se não houver previsão de início da prestação de serviços de pa-
              gamento por parte da instituição em um horizonte definido.
            No campo “Motivo”, deve ser informado o motivo do pedido de dispensa. Por exemplo:
              “Pedido de dispensa conforme art. 4º da Carta Circular nº 3.922, de 21 de dezembro de
                                                                                                        8

## Page 29

              2018, já que a instituição não participa de arranjos de pagamento integrantes do SPB
              como emissora (ou credenciadora no caso do documento 6334)”.

        Após o cadastramento do pedido de dispensa para o documento 6308, deve ser incluído o pedido
de dispensa para o documento 6334, se a instituição autorizada a funcionar pelo BCB também não par-
ticipar de arranjo de pagamento como credenciadora. Instituições autorizadas a funcionar pelo BCB que
sejam apenas emissoras devem solicitar dispensa do documento 6334 e enviar os dados do documento
6308.

        Instituições autorizadas que se enquadram nas condições para o pedido de dispensa, mas ainda
não fizeram a solicitação, devem solicitar a dispensa a partir de 31/12/2018. Instituições que pediram
dispensa abarcando apenas a data-base 31/12/2018 devem solicitar a dispensa por tempo indeterminado
a partir da data-base 31/03/2019.

      Instituições não autorizadas pelo BCB, mesmo que já tenham solicitado autorização, NÃO de-
vem enviar o documento e também NÃO devem solicitar dispensa de envio.




                                                                                                    9
