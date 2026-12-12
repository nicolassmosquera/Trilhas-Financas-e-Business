# Contrato — mudanças no harness genérico (v2 das animações)

> Escrito durante a construção do curso FIS-32 (Trilha-FIS-32), onde estas mudanças foram feitas e testadas. Os caminhos de patch citados na seção 5 se referem àquele repositório; neste branch as mudanças já estão aplicadas.


Origem: teste da aula 2 pelo criador em 2026-11-18, no app desktop. Este documento separa o que é **genérico** (vale para o `trail-creator` e qualquer curso) do que é **específico do FIS-32**. O patch aplicável está em `.builder/harness-v2.patch`. Para regenerá-lo depois de novas mudanças, use o comando da seção 6.

## 1. Problemas observados no teste

| # | Problema | Causa | Correção |
|---|---|---|---|
| 1 | O painel do navegador não apareceu, e o aluno teve que pedir | O tutor abria a página (`navigate`), mas não mostrava o painel | O tutor sempre chama `show_pane` "preview" ao abrir uma animação (§2.4) |
| 2 | Fórmulas inline como `$dq$`, `$(+a, 0)$` e `$dE_z$` apareceram com os cifrões | O renderizador do chat do app falha com `$…$` curto no meio do texto | Unicode no meio do texto; LaTeX só em bloco, em linha própria (§2.4, §2.5) |
| 3 | O aluno teve que pedir "rode devagar"; o scroll puro não mostra a animação | Uma animação que só anda com o scroll não "acontece" sozinha | Autoplay por animação, depois scroll; botão ↻ (§2.1) |
| 4 | O aluno podia rolar até as animações de confirmação antes da previsão | Todas as animações ficavam no mesmo trilho, sempre acessíveis | Bloqueio por etapa, liberado pelo tutor ou pelo marco concluído (§2.1, §2.3) |
| 5 | Animações rasas: figura pequena, setas minúsculas, rótulos encavalados, 2 por aula | O guia não tinha critério de qualidade verificável nem planejamento conjunto | Padrão de qualidade, módulo de estilo do curso, plano + piloto (§2.5, §2.6) |
| 6 | O app identificava o projeto como `trail-creator` | O curso herdou o remoto `origin` do template | Desvincular o remoto ao criar um curso (§4, recomendação) |
| 7 | Queda visível de qualidade nas unidades 13–18 | O builder pediu aos animadores para economizar tokens; eles deixaram de reler as folhas finais | Nunca pedir economia aos animadores; folha final sempre relida (§2.13) |
| 8 | **Erro tipo 1**: texto aparece antes da hora, some e volta; título novo por cima do antigo; gráfico já variando e depois retraçado; rótulo surgindo sem fade | `painel()`/`add_fixed_in_frame_mobjects`/`self.add` antes do `FadeIn`; `always_redraw` adicionado e depois `FadeIn`; troca de rótulos sem esperar a saída | Regra 16 do padrão de qualidade com os padrões de escrita; `fixar()` no kit 3D (§2.13, §2.14) |
| 9 | **Erro tipo 2**: objeto, linha tracejada ou espiras mudam de posição de repente | `tracker.set_value()` fora do `play`; `add`/`remove` de coisas visíveis; âncora 3D definida depois dos rótulos; objetos congelados durante fades | Mesma regra 16 (§2.13) |
| 10 | Dígito solto flutuando na cena 3D (unidades 3 e 16) | Texto vivo refeito por `become()` cria glifos que não ficam presos à tela | `fixar_vivo()` no kit 3D; armadilha no guia (§2.14) |
| 11 | Linhas de campo fisicamente erradas (espira gerando linhas retas paralelas) e poluídas | Linhas desenhadas "de enfeite", em feixe 3D | Linhas poucas, calculadas, num plano, só as que contam acesas (§2.13) |
| 12 | Ferramenta de verificação virou meta e piorou as animações (fades lentos forçados) | `check_motion.py` exigido com "zero alertas" | Ferramenta rebaixada a diagnóstico opcional; a regra é não cometer os erros (§2.15) |
| 13 | Máquina do criador travou / quase travou | Muitos agentes e renders ao mesmo tempo | No máximo 2 animadores, 2 processos de manim cada (§2.13) |
| 14 | Pontos fracos relatados ficavam "para revisar depois" | Rodadas de correção tratadas só como correção de erros apontados | Rodada de correção = revisão: corrige tudo o que está anotado da unidade (§2.13) |
| 15 | Unidades 1–9 voltaram com texto sobre texto e sobre setas, valor antes do rótulo, fórmula virando borrão, texto deitado em 3D, texto fora da tela, soma vetorial que não fecha, linha de campo que some, coisas saindo uma a uma | A folha de quadros só mostra o fim de cada capítulo; agentes pularam a releitura final | Auditoria automática em todo render, tira de filme obrigatória, itens 17–19 da barra de qualidade (§2.16) |
| 16 | Animações corretas, mas pobres ("muito simples, clichê, sem nada que a diferencie": unidade 4b) | A barra de qualidade só media erros; nada exigia ambição | Item 20 da barra (ambição), "momento que só o movimento mostra" obrigatório no plano e no agente, builder julga ambição nos pilotos (§2.17) |

