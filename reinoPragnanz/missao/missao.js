/**
 * Faz: inicializa as interações da sala Exemplos e missão do Reino de Prägnanz após o carregamento do DOM, registrando a visita à sala e ativando a galeria de cartazes, o controle de leituras e a revelação da palavra secreta.
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener('DOMContentLoaded', () => {
  NucleoPragnanz.iniciarSala('missao');

  const { selecionar, selecionarTodos, lerArmazenamento, gravarArmazenamento, lerLista } = NucleoPragnanz;

  /**
   * Faz: configura e controla a galeria interativa de 8 cartazes, permitindo navegar por botões, miniaturas ou setas do teclado e marcar as leis da Gestalt identificadas em cada peça com persistência local.
   * Recebe: nada.
   * Devolve: nada.
   */
  (() => {
    const galeria = selecionar('#galeria');
    if (!galeria) return;

    const cartazes = [
      { src: '../imagensPragnanz/cartaz-1.jpg', alt: 'Cartaz com ilustração geométrica em roxo, amarelo e tinta.', turma: 'Semelhança e proximidade' },
      { src: '../imagensPragnanz/cartaz-2.jpg', alt: 'Cartaz com composição de formas e espaços em branco.', turma: 'Fechamento e figura-fundo' },
      { src: '../imagensPragnanz/cartaz-3.jpg', alt: 'Cartaz com repetição rítmica e contraste cromático.', turma: 'Semelhança e ritmo' },
      { src: '../imagensPragnanz/cartaz-4.jpg', alt: 'Cartaz com linhas contínuas guiando o olhar.', turma: 'Continuidade' },
      { src: '../imagensPragnanz/cartaz-5.jpg', alt: 'Cartaz com agrupamento espacial de elementos.', turma: 'Proximidade e pregnância' },
      { src: '../imagensPragnanz/cartaz-6.jpg', alt: 'Cartaz com elementos voltados para o mesmo sentido.', turma: 'Destino comum e unidade' },
      { src: '../imagensPragnanz/cartaz-7.jpg', alt: 'Cartaz com síntese visual de formas simples.', turma: 'Pregnância da forma' },
      { src: '../imagensPragnanz/cartaz-8.jpg', alt: 'Cartaz com contraste entre figura principal e fundo.', turma: 'Figura-fundo e fechamento' }
    ];

    const opcoesLeis = ['Pregnância', 'Semelhança', 'Fechamento', 'Proximidade', 'Continuidade', 'Destino comum', 'Unidade', 'Figura-fundo'];

    const imagemCartaz = selecionar('.parede img', galeria);
    const numeroCartaz = selecionar('#cartaz-n', galeria);
    const areaMiniaturas = selecionar('.miniaturas', galeria);
    const areaChips = selecionar('.chips', galeria);
    const resumoTurma = selecionar('#cartaz-resumo', galeria);

    let marcacoes = lerArmazenamento('pragnanz.cartazes', {});
    if (!marcacoes || typeof marcacoes !== 'object') marcacoes = {};

    let indiceAtual = 0;

    const botoesChips = opcoesLeis.map((nomeLei) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.textContent = nomeLei;
      chip.addEventListener('click', () => {
        const listaAtual = Array.isArray(marcacoes[indiceAtual]) ? [...marcacoes[indiceAtual]] : [];
        const existe = listaAtual.includes(nomeLei);
        marcacoes[indiceAtual] = existe
          ? listaAtual.filter((item) => item !== nomeLei)
          : [...listaAtual, nomeLei];
        gravarArmazenamento('pragnanz.cartazes', marcacoes);
        renderizarCartaz();
      });
      areaChips.appendChild(chip);
      return chip;
    });

    const botoesMiniaturas = cartazes.map((cartaz, indice) => {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'min';
      botao.setAttribute('aria-label', `Cartaz ${indice + 1}`);
      botao.innerHTML = `<img src="${cartaz.src}" alt="">`;
      botao.addEventListener('click', () => {
        indiceAtual = indice;
        renderizarCartaz();
      });
      areaMiniaturas.appendChild(botao);
      return botao;
    });

    /**
     * Faz: atualiza a imagem em destaque, o contador, as miniaturas, os chips de leis e o resumo comparativo referentes ao cartaz ativo.
     * Recebe: nada.
     * Devolve: nada.
     */
    function renderizarCartaz() {
      const cartaz = cartazes[indiceAtual];
      const selecionadas = Array.isArray(marcacoes[indiceAtual]) ? marcacoes[indiceAtual] : [];

      imagemCartaz.src = cartaz.src;
      imagemCartaz.alt = cartaz.alt;
      numeroCartaz.textContent = String(indiceAtual + 1);

      botoesMiniaturas.forEach((botao, indice) => {
        const listaItem = Array.isArray(marcacoes[indice]) ? marcacoes[indice] : [];
        botao.setAttribute('aria-current', indice === indiceAtual ? 'true' : 'false');
        botao.classList.toggle('marcado', listaItem.length > 0);
      });

      botoesChips.forEach((chip) => {
        chip.setAttribute('aria-pressed', String(selecionadas.includes(chip.textContent)));
      });

      resumoTurma.textContent = selecionadas.length
        ? `Você marcou: ${selecionadas.join(', ')}. A turma costuma destacar: ${cartaz.turma}.`
        : `A turma costuma destacar: ${cartaz.turma}.`;
    }

    selecionar('#cartaz-ant', galeria).addEventListener('click', () => {
      indiceAtual = (indiceAtual - 1 + cartazes.length) % cartazes.length;
      renderizarCartaz();
    });

    selecionar('#cartaz-prox', galeria).addEventListener('click', () => {
      indiceAtual = (indiceAtual + 1) % cartazes.length;
      renderizarCartaz();
    });

    galeria.addEventListener('keydown', (evento) => {
      if (evento.key === 'ArrowRight') {
        evento.preventDefault();
        indiceAtual = (indiceAtual + 1) % cartazes.length;
        renderizarCartaz();
      } else if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        indiceAtual = (indiceAtual - 1 + cartazes.length) % cartazes.length;
        renderizarCartaz();
      }
    });

    renderizarCartaz();
  })();

  /**
   * Faz: configura os botões de marcação de leitura dos textos recomendados, salvando o progresso no armazenamento local e atualizando o contador.
   * Recebe: nada.
   * Devolve: nada.
   */
  (() => {
    const botoesLeitura = selecionarTodos('[data-lido]');
    const resumoLeitura = selecionar('#leituras-resumo');
    if (!botoesLeitura.length) return;

    let lidos = lerLista('pragnanz.lidos');

    /**
     * Faz: sincroniza o estado visual, o `aria-pressed` e o rótulo de cada botão de leitura, além do texto de resumo da seção.
     * Recebe: nada.
     * Devolve: nada.
     */
    function atualizarLeituras() {
      botoesLeitura.forEach((botao) => {
        const marcado = lidos.includes(botao.dataset.lido);
        botao.setAttribute('aria-pressed', String(marcado));
        selecionar('.rot', botao).textContent = marcado ? 'Lido' : 'Marcar como lido';
      });
      if (resumoLeitura) {
        resumoLeitura.textContent = `${lidos.length} de ${botoesLeitura.length} textos marcados como lidos neste navegador.`;
      }
    }

    botoesLeitura.forEach((botao) => {
      botao.addEventListener('click', () => {
        const codigo = botao.dataset.lido;
        lidos = lidos.includes(codigo)
          ? lidos.filter((item) => item !== codigo)
          : [...lidos, codigo];
        gravarArmazenamento('pragnanz.lidos', lidos);
        atualizarLeituras();
      });
    });

    atualizarLeituras();
  })();

  /**
   * Faz: controla a exibição do resumo das lâmpadas na missão final, libera a área da palavra secreta quando todas as 4 lâmpadas estiverem acesas e permite revelar ou copiar o código da jornada.
   * Recebe: nada.
   * Devolve: nada.
   */
  (() => {
    const botaoLampadas = selecionar('#ver-lampadas');
    const listaResumoLampadas = selecionar('#resumo-lampadas');
    const areaPalavraSecreta = selecionar('#area-palavra-secreta');
    const botaoRevelar = selecionar('#revelar-palavra-secreta');
    const caixaPalavraSecreta = selecionar('#caixa-palavra-secreta');
    const botaoCopiar = selecionar('#copiar-palavra-secreta');
    const elementoCodigo = selecionar('#codigo-palavra-secreta');
    const statusCopia = selecionar('#status-palavra-secreta');

    const idsLampadas = ['todo', 'vaso', 'phi', 'leis'];

    /**
     * Faz: verifica se todas as 4 lâmpadas de insight da jornada já foram acesas e persistidas no armazenamento local.
     * Recebe: nada.
     * Devolve: booleano indicando se todas as lâmpadas estão acesas.
     */
    function todasLampadasAcesas() {
      const salvas = lerLista('pragnanz.lampadas');
      return idsLampadas.every((id) => salvas.includes(id));
    }

    /**
     * Faz: exibe ou oculta a seção da palavra secreta conforme o estado das lâmpadas e redefine o painel de revelação caso fiquem pendentes.
     * Recebe: nada.
     * Devolve: nada.
     */
    function atualizarBotaoPalavraSecreta() {
      if (!areaPalavraSecreta) return;
      const liberada = todasLampadasAcesas();
      areaPalavraSecreta.hidden = !liberada;
      if (!liberada && caixaPalavraSecreta && botaoRevelar) {
        caixaPalavraSecreta.hidden = true;
        botaoRevelar.setAttribute('aria-expanded', 'false');
        botaoRevelar.textContent = 'Revelar palavra secreta';
      }
    }

    if (botaoLampadas && listaResumoLampadas) {
      botaoLampadas.addEventListener('click', () => {
        const mostrar = listaResumoLampadas.hidden;
        listaResumoLampadas.hidden = !mostrar;
        botaoLampadas.setAttribute('aria-expanded', String(mostrar));
        atualizarBotaoPalavraSecreta();
      });
    }

    if (botaoRevelar && caixaPalavraSecreta) {
      botaoRevelar.addEventListener('click', () => {
        const exibindo = !caixaPalavraSecreta.hidden;
        caixaPalavraSecreta.hidden = exibindo;
        botaoRevelar.setAttribute('aria-expanded', String(!exibindo));
        botaoRevelar.textContent = exibindo ? 'Revelar palavra secreta' : 'Ocultar palavra secreta';
        if (statusCopia) statusCopia.textContent = '';
      });
    }

    if (botaoCopiar && elementoCodigo) {
      botaoCopiar.addEventListener('click', async () => {
        const palavra = elementoCodigo.textContent.trim();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(palavra);
          } else {
            const campoTemporario = document.createElement('textarea');
            campoTemporario.value = palavra;
            document.body.appendChild(campoTemporario);
            campoTemporario.select();
            document.execCommand('copy');
            campoTemporario.remove();
          }
          if (statusCopia) statusCopia.textContent = 'Palavra secreta copiada!';
        } catch {
          if (statusCopia) statusCopia.textContent = `Palavra secreta: ${palavra}`;
        }
      });
    }

    atualizarBotaoPalavraSecreta();
  })();
});