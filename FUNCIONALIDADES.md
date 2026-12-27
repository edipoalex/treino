# Funcionalidades do app e o que as ativa

Registro das decisões já tomadas. Toda funcionalidade abaixo é **genérica**: vale para qualquer ficha,
porque é ativada pelos campos ou pelo texto da prescrição, nunca pelo nome de um exercício ou por uma
etapa específica. Ao trocar de ficha nada precisa ser refeito; basta a ficha usar os formatos abaixo.

**Como isso é garantido**
- As regras ficam em um só lugar: `js/series.js` (leitura da prescrição) e `js/recursos.js` (o que cada
  item ativa). O app e as ferramentas usam as mesmas funções.
- `node scripts/aplicar-ficha.mjs etapa-NN.json` mostra os recursos que a ficha nova ativa e **avisa** o que
  não vai ser reconhecido (tempo citado sem cronômetro, séries não lidas, cardio sem fases). O
  `validar.mjs` faz o mesmo no CI.
- `tests/ficha-exemplo.json` tem um exemplo de cada formato; `tests/recursos.test.js` garante que todos
  continuam reconhecidos (e que a ficha publicada não gera avisos). Ao criar uma funcionalidade nova,
  inclua o formato no exemplo e um teste.

## Regra: toda melhoria vale para todos os modos
Toda melhoria é avaliada e aplicada em **todos os modos do app** sempre que fizer sentido, sem precisar
pedir de novo. Quando um modo não comportar a mesma solução, ele recebe uma adaptação equivalente, e a
diferença é registrada aqui. Modos a considerar a cada mudança:
- **Sessão:** modo lista e modo foco (Ajustes › Modo do treino);
- **Descanso:** no botão e em tela cheia (Ajustes › Descanso), que também define onde abrem os cronômetros;
- **Treino:** completo e express;
- **Aparência:** tema claro e escuro; animações completas e reduzidas (e o "reduzir movimento" do sistema);
- **Tela:** celular em pé, tamanhos pequenos (anilhas e textos legíveis) e o app recarregado no meio do treino.

Protótipos e testes no navegador cobrem lista, foco e tela cheia; a descrição de cada PR diz como cada modo foi tratado.

## Sessão de treino

| Funcionalidade | Como a ficha ativa | Onde |
|---|---|---|
| Modos lista e foco, descanso no botão ou em tela cheia | Ajustes do app (não depende da ficha) | `telas/sessao.js`, `descanso.js` |
| Séries uma a uma ("6 pesado", "20 leve") | `series_detalhe`, ou prescrição "3x8", "3x8 (na última: …)", "Contraste: 1x6 pesado / 1x20 leve / …", "Pirâmide: 1x15 / 1x12 / …", "Rest-pause 2x (…)", "3 voltas: …" | `series.js › seriesDe` |
| Carga por série na linha (foco) e nas bolinhas (lista) | Exercício de uma parte com carga | `cargas.js` |
| Carga pesada e leve separadas | Séries com "pesado" e "leve" (contraste) | `recursos.js › contraste` |
| Mesma carga em todas, com "variar por série" | Exercício de uma parte sem contraste | `cargas.js` |
| Ajustar uma série muda ela e as seguintes | Sempre (carga planejada por série no treino) | `cargas.js › planejar` |
| Uma carga por parte | Nome com " + " (exercício combinado) | `cargas.js › partesDe` |
| Sem campo de carga | `"carga": false`, ou nome com "abdômen" / "core" | `recursos.js › temCarga` |
| Carga da última vez | Automático, pelo nome exato do exercício | `cargas.js › ultimaDaSerie` |
| Volume, recordes, resumo | Automático a partir das cargas registradas | `metricas.js` |

| Fim do descanso visível sem vibração (iPhone) | Sempre: flash na cor do treino, aviso "VAI!" no topo com a próxima série, botão pulsando; em tela cheia, "VAI!" antes de fechar | `descanso.js › fimDescanso` |
| Confirmações no visual do app | Concluir (com resumo), apagar peso, desfazer treino, recomeçar, importar, desconectar, trocar para express | `ui.js › confirmar` |
| Destaque da sessão | O cartão em execução usa a cor do treino (sem verde neon); textos lidos na série com 16 px ou mais | `css/sessao.css` |

## Cronômetros