## 2. Mudanças genéricas, arquivo por arquivo

### 2.1 `media/lib/aula.js` — o player

**Contrato de comportamento:**

- **Autoplay por animação.** Abrir uma animação faz o vídeo tocar uma vez, do início, em velocidade normal, e parar no último quadro. "Abrir" significa:
  - o `#id` da URL;
  - `viz.goTo('<id>')`;
  - `viz.play('<id>')`;
  - o ↻;
  - o clique num ponto do mini-mapa, se aquela animação ainda não tocou nesta página.
- **Durante o autoplay**, o vídeo toca nativamente e um timer de 100 ms move o scroll atrás dele. Não se usa `requestAnimationFrame`, que pausa com o painel oculto. O scroll programático não interrompe nada.
- **Tomada de controle.** Um `wheel`, `touchstart`, tecla de navegação (↑ ↓ PgUp PgDn espaço Home End) ou `pointerdown` no palco para o autoplay na hora. O scroll fica no instante em que o vídeo estava, e o aluno passa a controlar.
- **Depois do autoplay**, o scroll é o tempo, como antes. Rolar de uma animação já vista para a seguinte (desbloqueada) não dispara autoplay.
- **Botão ↻**, no canto inferior direito. Fica visível sempre que nada está tocando e reinicia o autoplay da animação que está na tela.
- **Botão ⏸/▶**, ao lado do ↻ (pedido do criador). Durante o autoplay mostra ⏸, que pausa onde está e passa o controle ao scroll. Parado, mostra ▶, que continua do instante atual até o fim; se já está no fim, recomeça. A **barra de espaço** e um **clique no vídeo** fazem o mesmo. No histórico entram `paused` e `continued`.
- **Bloqueio.** Só as animações `segments[0..fronteira]` estão no trilho. As outras ficam com `display:none`, fora do scroll, e o ponto delas no mini-mapa aparece tracejado, com 🔒 e desabilitado. A fronteira só avança, nunca recua. Ela avança quando:
  - o tutor abre uma animação (`goTo`, `play`, `unlock`, `#hash`, ou um `spotlight` numa região dela), o que desbloqueia ela e todas as anteriores;
  - o marco (`milestone`) de uma animação está concluído em `course/state.json`. A página consulta `/_progress/<unit>` ao abrir e a cada 8 s;
  - a unidade está `done`, o que desbloqueia tudo.
- **Persistência.** A fronteira fica em `localStorage`, na chave `viz:<unit>:<state.created_at>`. Recarregar a página mantém o que foi liberado, e um `reset` do curso muda a chave, então tudo volta a ficar bloqueado.
- **Painel oculto** (`innerHeight < 50`): o autoplay espera o primeiro `resize` com tamanho real.

**API do tutor** (`window.viz`). Novidades marcadas com *:

| Chamada | Efeito |
|---|---|
| `goTo('<anim>')` | *Desbloqueia, vai ao início e toca uma vez* |
| `goTo('<anim>', {autoplay:false})` * | Só vai ao início |
| `goTo('<capítulo>')` | Vai ao fim do capítulo (`{where:'start'}` ou `'start'` muda isso); para um autoplay em curso |
| `play('<anim>')` * | Toca de novo, do início |
| `play('<anim>', t)` * | Toca do segundo t até o fim |
| `pause()` * | Para onde está |
| `unlock('<anim>')` * | Desbloqueia sem navegar |
| `spotlight(region, caption)` | Para o autoplay, desbloqueia a animação da região, vai ao instante e ilumina |
| `state()` | Ganhou `autoplaying` e `unlocked[]`, e o histórico ganhou os eventos `autoplay`, `autoplay ended`, `took control` e `replay` |
| `animations()` | Marca as bloqueadas com `(locked)` |

