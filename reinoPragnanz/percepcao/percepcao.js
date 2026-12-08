/**
 * Faz: inicializa as interações da sala Percepção do Reino de Prägnanz após o carregamento do DOM, registrando a visita à sala, construindo a trilha das 6 Leis da Gestalt, seus experimentos visuais e o leitor da tira extra.
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener('DOMContentLoaded', () => {
  NucleoPragnanz.iniciarSala('percepcao');

  const { selecionar, lerLista, gravarArmazenamento, acenderLampada, criarQuadrinho } = NucleoPragnanz;
  const secaoLeis = selecionar('#leis');
  if (!secaoLeis) return;

  const quadrosPadrao3 = [
    [0.058, 0.04, 0.884, 0.305],
    [0.058, 0.357, 0.884, 0.30],
    [0.058, 0.67, 0.884, 0.30]
  ];

  const leis = [
    {
      id: 'preg',
      nome: 'Pregnância',
      definicao: 'As forças de organização da forma tendem à harmonia e ao equilíbrio visual.',
      forma: 'width: 30px; height: 30px; border: 5px solid #21232F; border-radius: 50%',
      hq: {
        titulo: 'Lei da Pregnância',
        src: '../imagensPragnanz/hq-pregnancia.jpg',
        larguraTotal: 2480,
        alturaTotal: 3508,
        quadros: quadrosPadrao3,
        alt: [
          'Ariel lê um pequeno caderno-mapa, com a mão no queixo.',
          'Ariel no meio de um corredor roxo cheio de portas diferentes: com muitas maçanetas, rebuscadas, rachadas e com espirais.',
          'Ariel abre, sorrindo, uma porta verde e lisa.'
        ],
        trans: [
          'Ariel (lendo o mapa): Vamos dar uma olhada nas informações desse mapa... “Para acessar os conhecimentos sobre a Gestalt, busque a porta correta do salão da Pregnância e inicie a sua jornada.”',
          'Ariel: Nossa, são tantas opções!',
          'Ariel: Mas, se levarmos em consideração as forças de organização da forma, que tendem à harmonia e ao equilíbrio visual, esse com certeza é o caminho para o início da nossa aventura.'
        ]
      }
    },
    {
      id: 'seme',
      nome: 'Semelhança',
      definicao: 'Objetos tendem a se agrupar por características similares (cor, forma etc).',
      forma: 'width: 32px; height: 32px; background: #21232F',
      hq: {
        titulo: 'Lei da Semelhança',
        src: '../imagensPragnanz/hq-semelhanca.jpg',
        larguraTotal: 2480,
        alturaTotal: 3508,
        quadros: quadrosPadrao3,
        alt: [
          'Ariel, numa caverna, olha um chão de pedras com formas coloridas: círculos, triângulos, retângulos e hexágonos.',
          'Close do pé de Ariel pisando numa pedra com um círculo amarelo.',
          'Ariel se equilibra numa perna só sobre as pedras de círculos amarelos.'
        ],
        trans: [
          'Ariel: Parece que esse caminho possui um enigma... · ...Similares unificados não segregarão. O caminho a seguir possui padrões que mudam a cada minuto, caso siga o caminho errado, terá que recomeçar a sua jornada desde o início.',
          'Ariel: Ah essa é fácil, é só eu pisar nas pedras similares, as quais formarão um caminho unificado e se segregarão dos demais padrões dessa sala, formando um grupo que me levará à saída desse lugar.',
          'Ariel: O difícil mesmo é não perder o equilíbrio!'
        ]
      }
    },
    {
      id: 'fech',
      nome: 'Fechamento',
      definicao: 'Indivíduos tendem a preencher as sensações.',
      forma: 'width: 0; height: 0; border-left: 18px solid transparent; border-right: 18px solid transparent; border-bottom: 30px solid #21232F',
      hq: {
        titulo: 'Lei do Fechamento',
        src: '../imagensPragnanz/hq-fechamento.jpg',
        larguraTotal: 2476,
        alturaTotal: 3508,
        quadros: [[0, 0, 1, 1]],
        alt: ['Ariel sobe escadas desenhadas só com manchas pretas e brancas, sem contornos; ao fundo, uma porta colorida de bolinhas.'],
        trans: ['Ariel: Impressionante, mesmo não vendo as linhas, sinto todas as escadas desse lugar e fecho suas arestas com a minha mente!']
      }
    },
    {
      id: 'prox',
      nome: 'Proximidade',
      definicao: 'Elementos próximos tendem a constituir unidades.',
      forma: 'width: 36px; height: 14px; background: radial-gradient(circle, #21232F 5px, transparent 6px) 0 0 / 12px 14px',
      hq: {
        titulo: 'Lei da Proximidade',
        src: '../imagensPragnanz/hq-proximidade.jpg',
        larguraTotal: 2476,
        alturaTotal: 3508,
        quadros: [[0, 0, 0.495, 0.32], [0.55, 0, 0.45, 0.32], [0, 0.347, 1, 0.143], [0, 0.502, 1, 0.498]],
        alt: [
          'Ariel entra por uma porta numa sala feita de pontos dourados.',
          'Ariel tropeça numa luneta caída no chão.',
          'Ariel examina a luneta de perto.',
          'De costas, Ariel olha pela luneta: os pontos, juntos, formam uma paisagem com uma vela e o mar.'
        ],
        trans: [
          'Ariel: Que lugar é esse?',
          'Ariel: Espera, isso é... uma lupa?',
          'Ariel: Ummm, tem algo escrito aqui. · Escrito na luneta: Use-me para aproximar e ver o todo com clareza.',
          'Ariel: Uau...'
        ]
      }
    },
    {
      id: 'cont',
      nome: 'Continuidade',
      definicao: 'Impressão visual de como as partes se sucedem por meio da organização perceptiva da forma de modo coerente.',
      forma: 'width: 36px; height: 20px; border-top: 5px solid #21232F; border-radius: 50% 50% 0 0',
      hq: {
        titulo: 'Lei da Continuidade',
        src: '../imagensPragnanz/hq-continuidade.jpg',
        larguraTotal: 2468,
        alturaTotal: 3446,
        quadros: [[0, 0, 1, 1]],
        alt: ['Ariel salta de barco em barco, todos a vela, ao longo de uma grande onda em espiral.'],
        trans: ['Ariel: Nesse mar de continuidade, sigo o meu caminho até o final desse reino!']
      }
    },
    {
      id: 'dest',
      nome: 'Destino comum',
      definicao: 'Elementos que se movem juntos, na mesma direção, tendem a ser percebidos como um grupo.',
      forma: 'width: 34px; height: 30px; background: linear-gradient(#21232F 0 0) 0 4px / 8px 8px no-repeat, linear-gradient(#21232F 0 0) 13px 4px / 8px 8px no-repeat, linear-gradient(#21232F 0 0) 26px 4px / 8px 8px no-repeat, linear-gradient(#21232F 0 0) 0 20px / 34px 4px no-repeat',
      hq: {
        titulo: 'Destino comum e unidade',
        src: '../imagensPragnanz/hq-destino-comum.jpg',
        larguraTotal: 2480,
        alturaTotal: 3508,
        quadros: [[0, 0, 1, 0.27], [0, 0.278, 0.316, 0.272], [0.335, 0.278, 0.335, 0.272], [0.678, 0.278, 0.322, 0.272], [0, 0.55, 1, 0.45]],
        alt: [
          'Ariel, num barco a vela num mar escuro sob um céu amarelo, abre os braços.',
          'Ariel coça a cabeça segurando o caderno.',
          'Ariel bate na testa, surpreso.',
          'Ariel folheia o caderno e as páginas começam a voar.',
          'As páginas voam juntas e formam uma vela que leva Ariel, sobre um fundo roxo e amarelo.'
        ],
        trans: [
          'Ariel: Espera, então é só isso? Não pode ser! O meu destino não pode terminar aqui!',
          'Ariel: Eu segui cada parte desse todo para criar uma unidade de aventuras, como não consegui chegar ao meu objetivo?',
          'Ariel: Mas é claro! O todo é diferente da soma das partes! Isso é Gestalt!',
          '(Ariel folheia o caderno, sem fala.)',
          'Ariel: Isso meus amigos, é que eu chamo de um belo destino comum. · Ariel: E assim, finalizamos nossa jornada pelas leis da Gestalt!'
        ]
      }
    }
  ];

  const trilha = selecionar('.trilha', secaoLeis);
  const demo = selecionar('.demo', secaoLeis);
  const botaoDemo = selecionar('#demo-botao', secaoLeis);
  const mensagemDemo = selecionar('#demo-msg', secaoLeis);

  let leisVisitadas = lerLista('pragnanz.leis').filter(indice => indice >= 0 && indice < leis.length);
  if (!leisVisitadas.includes(0)) leisVisitadas.push(0);

  let indiceAtual = 0;
  const estadoDemo = {};

  const botoesLeis = leis.map((lei, indice) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'parada';
    botao.setAttribute('aria-controls', 'painel-lei');
    botao.innerHTML = `<span class="pt-porta" aria-hidden="true"><span class="pt-folha"><span style="display: block; ${lei.forma}"></span></span></span><span class="nome">${indice + 1}. ${lei.nome}</span><span class="vis"></span>`;
    botao.addEventListener('click', () => selecionarLei(indice));
    trilha.appendChild(botao);
    return botao;
  });

  const leitorLeis = criarQuadrinho(selecionar('#hq-lei', secaoLeis), {
    rotulo: `Quadrinho · ${leis[0].nome}`,
    ...leis[0].hq
  });

  /**
   * Faz: gera uma grade de 4 linhas por 6 colunas aplicando uma função construtora para cada célula.
   * Recebe: `gerador` (função que recebe `(linha, coluna)` e retorna a configuração da célula).
   * Devolve: array com 24 itens gerados.
   */
  function montarGrade(gerador) {
    const itens = [];
    for (let linha = 0; linha < 4; linha++) {
      for (let coluna = 0; coluna < 6; coluna++) {
        itens.push(gerador(linha, coluna));
      }
    }
    return itens;
  }

  /**
   * Faz: insere elementos circulares (`span.dot`) no palco de demonstração a partir de uma lista de posições e classes.
   * Recebe: `listaPontos` (array de objetos com `estilo` e opcionalmente `classe`).
   * Devolve: nada.
   */
  function renderizarPontos(listaPontos) {
    listaPontos.forEach(ponto => {
      const span = document.createElement('span');
      span.className = 'dot' + (ponto.classe ? ` ${ponto.classe}` : '');
      span.style.cssText = ponto.estilo;
      demo.appendChild(span);
    });
  }

  /**
   * Faz: renderiza a demonstração visual interativa correspondente à lei da Gestalt selecionada, alternando entre estado inicial e destacado e atualizando rótulos, botão e mensagem explicativa.
   * Recebe: nada.
   * Devolve: nada.
   */
  function desenharDemonstracao() {
    const lei = leis[indiceAtual];
    const ativa = !!estadoDemo[lei.id];
    demo.innerHTML = '';

    let rotuloBotao = '';
    let textoExplicacao = '';
    let descricaoAria = '';

    if (lei.id === 'seme') {
      renderizarPontos(montarGrade((linha, coluna) => ({
        estilo: `left: calc(50% - 138px + ${coluna * 46}px); top: ${40 + linha * 46}px; background: ${ativa && coluna % 2 ? '#EFDD2A' : '#21232F'}; border: 3px solid #21232F`
      })));
      rotuloBotao = ativa ? 'Voltar aos pontos iguais' : 'Pintar colunas alternadas';
      textoExplicacao = ativa
        ? 'Agora você vê colunas. A cor igual agrupa os pontos, mesmo com o espaçamento igual.'
        : 'Pontos iguais e igualmente espaçados: nenhum grupo se destaca. Pinte as colunas e compare.';
      descricaoAria = ativa
        ? 'Grade de pontos com colunas alternadas em amarelo e preto.'
        : 'Grade de pontos pretos iguais.';
    } else if (lei.id === 'prox') {
      renderizarPontos(montarGrade((linha, coluna) => ({
        estilo: `left: calc(50% - 138px + ${ativa ? coluna * 34 + Math.floor(coluna / 2) * 40 - 10 : coluna * 46}px); top: ${40 + linha * 46}px`
      })));
      rotuloBotao = ativa ? 'Espaçar igualmente' : 'Aproximar de dois em dois';
      textoExplicacao = ativa
        ? 'Os mesmos 24 pontos agora formam três faixas: o que está perto vira uma unidade.'
        : 'Com espaçamento igual, você vê uma grade. Aproxime as colunas de duas em duas.';
      descricaoAria = ativa
        ? 'Pontos agrupados em três pares de colunas.'
        : 'Grade regular de pontos.';
    } else if (lei.id === 'dest') {
      renderizarPontos(montarGrade((linha, coluna) => ({
        classe: ativa && coluna % 3 === 1 ? 'sobe' : '',
        estilo: `left: calc(50% - 138px + ${coluna * 46}px); top: ${40 + linha * 46}px`
      })));
      rotuloBotao = ativa ? 'Parar o movimento' : 'Mover algumas colunas';
      textoExplicacao = ativa
        ? 'As colunas que se movem juntas saltam aos olhos como um grupo, mesmo sendo iguais às outras.'
        : 'Todos os pontos parados parecem uma única grade. Faça algumas colunas se moverem juntas.';
      descricaoAria = ativa
        ? 'Duas colunas de pontos sobem e descem juntas.'
        : 'Grade de pontos parados.';
    } else if (lei.id === 'preg') {
      demo.innerHTML = `<svg viewBox="0 0 300 200" width="300" height="200" aria-hidden="true"><circle cx="${ativa ? 80 : 125}" cy="100" r="62" fill="none" stroke="#21232F" stroke-width="6"></circle><rect x="${ativa ? 170 : 120}" y="45" width="110" height="110" fill="none" stroke="#831EFF" stroke-width="6"></rect></svg>`;
      rotuloBotao = ativa ? 'Sobrepor de novo' : 'Separar as formas';
      textoExplicacao = ativa
        ? 'Você vê um círculo e um quadrado, formas simples e equilibradas.'
        : 'O que você vê aqui: uma figura complexa ou formas simples organizadas?';
      descricaoAria = ativa ? 'Círculo e quadrado separados.' : 'Círculo e quadrado sobrepostos.';
    } else if (lei.id === 'fech') {
      demo.innerHTML = `<svg viewBox="0 0 300 220" width="300" height="220" aria-hidden="true"><circle cx="60" cy="175" r="34" fill="#21232F"></circle><circle cx="240" cy="175" r="34" fill="#21232F"></circle><circle cx="150" cy="30" r="34" fill="#21232F"></circle><polygon points="150,30 240,175 60,175" fill="#FFFFFF"></polygon><polygon points="150,30 240,175 60,175" fill="none" stroke="${ativa ? '#831EFF' : 'transparent'}" stroke-width="4" stroke-dasharray="10 8"></polygon></svg>`;
      rotuloBotao = ativa ? 'Esconder o contorno' : 'Mostrar o contorno';
      textoExplicacao = ativa
        ? 'O triângulo nunca foi desenhado: sua mente preencheu os espaços entre os círculos.'
        : 'Três círculos com cortes sugerem um triângulo entre eles. Você consegue percebê-lo?';
      descricaoAria = ativa ? 'Triângulo tracejado sobre os círculos.' : 'Três círculos com recortes.';
    } else if (lei.id === 'cont') {
      demo.innerHTML = `<svg viewBox="0 0 320 220" width="320" height="220" aria-hidden="true"><path d="M20 30 C 140 30, 180 190, 300 190" fill="none" stroke="${ativa ? '#831EFF' : '#21232F'}" stroke-width="10" stroke-linecap="round"></path><path d="M20 190 C 140 190, 180 30, 300 30" fill="none" stroke="${ativa ? '#EFDD2A' : '#21232F'}" stroke-width="10" stroke-linecap="round"></path></svg>`;
      rotuloBotao = ativa ? 'Voltar ao preto' : 'Pintar cada linha';
      textoExplicacao = ativa
        ? 'São duas curvas contínuas que se cruzam: o olhar acompanha o trajeto mais coerente.'
        : 'Você percebe duas curvas contínuas que se cruzam ou segmentos isolados?';
      descricaoAria = ativa ? 'Duas curvas destacadas em roxo e amarelo.' : 'Duas curvas pretas que se cruzam.';
    }

    demo.setAttribute('aria-label', descricaoAria);
    botaoDemo.textContent = rotuloBotao;
    botaoDemo.setAttribute('aria-pressed', String(ativa));
    mensagemDemo.textContent = textoExplicacao;
    mensagemDemo.classList.toggle('ok', ativa);
  }

  /**
   * Faz: seleciona uma lei da Gestalt pelo índice, registra a visita no armazenamento local, atualiza o painel, troca o quadrinho exibido e acende a lâmpada "leis" ao visitar todas as 6 leis.
   * Recebe: `indice` (número inteiro de 0 a 5).
   * Devolve: nada.
   */
  function selecionarLei(indice) {
    indiceAtual = indice;
    if (!leisVisitadas.includes(indice)) {
      leisVisitadas.push(indice);
      gravarArmazenamento('pragnanz.leis', leisVisitadas);
    }

    const lei = leis[indice];
    botoesLeis.forEach((botao, pos) => {
      const visitada = leisVisitadas.includes(pos);
      botao.setAttribute('aria-pressed', String(pos === indice));
      botao.classList.toggle('visitada', visitada);
      selecionar('.vis', botao).textContent = visitada && pos !== indice ? '✓ lida' : '';
    });

    selecionar('#lei-num').textContent = indice + 1;
    selecionar('#lei-prog').textContent = `${leisVisitadas.length} de 6 leis visitadas`;
    selecionar('#lei-nome').textContent = lei.nome;
    selecionar('#lei-def').textContent = lei.definicao;
    selecionar('#lei-ant').disabled = indice === 0;
    selecionar('#lei-prox').disabled = indice === leis.length - 1;

    leitorLeis.trocar({
      rotulo: `Quadrinho · ${lei.nome}`,
      ...lei.hq
    });

    desenharDemonstracao();
    if (leisVisitadas.length === leis.length) acenderLampada('leis');
  }

  botaoDemo.addEventListener('click', () => {
    const id = leis[indiceAtual].id;
    estadoDemo[id] = !estadoDemo[id];
    desenharDemonstracao();
  });

  selecionar('#lei-ant').addEventListener('click', () => {
    if (indiceAtual > 0) selecionarLei(indiceAtual - 1);
  });

  selecionar('#lei-prox').addEventListener('click', () => {
    if (indiceAtual < leis.length - 1) selecionarLei(indiceAtual + 1);
  });

  selecionarLei(0);

  const botaoTira = selecionar('#tira1-botao');
  const figuraTira = selecionar('#hq-tira1');
  let tiraInicializada = false;

  botaoTira.addEventListener('click', () => {
    const abrir = figuraTira.hidden;
    figuraTira.hidden = !abrir;
    botaoTira.setAttribute('aria-expanded', String(abrir));
    botaoTira.textContent = abrir ? 'Fechar a tira' : 'Ler a tira extra';

    if (abrir && !tiraInicializada) {
      tiraInicializada = true;
      criarQuadrinho(figuraTira, {
        rotulo: 'Tira extra · O baú gestáltico',
        titulo: 'O baú gestáltico',
        src: '../imagensPragnanz/tira-ctd-1.jpg',
        larguraTotal: 2480,
        alturaTotal: 7125,
        quadros: [
          [0.03, 0.01, 0.465, 0.112], [0.51, 0.01, 0.467, 0.112],
          [0.03, 0.125, 0.465, 0.112], [0.51, 0.125, 0.467, 0.112],
          [0, 0.24, 1, 0.255],
          [0.04, 0.51, 0.45, 0.11], [0.51, 0.51, 0.45, 0.11],
          [0.04, 0.625, 0.45, 0.11], [0.51, 0.625, 0.45, 0.11],
          [0.04, 0.742, 0.45, 0.108], [0.51, 0.742, 0.45, 0.108],
          [0, 0.872, 1, 0.128]
        ],
        alt: [
          'Ariel procura algo no escritório, coçando a cabeça.',
          'Close de Ariel desconfiado, diante da estante.',
          'Ariel aponta para um baú de tampa ondulada.',
          'Ariel mergulha de cabeça dentro do baú.',
          'Ariel cai em meio a vários chapéus voando; abaixo, corre num cenário rosa.',
          'Ariel corre atrás do chapéu num cenário de cores chapadas.',
          'Ariel e o chapéu desenhados com quadradinhos, sobre um fundo de quadrados.',
          'Ariel e o chapéu desenhados com listras verticais.',
          'Ariel e o chapéu só em silhueta preta e branca.',
          'Ariel e o chapéu desenhados com espirais.',
          'Ariel e o chapéu só com contorno tracejado, sobre fundo amarelo.',
          'Ariel sai do baú, feliz, de braços abertos e com o chapéu na cabeça.'
        ],
        trans: [
          'Ariel: Onde foi que o meu chapéu foi parar...',
          'Ariel: Só se ele estiver no...',
          'Ariel: ...Baú gestáltico!',
          '(Ariel mergulha no baú, sem fala.)',
          'Ariel: Tenho que ser ágil, antes que as leis da Gestalt me deformem permanentemente! · Corre Ariel, corre!',
          '(sem fala)', '(sem fala)', '(sem fala)', '(sem fala)', '(sem fala)', '(sem fala)',
          '(Ariel comemora, sem fala.)'
        ]
      });
    }
  });
});