| Funcionalidade | Formato na prescrição | Tipo |
|---|---|---|
| Isometria dentro da série | "15 reps + 45s de prancha", "3 voltas de 1 minuto" | `segurar` |
| Por lado, com troca | "30s por lado" | `segurar` |
| Partes da série com pausas | "(falha / 10s / falha / 10s / falha)", "(1x30 / 20s / 1x20 / 15s / 1x10)", "1x30+6 / 1 min / 1x20+6", "(20 reps / 20 s isometria / 20 reps)" | `partes` |
| Cardio intervalado em fases | "6x (30s forte / 30s leve) + 2 min de desaquecimento", "3x (4 min forte / 3 min leve)" | `intervalo` |
| Cardio contínuo (zona 2, com FC alvo pela idade) | Item sem séries com "Zona 2", "contínuo", "cardio", "caminhada", "esteira", "bike"…; o tempo é o do `bloco` | `continuo` |
| Aquecimento em passos | "5 min de esteira leve + 2 séries de aproximação no supino" | `aquecimento` |
| Cronômetro livre | Sempre disponível em qualquer exercício | — |

Não viram cronômetro: tempo de descanso ("(30 s de descanso)", "descanso de 45 s") e cadência
("3s na descida", "2 s de pausa no topo").

Tela de fases (cardio e, com descanso em tela cheia, isometria): cor por fase (forte vermelho com listras,
leve verde, desaquecimento azul, zona 2 verde-azulado), avisos ACELERE!/DESACELERE com bipes e vibração,
pausar, pular fase e minimizar (o cartão ou o botão vira o indicador da fase).

## Hábito (fase 3)

Tudo vem da ficha e do histórico; nada é fixo de uma etapa. Cálculos em `js/habito.js` (testados em
`tests/habito.test.js`), telas em `js/telas/habito.js`, estilos em `css/habito.css`.

| Funcionalidade | O que ativa | Onde |
|---|---|---|
| Meta da semana (anel) | `frequencia` da ficha ("4–5x" → mínimo 4, máximo 5; os gomos além do mínimo são bônus) | Hoje › Sua semana |
| Sequência de semanas | Semanas seguidas (seg a dom) com a meta mínima, contando entre etapas. A semana em andamento só quebra quando não dá mais (em pausa); "em risco" quando faltam tantos treinos quanto dias | Hoje › Sua semana |
| Barra da etapa | `progressao` (um bloco por volta) ou `semanas` × máximo da frequência (um bloco por semana); fases de `fases_voltas` ou `fases_semanas` | Hoje › Etapa N |
| Como foi (leve, no ponto, pesado) | Um toque no resumo do treino; opcional, pode ser marcado ou trocado depois no Histórico. Vai para a planilha como `setConfig` `sensacao.<id da sessão>` (aba Config), sem mudar o Apps Script | Resumo do treino, Histórico |
| Marco ao concluir | Meta batida, semana perfeita, metade da etapa, última volta (só fichas por voltas), etapa concluída | Resumo do treino |
| Revisão da semana | Cartão na Hoje na semana seguinte (uma vez; tocar abre, X dispensa) e pílulas S1, S2… no Histórico | Folha da revisão |
| Fechamento da etapa | Etapa completa ou prazo (`limite_semanas`, ou `semanas`) passado: a Hoje mostra resultados, evolução de carga, como foi e peso; copia um resumo para o agente; "Treinar enquanto a nova ficha não chega" volta à Hoje normal | Hoje |

Em todos os modos: o resumo do treino é o mesmo em lista e foco; treino express conta igual para a meta; com
animações reduzidas não há confete nem o traço do próximo treino piscando; em 320 px nada rola para o lado.

## Treino inteligente e progresso (fase 4)

Regras em `js/inteligente.js` (testadas em `tests/inteligente.test.js`); na sessão, `js/dicas.js`; telas em
`js/telas/progresso.js` e `js/telas/guia.js`; cartão em `js/compartilhar.js`; voz em `js/voz.js`; estilos em `css/progresso.css`.