### 2.2 `media/lib/aula.css`

- `.controles` com dois botões redondos de 40 px no canto inferior direito: `.pausa` (⏸/▶) e `.replay` (↻). Opacidade 0,55 que vai a 1 no hover; o ↻ fica escondido durante o autoplay.
- `.mapa button.trancado`: ponto tracejado, opacidade 0,45, título com 🔒.

### 2.3 `.claude/scripts/serve-media.js`

- `GET /_progress/<unit>` → `{course: state.created_at, status, milestones: [ids concluídos]}`, só leitura e sem cache. Se não houver estado, devolve vazio.

### 2.4 `.claude/skills/tutor/SKILL.md`

- **`## Animations`** foi reescrita:
  - Descreve o autoplay, o ↻ e o bloqueio.
  - **Primeira animação do chat:** `preview_start` "course-media" → `navigate` para `…/#<id>` → **sempre** `mcp__ccd_view__show_pane` com `pane:"preview"` (carregar via ToolSearch se estiver diferido) → `viz.state()` para confirmar `autoplaying` e que o painel está visível.
  - **Animações seguintes:** `viz.goTo('<id>')`, mais o `show_pane` de novo.
  - O tutor espera o autoplay acabar antes de usar o `spotlight`. "Mais devagar" se faz com `playbackRate = 0.5` e depois `viz.play`.
  - Nunca desbloquear uma animação antes do momento dela.
- **Nova regra "Drawing on the animation"**: o painel do app permite ao aluno desenhar sobre a página e enviar o print anotado, que chega ao chat como imagem com a nota de anotação. O tutor avisa isso uma vez, na primeira animação. Ele lê a marca como uma pergunta ou resposta sobre aquele ponto, cruza com `viz.state()` e pode iluminar o mesmo lugar. Isso também serve como formato de previsão ("circule onde E é mais forte").
- **Nova regra em "How you answer": matemática que renderiza.** Unicode no meio do texto (λ, ε₀, dφ, E_z, (−a, 0)). Frações, raízes, integrais com limites, vetores com seta e casos vão em `$$…$$`, em linha própria. Nada de `0{,}9` nem `\ `.

### 2.5 `.builder/guide/visuals.md`

- **Decisão fixa 3** foi reescrita: o autoplay uma vez, depois o scroll, o ↻, e a consequência de que a animação precisa funcionar sozinha, no ritmo natural.
- **Nova 3b:** bloqueio até o momento. A ordem de `segments` passa a ser a ordem da aula.
- **Nova seção "The quality bar"**, com 11 itens verificados em toda folha de quadros: composição, legibilidade, fórmulas, movimento, 3D, abertura, ritmo para autoplay, área segura (inclui o canto do ↻), sem spoiler, continuidade, duas rodadas de render.
- **Nova seção "The course's visual language":** cada curso escreve `.builder/style/estilo_<curso>.py`, com cor por significado, tamanhos mínimos e glifos repetidos.
- **Nova seção "Working at scale":** o plano de todas as animações num documento, aprovado pelo criador, um animador Sonnet por unidade, um piloto de 1 ou 2 unidades revisado pelo builder e no máximo 2 ou 3 animadores ao mesmo tempo.
- **"In the unit skill":** a ordem da lista é a ordem da aula; dizer quando abrir e o que perguntar depois; Unicode inline.
- **"Known pitfalls"** ganhou o mecanismo do autoplay, o `show_pane` e o `$…$` inline.

### 2.6 `.builder/tools/cena_base.py`

- `LessonScene.setup` chama `super().setup()`, o que permite `class X(LessonScene, ThreeDScene)` e `MovingCameraScene`.
- **Novo** `region_box(name, x, y, w, h)`: região dada direto em frações do quadro (x e y a partir do canto superior esquerdo). Serve para 3D e câmera movida, onde as coordenadas do mobject não dão a posição na tela.

### 2.7 `.claude/agents/animator.md` (novo)

