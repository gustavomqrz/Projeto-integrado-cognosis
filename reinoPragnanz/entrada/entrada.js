/**
 * Faz: inicializa os laboratórios interativos da Entrada do Reino de Prägnanz após o carregamento do DOM, registrando a sala atual e ativando as dinâmicas de organização do todo, figura-fundo e fenômeno phi.
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener('DOMContentLoaded', () => {
  NucleoPragnanz.iniciarSala('entrada');

  const { selecionar, selecionarTodos, acenderLampada } = NucleoPragnanz;
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Faz: configura e controla o laboratório "Das partes ao todo", permitindo interpolar peças geométricas entre posições dispersas e a formação de um rosto via controle deslizante ou botões de atalho.
   * Recebe: nada.
   * Devolve: nada.
   */
  (() => {
    const lab = selecionar('#lab-todo');
    if (!lab) return;

    const palco = selecionar('.palco-todo', lab);
    const controle = selecionar('#org', lab);
    const porcentagem = selecionar('#org-pct', lab);
    const mensagem = selecionar('.msg', lab);

    const estiloArco = 'width: 220px; height: 220px; border: 12px solid transparent; border-top-color: #21232F; border-radius: 50%';
    const estiloOlho = 'width: 34px; height: 34px; border-radius: 50%; background: #831EFF; border: 4px solid #21232F';
    const estiloBoca = 'width: 86px; height: 44px; border: 10px solid transparent; border-bottom-color: #21232F; border-radius: 0 0 60px 60px';

    const pecas = [
      { solta: [10, 20, -70], rosto: [50, 50, 0], estilo: estiloArco },
      { solta: [150, 170, 50], rosto: [50, 50, 90], estilo: estiloArco },
      { solta: [-60, 150, 140], rosto: [50, 50, 180], estilo: estiloArco },
      { solta: [130, -40, 220], rosto: [50, 50, 270], estilo: estiloArco },
      { solta: [250, 40, 0], rosto: [112, 118, 0], estilo: estiloOlho },
      { solta: [30, 250, 0], rosto: [176, 118, 0], estilo: estiloOlho },
      { solta: [210, 250, -120], rosto: [118, 168, 0], estilo: estiloBoca }
    ];

    const elementosPecas = pecas.map(peca => {
      const elemento = document.createElement('div');
      elemento.className = 'peca';
      elemento.style.cssText = peca.estilo;
      palco.append(elemento);
      return elemento;
    });

    /**
     * Faz: atualiza a posição e a rotação de cada peça no palco conforme o percentual de organização informado, sincronizando texto, acessibilidade e o acendimento da lâmpada "todo".
     * Recebe: `valor` (número de 0 a 100 indicando a organização das partes).
     * Devolve: nada.
     */
    function desenharOrganizacao(valor) {
      const progresso = valor / 100;

      pecas.forEach((peca, indice) => {
        const x = peca.solta[0] + (peca.rosto[0] - peca.solta[0]) * progresso;
        const y = peca.solta[1] + (peca.rosto[1] - peca.solta[1]) * progresso;
        const rotacao = peca.solta[2] + (peca.rosto[2] - peca.solta[2]) * progresso;

        Object.assign(elementosPecas[indice].style, {
          left: `${x}px`,
          top: `${y}px`,
          transform: `rotate(${rotacao}deg)`
        });
      });

      controle.value = valor;
      porcentagem.textContent = `${valor}%`;
      palco.setAttribute('aria-label', progresso >= 0.9
        ? 'As peças formam um rosto.'
        : 'Peças soltas: arcos, dois círculos e uma curva.');

      mensagem.classList.toggle('ok', progresso >= 0.9);
      mensagem.textContent = progresso < 0.3
        ? 'Aqui só há partes soltas: arcos, dois círculos e uma curva. Olhar cada parte sozinha não diz o que elas são.'
        : progresso < 0.9
          ? 'As partes começam a se organizar... já dá para adivinhar o que formam?'
          : 'Um rosto! As mesmas partes, organizadas, viram um todo com sentido. A Gestalt diz que percebemos primeiro o todo organizado.';

      if (progresso >= 0.9) acenderLampada('todo');
    }

    controle.addEventListener('input', () => desenharOrganizacao(parseInt(controle.value, 10) || 0));
    selecionar('[data-todo="partes"]', lab).addEventListener('click', () => desenharOrganizacao(0));
    selecionar('[data-todo="todo"]', lab).addEventListener('click', () => desenharOrganizacao(100));
    desenharOrganizacao(0);
  })();

  /**
   * Faz: configura e controla o laboratório "Figura e fundo" baseado na ilusão de Rubin, alternando as cores de destaque entre o vaso central e os dois perfis laterais e registrando quando ambas as leituras são vistas.
   * Recebe: nada.
   * Devolve: nada.
   */
  (() => {
    const lab = selecionar('#lab-vaso');
    if (!lab) return;

    const fundo = selecionar('#vaso-fundo', lab);
    const figura = selecionar('#vaso-figura', lab);
    const svg = selecionar('.palco-vaso svg', lab);
    const mensagem = selecionar('.msg', lab);
    const botaoVaso = selecionar('[data-vaso="vaso"]', lab);
    const botaoRostos = selecionar('[data-vaso="rostos"]', lab);
    const leiturasVistas = new Set();

    /**
     * Faz: aplica o esquema visual correspondente à leitura escolhida, atualiza os estados dos botões e acende a lâmpada "vaso" quando as duas percepções forem exploradas.
     * Recebe: `modo` (identificador da leitura: `"vaso"` ou `"rostos"`).
     * Devolve: nada.
     */
    function alternarLeitura(modo) {
      leiturasVistas.add(modo);
      fundo.setAttribute('fill', modo === 'rostos' ? '#EFDD2A' : '#21232F');
      figura.setAttribute('fill', modo === 'rostos' ? '#21232F' : '#EFDD2A');
      botaoVaso.setAttribute('aria-pressed', String(modo === 'vaso'));
      botaoRostos.setAttribute('aria-pressed', String(modo === 'rostos'));
      svg.setAttribute('aria-label', modo === 'vaso'
        ? 'Ilusão de Rubin com o vaso central destacado.'
        : 'Ilusão de Rubin com os dois perfis de rosto destacados.');

      const viuAmbas = leiturasVistas.size === 2;
      mensagem.classList.toggle('ok', viuAmbas);
      mensagem.textContent = viuAmbas
        ? 'Você viu os dois! A mesma imagem tem duas leituras, mas não dá para ver as duas ao mesmo tempo: o que vira figura empurra o resto para o fundo.'
        : 'Agora tente enxergar a outra leitura.';

      if (viuAmbas) acenderLampada('vaso');
    }

    botaoVaso.addEventListener('click', () => alternarLeitura('vaso'));
    botaoRostos.addEventListener('click', () => alternarLeitura('rostos'));
  })();

  /**
   * Faz: configura e controla o laboratório do "Fenômeno phi", alternando a opacidade de dois pontos fixos conforme o intervalo em milissegundos, permitindo pausar e avaliando a resposta do usuário.
   * Recebe: nada.
   * Devolve: nada.
   */
  (() => {
    const lab = selecionar('#lab-phi');
    if (!lab) return;

    const [pontoA, pontoB] = selecionarTodos('.ponto', lab);
    const controleMs = selecionar('#ms', lab);
    const valorMs = selecionar('#ms-val', lab);
    const botaoPausa = selecionar('[data-phi="pausa"]', lab);
    const botoesResposta = selecionarTodos('[data-resposta]', lab);
    const mensagem = selecionar('.msg', lab);

    let intervaloMs = parseInt(controleMs.value, 10) || 400;
    let pausado = reduzirMovimento;
    let alternancia = 0;
    let respostaAluno = '';
    let temporizadorPasso = null;

    /**
     * Faz: sincroniza o atributo `aria-pressed` dos botões de resposta com a opção atualmente selecionada pelo usuário.
     * Recebe: nada.
     * Devolve: nada.
     */
    function atualizarEstadoBotoes() {
      botoesResposta.forEach(botao => {
        botao.setAttribute('aria-pressed', String(botao.dataset.resposta === respostaAluno));
      });
    }

    /**
     * Faz: avalia a percepção relatada pelo usuário em relação ao intervalo atual entre flashes, atualiza a mensagem de retorno e acende a lâmpada "phi" quando o fenômeno phi é identificado na faixa adequada.
     * Recebe: nada.
     * Devolve: nada.
     */
    function avaliarPercepcao() {
      let texto = 'Observe os pontos e escolha o que você percebe.';
      let acertou = false;

      if (!respostaAluno) {
        if (pausado && reduzirMovimento) {
          texto = 'A animação está pausada porque seu sistema pede menos movimento. Toque em Continuar para ver os flashes.';
        }
      } else if (respostaAluno === 'move') {
        if (intervaloMs >= 60 && intervaloMs <= 250) {
          texto = 'Isso é o fenômeno phi! Nada se move: são duas imagens paradas, e a sua mente completa o movimento entre elas.';
          acertou = true;
        } else {
          texto = 'Com esse intervalo, a maioria das pessoas não vê movimento. Experimente algo entre 60 e 250 ms e compare.';
        }
      } else if (respostaAluno === 'pisca' && intervaloMs > 250) {
        texto = 'É o esperado com intervalos longos: dois pontos piscando. Diminua o intervalo e observe de novo.';
      } else if (respostaAluno === 'juntos' && intervaloMs < 60) {
        texto = 'Com intervalos muito curtos, os dois parecem acesos juntos. Aumente um pouco o intervalo.';
      } else {
        texto = 'Ajuste o intervalo e observe de novo: em que ponto a percepção muda?';
      }

      mensagem.textContent = texto;
      mensagem.classList.toggle('ok', acertou);
      if (acertou) acenderLampada('phi');
    }

    /**
     * Faz: agenda e executa o próximo ciclo de alternância de opacidade entre os dois pontos no palco, respeitando o estado de pausa e o intervalo atual.
     * Recebe: nada.
     * Devolve: nada.
     */
    function agendarPasso() {
      clearTimeout(temporizadorPasso);
      temporizadorPasso = setTimeout(() => {
        if (!pausado) {
          alternancia = 1 - alternancia;
          pontoA.style.opacity = alternancia ? '0.06' : '1';
          pontoB.style.opacity = alternancia ? '1' : '0.06';
        }
        agendarPasso();
      }, intervaloMs);
    }

    controleMs.addEventListener('input', () => {
      intervaloMs = parseInt(controleMs.value, 10) || 400;
      valorMs.textContent = intervaloMs;
      avaliarPercepcao();
      agendarPasso();
    });

    botaoPausa.addEventListener('click', () => {
      pausado = !pausado;
      botaoPausa.textContent = pausado ? 'Continuar' : 'Pausar';
      avaliarPercepcao();
    });

    botoesResposta.forEach(botao => {
      botao.addEventListener('click', () => {
        respostaAluno = botao.dataset.resposta;
        atualizarEstadoBotoes();
        avaliarPercepcao();
      });
    });

    botaoPausa.textContent = pausado ? 'Continuar' : 'Pausar';
    pontoB.style.opacity = '0.06';
    atualizarEstadoBotoes();
    avaliarPercepcao();
    agendarPasso();
  })();
});