| Funcionalidade | O que ativa | Onde |
|---|---|---|
| Sugestão de carga | Mesma carga nas 2 últimas vezes da parte e do grupo (pesado/leve), todas as séries feitas e nenhum treino marcado como pesado: sobe 1 passo (2,5 kg ou 1 placa). Faltou série ou foi pesado: "mantenha". Nunca sugere baixar. Só antes da 1ª série do grupo; "Usar" aplica, o X dispensa até o fim do treino (`E.atual.sugOff`) | Lista, foco, descanso em tela cheia; combinados: uma por parte |
| Recorde ao alcance | Carga planejada maior que o melhor registrado da parte, grupo e unidade, em qualquer etapa (kg ou placas). Combinados ficam sem troféu | Bolinha da série (lista), linha da série (foco), descanso em tela cheia |
| Aba Progresso | Toda parte com carga registrada (`cs`): busca sem acento, filtro por treino, mini gráfico, variação desde o início da etapa; detalhe com gráfico por grupo, recorde, últimos treinos e como fazer. Recordes e Volume saíram do Histórico | Aba Progresso |
| Guia consultável | Busca em orientações, métodos, cardio e exercícios da fase atual (dicas de `guia` da ficha ou da base), com atalho para o progresso | Aba Guia |
| Cartão para compartilhar | Imagem 1080×1350 desenhada no aparelho; sem peso e sem cargas por padrão; recordes e volume opcionais | Resumo do treino, fechamento da etapa |
| Lembretes | Dias e horário em Ajustes viram um evento semanal (.ics) com alerta 15 min antes | Ajustes › Lembretes |
| Voz | Ajustes › Voz: desligada, cardio (fases do cardio e dos cronômetros, "3, 2, 1", metade, reta final) ou cardio e descanso (também "Vai! Série…", ou a frase do treinador). Alto-falante na tela de fases silencia na hora. No iPhone, voz e bipes não tocam no modo silencioso (limite de apps da web; tocar como mídia não resolveu e pausava a música, removido na v1.37) | Tela de fases, fim do descanso |

## Fundação visual
- Medidas e cores só por tokens (`css/tokens.css`, cores em `css/base.css`); nada de tamanho solto nem estilo inline.
- Seções com título forte acima do cartão; estados vazios com ícone, frase e próximo passo; botões em 4 variantes.
- Toda mudança visual confere as capturas (`scripts/capturas.mjs`) nos dois temas e nos modos lista e foco.

## Tela Hoje, visual e dados
- Cabeçalho com a data do dia acima da etapa; na Hoje o "treino N de M" vai para dentro do card (nas outras abas continua no topo).
- Card do treino premium (`js/telas/card-treino.js`, `css/card-treino.css`): estúdio escuro (nos dois temas) com luz de canto
  na cor do treino, feixe de luz de cima, chão de concreto levemente reflexivo e a anilha em foto (`img/anilhas/anilha-X.webp`,
  fundo transparente, A–E; letras sem foto usam a anilha 3D; v1.47: o service worker serve as imagens do cache primeiro,
  sem esperar a rede, e a foto principal carrega com prioridade alta), com contorno na cor, sombra de contato e reflexo. Título, descrição,
  duração, express e "N exercícios" (abre a lista no card) numa linha abaixo do reflexo; "Iniciar treino" na cor do treino.
  Tudo escala com a largura do card (container query); fonte Inter.
- Trocar treino: botões iguais com a anilha plana e a letra; o próximo da sequência tem um ponto verde.
- Revisão da semana passada abaixo do treino do dia; semana com bolinhas planas na cor da letra.
- Anilhas (`js/anilha.js`): 3D realista nos tamanhos grandes (`plate(l,"d3")`: card, resumo, fechamento), em pé e girada
  no eixo vertical, borda iluminada pela esquerda, aço escovado com reflexo, furo vazado e brilho na entrada; plana nos
  pequenos (`plate(l,"sm"|"xs")`). Ícone do app gerado pelo `scripts/gerar-icone.mjs` com a mesma anilha.
- Ajustes em menu: grupos (Durante o treino, Aparência, Lembretes, Etapa e metas, Dados), cada linha com o valor atual e
  uma página própria; "Apagar histórico" fica dentro da página da etapa.
- Cores das letras A–H; animações respeitam Ajustes › Animações e "reduzir movimento".
- Sincronização com a planilha, catálogo de fichas e validação: ver README.

## Estilo Vidro (v1.52)
- Ajustes › Aparência › Estilo: "Padrão" (cartões sólidos) ou "Vidro" (cartões translúcidos sobre luzes na cor do treino).
  Vale para o app todo e nos dois temas; fica em `S.pref.visual` ("padrao" | "vidro") e vai para `html[data-visual]`.