Subagente Sonnet que faz **todas** as animações de **uma** unidade, a partir do plano aprovado:
- lê o guia, o plano, o módulo de estilo, a skill da unidade e o material;
- renderiza e lê toda folha de quadros contra o padrão de qualidade, com pelo menos duas rodadas por animação;
- escreve o `visuals.json` e a seção `## Animations` da skill;
- responde em até 10 linhas;
- só pode mexer em `media/lesson-<id>/` e nessa seção da skill.

### 2.8 `.builder/tools/render_manim.py`

- O `PYTHONPATH` da renderização ganhou `.builder/style/`, onde mora o módulo de estilo do curso. É ele que o builder escreve.

### 2.9 Instruções do builder (`CLAUDE.md` em modo build = `.builder/CLAUDE.builder.md`)

- **Modelos:** `animator` entra na lista de subagentes Sonnet.
- **Concorrência:** **no máximo 3 subagentes de qualquer tipo ao mesmo tempo**, 2 ou 3 quando renderizam, com o motivo (estourar o limite no meio desperdiça o trabalho em curso). Antes eram 4.
- **Unidades com animação:** o builder escreve o módulo de estilo e o plano de todas as animações → o criador aprova → um `animator` por unidade → um piloto de 1 ou 2 unidades com as folhas revisadas pelo builder → o resto, de 2 ou 3 em 3. Antes, o próprio `lesson-writer` animava.
- **Lista "não tocar":** exceção explícita para `.builder/style/`, que é do builder.

### 2.10 `.builder/examples/visuals/estilo_exemplo_fisica.py` (novo)

- Cópia do módulo de estilo do FIS-32, como exemplo de linguagem visual de um curso de física.
- Tem cores por grandeza: E âmbar, B verde-água, +q vermelho, −q azul, força magenta, corrente amarela, velocidade lima, potencial vetor violeta.
- Também traz os tamanhos mínimos e os glifos: carga, seta 2D/3D, rótulo e cartão de título.

### 2.11 `.builder/tools/check_frames.py` — lição do piloto

- **Bug corrigido.** A faixa preta com a legenda de cada quadro era desenhada **por cima** do topo do quadro e escondia o conteúdo ali. Títulos de canto pareciam "cortados" sem estar, e o que estivesse de fato no topo ficava invisível. Agora a legenda fica numa faixa acima do quadro.
- **Alerta automático de borda.** Todo quadro com conteúdo numa das zonas abaixo ganha borda vermelha na folha e um `warning: <anim> <quadro> touches <zona>` no terminal:
  - na faixa externa de 1,8% (cerca de 0,25 unidade do manim);
  - nos 6% à direita (o mini-mapa);
  - na borda de baixo.
- **Meta: zero alertas.** No guia, o padrão de qualidade ganhou os itens 12 (zero alertas de borda), 13 (a física certa: sinais e sentidos de setas conferidos com o material) e 14 (vetores amontoados → câmera aproxima ~2×). O `animator` foi instruído a verificar os três.

### 2.12 Velocidade de renderização (lição das unidades 2 a 4)

- **Resolução: 1080p.** Testamos 720p para ganhar velocidade, mas o criador achou a diferença de qualidade visível. Fica 1080p; a velocidade vem do paralelo e do 3D leve.
- **Paralelo.** O renderizador do manim usa um núcleo só, então as animações de uma unidade podem renderizar em paralelo (`render_manim.py <lição> <id> &`). Agora o `visuals.json` é relido e mesclado sob um lock (`fcntl`, opcional no Windows), e cada execução só grava os campos de build das animações que ela mesma renderizou. Antes, renderizações paralelas apagavam os tempos umas das outras. `media/*/.visuals.lock` foi para o `.gitignore`.
- **Custo do 3D.**
  - Nunca reconstruir uma `Surface` dentro de `always_redraw` a cada quadro. Um teste chegou a passar de 27 minutos assim.
  - Teste de mais de ~10 minutos indica cena pesada: simplificar em vez de esperar.
  - Nada de render de teste da animação inteira em qualidade média: iterar com imagens estáticas.
- **`.builder/tools/cena3d.py` (novo):**
  - `seta3`, uma seta 3D leve (o `Arrow3D` deixa o Cairo lentíssimo);
  - `CamSemDuplo`, que corrige o bug do manim em que mover o `frame_center` também desloca os rótulos fixos na tela;
  - o mixin `Cena3D`, que mantém a figura ancorada na tela enquanto a câmera gira, cola rótulos 2D nítidos a pontos 3D e gera regiões a partir de pontos 3D.
