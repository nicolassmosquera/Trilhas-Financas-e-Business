# Extrações prontas (MinerU, local)

Livros com fórmulas das trilhas F1 e F2, extraídos **inteiros** antes do build, para o builder não precisar extrair de novo.

- Um `<slug>.md` por livro em `Trilha-F1-.../` ou `Trilha-F2-.../`, no formato do trail-creator: front matter e `## Page N` (N = índice da página no PDF).
  `quality: unchecked`: o builder ainda roda `build.js check` e faz a amostra visual.
- **Como usar no build:** copie `<slug>.md` para `materials/extracted/` da trilha (o `source:` já aponta para `materials/raw/<arquivo>.pdf`) e registre em `materials/index.json`. Não precisa extrair de novo.
- Fila da noite de 12/12/2026 (por prioridade): matemática financeira (Treinamento e aulas), guias ITA, notas do Damodaran, Poli, PS 2025.1, Marion, Berk, TOP Derivativos, Hull, BKM, Fabozzi.
  O que não terminar retoma com `_scripts/fila_financas.sh <slugs>` (blocos já feitos são pulados).
- **Continuação automática** (`_scripts/continuar_depois.sh`): quando a fila da noite termina, roda Fabozzi workbook, McKinsey e Rosenbaum. Para parar: `pkill -f continuar_depois.sh; pkill -f fila_financas.sh; _scripts/mineru_safe_restart.sh; mineru server stop`.
- **Camada de texto para todo o resto** (`_scripts/texto_extract.py`, 286 arquivos, relatório em `texto_report.md`): todos os PDFs das quatro trilhas fora da fila do MinerU, no mesmo formato.
  Onde o MinerU extrair depois, ele sobrescreve com a versão mais fiel. Escaneado (precisa de OCR): só o research do Mercado Livre na B1.
- **Fora da fila, de propósito:** McKinsey, Rosenbaum, os dois livros do Damodaran, Gatto, Blanchard e o workbook do Fabozzi. São mais texto: o `build.js` com camada de texto resolve, só nas páginas que a ementa citar.
  Se faltar fórmula em algum, rode `fila_financas.sh <slug>` (os slugs estão em `_scripts/mineru_financas.py`).
- B1 e B2 não precisam de MinerU: camada de texto. A exceção é `20_CASO-RESEARCH_Morgan-Stanley_Mercado-Livre.pdf`, que é escaneado (OCR ou transcrição).

## `_scripts/`
- `mineru_financas.py`: extrator (blocos de 10 páginas, retomável; reinicia o servidor acima de 5 GB). Adaptado de `references-ai-course/_extracoes/_scripts/mineru_extract.py`.
- `fila_financas.sh`: fila sequencial. Rodar com `setsid nohup systemd-inhibit --what=sleep:idle ...`.
- `mineru_safe_restart.sh`: para o MinerU, mata as sobras e o sobe num scope systemd com teto de 7 GB, sem swap. Nunca use `mineru server restart`.
- `mineru_watchdog.sh "[f]ila_financas.sh"`: vigia de reserva, reinicia acima de 6 GB.
- Log: `overnight.log`. As checagens agendadas escrevem linhas `CHECK`.