- `css/vidro.css`: só regras presas a `html[data-visual="vidro"]` (o teste `tests/vidro.test.js` garante que o Padrão não muda).
  Aurora (`#aurora`) com três luzes desfocadas: na Hoje e na sessão, cor do treino em uso (`html[data-letra]`, atualizado
  no `render()`), um tom vizinho e violeta; nas outras abas (`body[data-tab]`), luz neutra azul-violeta, para busca e números
  não parecerem alerta quando o treino é vermelho. Treino E (cinza) fica com luz sóbria, de propósito. Tokens `--surface*`/`--line` translúcidos; desfoque só nos contêineres de primeiro nível (painéis, cartões,
  barra da sessão) para não pesar no iPhone. Abas viram pílula flutuante; folhas e Ajustes ficam quase opacos para leitura.
- Abas no vidro (v1.53): barra flutuante em que a aba ativa vira uma pílula na cor do treino, com ícone e nome; as outras
  ficam só no ícone (o nome continua no `aria-label`/texto, para leitor de tela). As abas crescem por `flex-grow` (1 → 2.4) e a
  pílula (`.tabs .ind`) anda junto pela posição `--i` (marcada no toque, antes da troca de tela), com mola; no toque o ícone
  afunda e volta e a pílula estica. Na troca de aba a View Transition não mostra a imagem antiga da barra (sem "fantasma").
  Texto da pílula em `--vd-on` (escuro nos treinos C e G). Outras barras estudadas ficam guardadas fora do app
  (`prototipo-ux/componentes/abas-vidro`).
- Toque nas abas (v1.58, todos os estilos):
  - Troca de aba sem View Transition: a View Transition congelava a página numa imagem (~300 ms) e engolia toques; agora a
    tela nova entra com fade e 8 px na vertical (`#view.entra-*`). Deslize horizontal é proibido: alargava a página, o
    navegador móvel ampliava a área de layout e a barra fixa pulava para baixo durante a entrada.
  - Área de toque: cada aba vale na altura toda da barra e até a borda inferior da tela (`.tab::before`), sem zonas mortas.
  - Resposta no `pointerdown` (a pílula anda e o ícone pulsa ~100 ms antes) e troca no `pointerup` da aba em que o dedo
    encostou (captura do ponteiro), porque as abas mudam de largura embaixo do dedo; arrastar > 24 px cancela.
    Teclado e leitor de tela continuam pelo clique. Pílula assenta em ~0,36 s (antes 0,6 s).
- Aro de luz nas bordas (v1.53): contêineres de vidro, card do treino, barra e pílula têm borda em degradê (`::after` com
  máscara), forte no canto de cima e com reflexo embaixo.
- Botões da sessão no vidro (v1.54): o botão único 20/60/20 e os de ação da lista têm a cor do treino com brilho de vidro
  e aro de luz (mesmo acabamento da pílula). Nos cronômetros (descanso no botão, pausa do rest-pause, isometria/prancha,
  aquecimento e cardio minimizados) a cor que esvazia leva o mesmo brilho e a parte vazia é vidro fosco tingido com a cor
  do treino (escuro) ou vidro fumê (claro), com texto branco legível; nos últimos segundos o tingido vira laranja.
  A faixa da ação fica transparente (como a barra de abas da Hoje): a aurora segue por trás do treino e o próprio
  botão/cronômetro desfoca o que está atrás; "A seguir" vira uma pílula de vidro.
- Telas cheias no vidro (v1.54): descanso e fases com fundo translúcido e desfoque forte, mostrando a aurora; no
  descanso, um halo na cor do treino atrás do anel; nas fases, a cor da fase vira um véu sobre a aurora (mais forte no
  claro, para o texto branco). Substitui a decisão da v1.52 de deixá-las sólidas.
- Card do treino no vidro: sem o estúdio escuro; vidro com halo na cor, anilha flutuando e brilho passando no "Iniciar treino".
- Títulos de seção ficam presos pela base (`.panel > h3`)
  e cabem em uma linha a 390 px ("Frequência semanal" no Histórico, antes quebrava e encostava no cartão). Com Animações reduzidas, aurora, anilha e brilho ficam parados.

## Normalização de fichas (v1.55 fase 1, v1.56 fase 2, v1.57 fase 3)
- Toda ficha nova passa pelo comando `/normalize` (skill em `.claude/skills/normalize`): o Claude lê a ficha como chegou,
  corrige grafia e variações, pergunta o que for ambíguo e escreve o **contrato v1** (`agente/normalizacao.md`): em cada
  exercício, `tipo`, `series_detalhe`, `tecnicas` (com parâmetros e "todas"/"última") e `componentes` do app.