- **Guia e `animator` atualizados** com isso. O guia também ganhou a "lupa", um inset 2D ampliando um ponto, como alternativa ao zoom de câmera quando vetores se amontoam.

### 2.13 Lições da produção das unidades 5 a 18 (2026-11-18, noite) — `visuals.md`, `animator.md`, `CLAUDE.md`

A revisão do criador, da unidade 18 à 10, achou dezenas de erros que as folhas de quadros não mostram. O que mudou para que não se repitam:

- **Padrão de qualidade, item 16 — "nenhum erro tipo 1, nenhum erro tipo 2"** (nomes do criador), com a definição de cada um e os padrões de escrita que os evitam:
  - nunca `self.add(x)` / `painel(x)` / `add_fixed_in_frame_mobjects(x)` antes do `FadeIn`/`Write`/`Create` que apresenta x (em 3D, `fixar(x)`);
  - `always_redraw` entra por um tracker de opacidade, não por `FadeIn` depois de adicionado;
  - um lugar, uma coisa: o rótulo antigo sai antes de o novo entrar; o título do capítulo N+1 nunca aparece antes do N sair;
  - gráficos montados em ordem (eixos, rótulos, curva traçada), nunca mostrados prontos e retraçados;
  - nunca `tracker.set_value()` fora do `play` com algo visível ligado a ele; nada de `add`/`remove` de coisas visíveis;
  - relógio contínuo para objetos em movimento durante fades;
  - primeiro quadro já na posição inicial (em 3D, `ANC_TELA` antes de `iniciar3d`); capítulo começa onde o anterior acabou; rotação de câmera como tracker animado;
  - fades na velocidade natural (≈0,5–1 s); mudanças instantâneas corretas (contador, chave fechando, `Flash`) continuam instantâneas.
- **Linguagem visual:** uma tipografia só (`Text` serifado ao lado de `MathTex` parece duas fontes — ajustar no módulo de estilo); linhas de campo poucas (6–8, num plano), calculadas do campo real, acesas só onde contam.
- **"Working at scale" ganhou as lições do processo:**
  - no máximo **2 animadores, 2 processos de manim cada**; logs com nome único; nenhum laço em segundo plano deixado para trás;
  - **nunca pedir economia de tokens** aos animadores; folha final sempre relida;
  - **relatório não é prova**: o builder olha as folhas (ao menos 3D e vetores) e confere toda alegação de que algo estranho está "correto";
  - pedido extra no fim do trabalho de um agente vai para um agente novo;
  - **rodada de correção = revisão**: corrige os achados do criador e todo ponto fraco já anotado; o builder mantém uma lista de revisão por animação;
  - 3D por padrão quando o objeto é 3D; cena 3D que não fica contínua volta para 2D;
  - geometria de uma fonte só (preenchimentos e regiões a partir das mesmas constantes do contorno);
  - antes de parar um agente, ver se ele já escreveu arquivos e avisar o criador.
- **`animator.md`:** passo 5 reescrito com a regra dos tipos 1 e 2; relê toda folha final; corrige os próprios pontos fracos na mesma rodada; não deixa laços rodando.
- **`CLAUDE.md` (builder):** concorrência de render reduzida a 2 animadores × 2 processos; aponta para as lições do guia.

### 2.14 `.builder/tools/cena3d.py` — `fixar()` e `fixar_vivo()`

- `painel(x)` continua adicionando x visível na hora (documentado: nunca seguido de `FadeIn(x)`).
- **Novo `fixar(*mobs)`:** registra como fixo na tela **sem adicionar**; o `FadeIn`/`Write` adiciona no momento certo. Era a causa principal do erro tipo 1 em 3D.
- **Novo `fixar_vivo(m)`:** para texto refeito a cada quadro, re-registra os glifos novos como fixos; sem isso, um dígito que aparece depois flutua na cena 3D.
- **Guia, "Known pitfalls":** texto fixo em 3D, números vivos em 3D, tracker zerado fora do `play`.

### 2.15 `.builder/tools/check_motion.py` (novo) — diagnóstico opcional

- Lista os quadros em que muitos pixels mudam de uma vez e salva um recorte (antes | no quadro | depois | diferença) em `.builder/work/frames/lesson-<id>/motion/`.
- **Não é meta.** Usada como meta ("zero alertas"), levou agentes a fades artificialmente lentos e a justificativas erradas. Fica como localizador para quando o criador aponta um salto difícil de achar. Ela também acusa coisas corretas (contadores, linhas finas rápidas, ênfases). Nunca mudar uma animação só para calá-la.

### 2.16 Auditoria automática, tira de filme e itens 17–19 (2026-11-19)

- **`.builder/tools/auditoria.py` (novo).** Instala-se em `Scene.play_internal`/`update_to_time` quando o módulo de estilo do curso faz `import auditoria` (o estilo de exemplo já faz). Dez vezes por segundo, durante cada `play`, acusa:
  - `SOBREPOSICAO`: texto × texto.
  - `SOBRE_DESENHO`: traço passando por dentro de um texto.
  - `FORA_DO_QUADRO`: texto que sai do quadro ou encosta na borda.
  - `REAPARECE`: o mesmo texto some e volta em menos de 2,5 s (tipo 1).
  - `DEITADO`: texto não fixo no quadro com a câmera 3D inclinada.

  O relatório fica em `.builder/work/frames/lesson-<id>/auditoria/<arquivo>.txt`. Nunca derruba um render. Dá falso positivo para o mesmo rótulo reusado no capítulo seguinte, e por isso a meta é "vazio ou justificado".
- **`.builder/tools/filme.py` (novo).** Gera folhas 3×3 com um quadro a cada 0,5 s e o tempo impresso; é a única forma de ver o que acontece entre os fins de capítulo.
- **Guia:** itens 17 (usar o espaço), 18 (entrar e sair direito) e 19 (verdade geométrica) da barra de qualidade. Em "Build and check", a auditoria e a tira passam a ser obrigatórias. Duas lições novas: a segunda rodada das unidades 1–9 e a concorrência de 3 agentes × 2 processos.
- **`animator.md`:** novo passo 6 (auditoria e tira após cada render final); o relatório lista as folhas lidas depois do render final.

### 2.17 Ambição: item 20 da barra de qualidade (2026-11-19)

- **Guia:**
  - Item 20, "livre de erros não basta": cada animação nomeia o seu momento que só o movimento mostra, com exemplos, a pergunta "um professor no quadro mostraria isso igual?" e a lista de recursos do manim a usar quando carregam a ideia.
  - No plano de animações, esse momento passa a ser campo obrigatório.
  - Nova lição "correto não é o mesmo que bom": o builder julga a ambição dos pilotos, não só os erros.
- **`animator.md`:** no passo 1, o agente nomeia o momento antes de escrever código e redesenha o storyboard que for figura parada com fórmulas em lista.

## 3. Específico do FIS-32 (não portar como está)

- **`.builder/style/estilo_fis32.py`**: o módulo de estilo deste curso. No genérico entra só a cópia de exemplo (§2.10).
- **`.builder/work/animation-plan.md`**: o plano das 79 animações. É um exemplo bom do formato.
- **`.builder/work/animator-brief.md`**: o brief do animador. As partes genéricas dele já estão no guia (§2.5). Veja a recomendação 4.1.
- **`media/lesson-*/`**, as seções `## Animations` das skills de unidade e `.builder/plan.json` (`animations_v2`).

## 4. Recomendações para o harness genérico

As recomendações 1, 2 e 5 **já foram aplicadas** (§2.7–2.9). As outras continuam pendentes.


1. **Agente `animator`** em `.claude/agents/animator.md` (Sonnet, ferramentas Read/Write/Edit/Bash/Glob/Grep). O corpo dele seria o `animator-brief.md` sem as referências ao FIS-32, e o builder o chamaria com "unit <id>".
2. **Onde mora o módulo de estilo.** Hoje ele fica em `.builder/tools/`, que está na lista "não tocar" do builder. Há duas saídas:
   - criar `.builder/style/`, que o `render_manim.py` passa a pôr no `sys.path`, e o builder escreve ali;
   - abrir uma exceção explícita para `estilo_*.py`.

   A primeira é mais limpa.