- De-para em um lugar só: `js/tecnicas.js` (catálogo de técnicas e componentes; `node scripts/normalizacao.mjs catalogo`).
  `scripts/normalizacao.mjs validar` confere a ficha normalizada contra o catálogo, compara com o que o app faz hoje
  lendo o texto e escreve a tabela no relatório. Técnica fora do catálogo ou componente inexistente = ✖ (não publicar).
- Auditoria fora do repositório: `AI-Personal/fichas-normalizadas/<perfil>/etapa-NN/` com original, normalizada e relatório.
- Fase 2 (v1.56): quando o exercício tem `tecnicas` e `componentes`, o app lê esses campos e não interpreta o texto:
  `tempoDe` (cronômetro), `seriesDe` (`series_detalhe` no formato "repetições · etiqueta"), `temCarga`, `contraste`,
  `metodoDe`, `recursosDe` e `partesDe` (só `cargas-combinada` separa a carga pelo nome "A + B"). Fichas sem esses
  campos continuam pela leitura do texto. `aplicar-ficha` e `publicar-ficha` aceitam ficha normalizada só sem erros do
  validador (e sem a marca de rascunho). Técnica cujo componente ainda não existe não liga cronômetro.
- Fase 3 (v1.57): `cronometro-partes-ultima`, rest-pause ou micro-pausas só na última série. `tempoDe` devolve o
  cronômetro de partes com `so: "ultima"` e `tempoDaSerie(it, f)` o desliga nas séries anteriores: nelas o botão é
  "Série X de Y feita"; na última aparecem as partes (falha · 10 s · falha…) e "Cheguei na falha", com a pausa
  cronometrada, nos modos foco e lista. Novos componentes seguem o mesmo caminho: relatório aponta ✖ → componente no
  app + `existe: true` no catálogo.
- Testes: `tests/normalizacao.test.js` (catálogo coerente, regras do validador, publicação) e
  `tests/normalizacao-app.test.js` (ficha de exemplo e etapa 19: lida pelo texto = normalizada, exercício a exercício).

## Vários perfis (v1.49)
- Fonte da ficha por planilha (`fonteDaFicha`, js/validacao.js): Config `ficha` = `planilha` → só a ficha ativa da
  planilha, em qualquer etapa, e a ficha do app nunca é enviada; `app` (ou aparelho que já usava o app) → como antes.
  Aparelho novo sem fonte definida fica em "planilha" por segurança.
- Boas-vindas (`js/telas/boas-vindas.js`): aparelho novo escolhe "Conectar minha planilha" ou "Usar a ficha que já vem
  no app"; perfil da planilha sem ficha mostra "Aguardando a primeira ficha" com Atualizar. As abas ficam escondidas.
- Publicação da ficha de outro perfil: `scripts/publicar-ficha.mjs --perfil NOME ficha.json` (endereço e chave em
  `~/.config/treino/perfis.json`, fora do repositório); valida, ajusta a versão, grava Config `ficha` = `planilha` e envia.