3. **Desvincular o template ao criar um curso.** No primeiro passo do builder, ou no `finalize`: `git remote rename origin trail-creator && git branch --unset-upstream`. A mensagem final deve lembrar o criador de criar o repositório próprio e de que `materials/` tem conteúdo com direitos autorais (repositório privado).
4. **Guarda do modo sala de aula.** Ela bloqueia qualquer comando Bash que mencione `.claude/`, inclusive leituras como `wc`, `ls` e `grep`. Talvez valha liberar comandos só de leitura e manter o bloqueio para escrita.
5. **Regras de concorrência e modelo** (`CLAUDE.builder.md` / `plan.md`):
   - builder Opus, subagentes Sonnet, tarefas mecânicas Haiku;
   - **no máximo 2 ou 3 agentes ao mesmo tempo**, porque estourar o limite da sessão no meio desperdiça todo o trabalho em curso;
   - piloto antes de escalar.

## 5. Como aplicar no `trail-creator`

```bash
cd <trail-creator>
git checkout -b animacoes-v2
git apply --3way /home/nicolas-mosquera/2-SEMESTRE-ITA/Trilha-FIS-32/.builder/harness-v2.patch
```

O patch cobre:
- `media/lib/aula.js`
- `media/lib/aula.css`
- `.claude/scripts/serve-media.js`
- `.claude/skills/tutor/SKILL.md`
- `.claude/agents/animator.md` (novo)
- `.builder/guide/visuals.md`
- `.builder/tools/cena_base.py`
- `.builder/tools/render_manim.py`
- `.builder/tools/check_frames.py`
- `.builder/tools/cena3d.py` (novo)
- `.builder/tools/check_motion.py` (novo)
- `.builder/examples/visuals/estilo_exemplo_fisica.py` (novo)
- `CLAUDE.md` (as instruções do builder)

**Atenção com o `CLAUDE.md`.** O diff dele também carrega as mudanças de modelos da sessão anterior (só o builder em Opus, Haiku no mecânico, o juiz em Sonnet). Se o `CLAUDE.md` do `trail-creator` já tiver alguma delas, o `--3way` resolve ou aponta o conflito. Crie também a pasta vazia `.builder/style/` com um `.gitkeep`.

**Checklist de teste** (servidor `course-media`, qualquer `media/lesson-*` com 2 ou mais animações):
1. Abrir `…/lesson-X/#<primeira>`: toca sozinha, para no fim, e o ↻ aparece.
2. Rolar durante o autoplay: para na hora, e o scroll passa a controlar a partir dali.
3. A segunda animação aparece com cadeado e fora do scroll. `viz.goTo('<segunda>')` desbloqueia e toca.
4. Recarregar: o desbloqueio persiste. Fazer `reset` do curso e recarregar: volta a ficar bloqueado.
5. Gravar o marco da segunda animação com `course.js milestone`: em até 8 s ela se desbloqueia sozinha.
6. `viz.state()` mostra `autoplaying` e `unlocked`.

## 6. Regenerar o patch

```bash
cd /home/nicolas-mosquera/2-SEMESTRE-ITA/Trilha-FIS-32
{ git diff -- media/lib .claude/scripts/serve-media.js .claude/skills/tutor .builder/guide/visuals.md .builder/tools/cena_base.py .builder/tools/render_manim.py .builder/tools/check_frames.py .claude/agents CLAUDE.md
  for f in .claude/agents/animator.md .builder/examples/visuals/estilo_exemplo_fisica.py .builder/tools/cena3d.py .builder/tools/check_motion.py .builder/tools/auditoria.py .builder/tools/filme.py; do git diff --no-index /dev/null "$f"; done; } > .builder/harness-v2.patch
```

## 7. Verificado em 2026-11-18

Testado no painel do app (`lesson-3`):
- autoplay e parada no fim;
- scroll interrompendo o autoplay;
- `goTo` desbloqueando e tocando a segunda animação;
- a terceira continuando bloqueada;
- o ↻;
- o desbloqueio persistindo ao recarregar.

Ainda não testado: o desbloqueio automático pelo marco (item 5 do checklist). Fica para a validação final, com o estado do curso real.

## 8. Pendente para o próximo curso

(Mudanças de 2026-11-18 noite portadas para `trail-creator` `animacoes-v2` no commit `8f788a4`.)

- **Tipografia:** o FIS-32 mistura `Text` (serifado) e `MathTex` (Computer Modern) na mesma tela. O criador pediu para não mudar este curso, mas o próximo deve definir uma tipografia coerente no módulo de estilo desde o começo.
- **Desvincular o template** (§4.3) e **guarda do modo sala de aula** (§4.4) continuam pendentes.