- Séries por faixa com "+" ("2x12 + 1x20", "2x12 + 2x15 + 2x20"), com nota "(na última: …)" na última série.
- Faixa de repetições com texto depois (v1.50): "3x10–12, RIR 2–3", "4x8–10, descida em 3 s…", "3x10–12 por perna…",
  "2x15 por lado": séries com a faixa (e "por perna/lado"), técnica da última série como etiqueta ("última série até a
  falha", "drop-set", "rest-pause"), "até a falha" logo depois marca todas, e o resto do texto vai para a linha de
  orientação do exercício (`notaPrescricao`). "2 séries em micro-pausas (…)" mostra "micro-pausas" com as etapas.
- Cadência e pausa ("descida em 3 s", "2 s de pausa") não viram cronômetro; "N min de … + 1 série leve de aproximação"
  é aquecimento; o campo "metodo" da ficha, quando existe, é a etiqueta do método.
- Falas com tratamento (Ajustes › Motivação › Tratamento): `{masculino|feminino}` nas frases de `js/falas.js`.

## Falas do treinador (v1.41)
- Personagem em balão que comenta o treino. Repertório em `js/falas.js` (v2.0, 546 frases; por momento e estilo, 5+ por estilo),
  decisão em `js/motivacao.js` (puro, `tests/motivacao.test.js`), tela em `js/balao.js` + `css/balao.css`,
  personagens em `js/personagens.js` (SVG, na cor do treino, 3 expressões).
- Ajustes › Motivação (`S.pref.falas`): estilos Motivador, Zoeira e Sem filtro (+18, pede confirmação; marque um ou mais,
  nenhum desliga), frequência Pouca/Normal/Muita e personagem (Kettão, Anilhão, Halterzão, Wall Ballzão, Trenzão,
  sortear a cada treino ou nenhum). Padrão: Motivador + Zoeira, Normal, Kettão.
- Momentos e ganchos: início do treino ou volta após 4+ dias (`iniciar`), início de exercício (foco ao avançar, lista ao
  tocar, sem série feita), série, antes da última série, exercício concluído e recorde (`registrarSerie`, `alternarFeito`),
  carga aumentada (`usarSugestao`), cardio início/forte/leve/metade/reta final/fim (`execucao.js`), treino concluído ou
  meta da semana (`concluir`).
- Categorias de humor (v1.46): em `js/falas.js` cada estilo agrupa as frases por categoria (registradas em `CATEGORIAS`):
  Motivador (incentivo, técnica, conquista, constância), Zoeira (memes de academia, cotidiano, cultura pop e games, ironia),
  Sem filtro (cobrança, sarcasmo, comemoração). O motor alterna as categorias por estilo (a mais antiga primeiro; a anterior
  só repete se for a única com frase nova) e não repete frase até usar todas do momento. Lista simples sem grupos é aceita.
- Anti-cansaço: intervalo mínimo e limite por treino pela frequência, chance por momento, grandes momentos sempre falam;
  sorteio sem repetição (últimas 20 não voltam). Estado em `S.mot` (contadores zerados ao iniciar; continua após recarregar).
- Fim do descanso: a frase troca o "VAI!" no aviso do topo e na tela cheia, com o personagem; não conta no limite.
  Até 60 letras; acima de 32 a letra diminui para caber (classe `longa`).
  A voz ("Cardio e descanso") fala a frase, menos as do Sem filtro ("Vai!"). Falas desligadas: fica o "VAI!".
- Balão: um por vez, topo (abaixo do "Desfazer" quando ele aparece), por cima da tela cheia do descanso e do cardio,
  letra de 19 px e personagem de 66 px (v1.43), some em 6–10 s, fecha no X ou ao tocar, anunciado sem roubar o foco, sem movimento com animações reduzidas.

## Bi-set alternado, técnicas da etapa 20 e etapas anteriores (v1.60)
- **Bi-set alternado** (`par-alternado`, posicao 1 e 2): bi-set escrito na ficha como dois exercícios seguidos. Ao marcar a
  série do 1º, a vez passa para o 2º com o tempo de troca (`descanso` do 1º); ao marcar a do 2º, vem o descanso e a vez
  volta ao 1º. Cada um mantém carga, séries e progresso. Foco: trilho com os dois; lista: "Bi-set: alterne os dois". Vale no
  descanso no botão, em tela cheia e no mini-player. Regra em `parDe` (`js/recursos.js`), usada por `registrarSerie`.
- **Top + back-off** (`top-backoff`): séries "pesado" e "leve" com cargas separadas; a redução aparece na orientação.
  Carga separada decidida pelo componente `cargas-pesado-leve`: um express só com as pesadas usa a mesma carga pesada.
- **Myo-reps** (`myo-reps`): ativação + mini-séries no cronômetro de partes, 15 s por pausa ("5 respirações").
  Escada 3/7 = `micro-pausas` com os degraus.
- **Etapas anteriores na aba Ficha:** seletor "Etapa N · Atual / Anterior", só para consulta. Perfil do app:
  `js/fichas-anteriores.js`, regerado por `aplicar-ficha` a partir de `fichas/`. Perfil da planilha: as 3 últimas fichas
  recebidas ficam em `S.fichasGuardadas`; as fichas do app nunca aparecem nele.
- Ficha pública sem dados pessoais (idade, FC máxima, períodos sem treinar). Testes: `tests/etapa-20.test.js`.

## Treino minimizado (v1.59)
- Na sessão, o botão ⌄ (canto superior esquerdo) encolhe o treino até um mini-player acima da barra de abas; o treino
  continua (séries, descanso, cronômetros, alertas) enquanto o usuário usa Ficha, Progresso, Histórico, Guia e Ajustes.
  O ⋯ (canto direito) abre as opções (lista/foco, express, ficha, guia, ajustes, cancelar). Estado em `E.atual.min`
  (sobrevive a recarregar o app). Concluir e cancelar continuam só dentro do treino.
- Mini-player (`js/minitreino.js`, `css/minitreino.css`): anel de progresso (feitos/total), exercício, série e tempo de
  treino; no descanso, contagem com a cor do treino esvaziando e botão de pular; cronômetro de execução (aquecimento,
  prancha, pausa, cardio) ao vivo; no fim do descanso, pulso de luz e "Hora da série N!" por 6 s. Tocar expande o treino.
  Padrão: cartão sólido; Vidro: vidro com aro de luz. Encolher/expandir: camada do fundo recortada até o mini-player.
- Hoje com treino em andamento: o card mostra "Treino em andamento" e "Continuar treino · X de N"; "Trocar treino" some
  (não dá para começar outro sem concluir ou cancelar). O descanso em tela cheia e o aviso de fim não abrem por cima de
  outra aba (`body:not(.em-sessao)`).
- Testes: `tests/minitreino.test.js`.

## Sessão de treino redesenhada (v1.42)
- Modo imersivo: durante o treino saem o cabeçalho do app (data, etapa, Ajustes) e as abas; Ajustes fica no menu "···".
- Barra da sessão fixa no topo (`topoSessao`): "···", "Treino X · N de M · min", selo da orientação comum e o ícone
  que troca lista ↔ foco; progresso em segmentos (verde feito, cor do treino na vez).
- Orientação comum: frase que se repete nas obs de vários itens (`separarNotas`, js/recursos.js) vira o selo e, na lista,
  um aviso único que pode ser dispensado (`E.atual.notaOk`); cada exercício mostra só a parte dele numa linha que abre.
- Cabeçalho do exercício: etiqueta do método (`metodoDe`: Contraste, Rest-pause, Bi-set/Tri-set/Circuito, Drop, Pirâmide,
  HIIT, Zona 2, Isometria, Até a falha), meta "N séries · descanso", cronômetro livre e "Como fazer".
- Tabela de séries (única fonte da prescrição): feitas com ✓ e a carga usada; a da vez destacada; a selecionada abre os
  controles de carga na linha (carga por série, pesado/leve, variar por série, bi-set com uma linha por parte), "Última vez",
  recorde ao alcance e sugestão; rest-pause mostra as etapas como pílulas ("3× falha").
- Cardio e itens sem séries: cartão com o tempo e a linha das fases.
- Padrão dos botões da sessão (v1.48): toda ação principal tem 96 px e raio 22, como a barra do descanso. No foco, barra
  única 20/60/20 ("‹ anterior · ação · próximo ›"), com a ação no meio para todos os tipos (série, rest-pause e pausa,
  isometria e cronômetro rodando, aquecimento e aproximação, cardio, concluído → "Próximo"); na lista, a ação do cartão
  aberto também tem 96 px. Vale para todos os treinos. Cronômetro rodando (pausa, isometria, cardio minimizado) usa a
  barra regressiva do descanso: trilho escuro e a cor sólida do treino (ou da fase) esvaziando na barra inteira;
  laranja nos últimos segundos e na troca de lado; nos últimos segundos quem pulsa é a barra inteira (v1.51).
- Barra de ação fixa embaixo: no foco "‹ ação ›" (o texto muda pelo tipo); no descanso (nos dois modos) vira o cronômetro
  (v1.43): barra de 96 px na cor sólida do treino que esvazia (laranja nos últimos 10 s), tempo grande no centro e zonas de
  toque −15 s · pular · +15 s em 20/60/20 (v1.44) ("−15" nunca deixa menos de 5 s); a próxima série fica numa linha acima. "Série feita" continua iniciando o descanso; tela cheia segue em Ajustes.
- Lista em acordeão: só o exercício aberto mostra o conteúdo; os outros são uma linha com anel de progresso e resumo
  ("A seguir" no próximo pendente); ao terminar um exercício, o próximo pendente abre sozinho; tocar em outro abre esse.
- Fonte Inter no app todo (títulos 800, números tabulares), inclusive anilha e cartão para compartilhar.
