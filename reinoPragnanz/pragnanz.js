/**
 * Faz: cria o módulo central do Reino de Prägnanz com utilitários de DOM e armazenamento local, controle de salas visitadas, lâmpadas de insight e leitor interativo de quadrinhos.
 * Recebe: nada.
 * Devolve: objeto público `NucleoPragnanz`.
 */
const NucleoPragnanz = (() => {
  /**
   * Faz: busca o primeiro elemento correspondente ao seletor CSS dentro da raiz informada.
   * Recebe: `seletor` (string CSS) e `raiz` (Element ou Document, padrão `document`).
   * Devolve: elemento encontrado ou `null`.
   */
  const selecionar = (seletor, raiz = document) => raiz.querySelector(seletor);

  /**
   * Faz: busca todos os elementos correspondentes ao seletor CSS dentro da raiz informada.
   * Recebe: `seletor` (string CSS) e `raiz` (Element ou Document, padrão `document`).
   * Devolve: array com os elementos encontrados.
   */
  const selecionarTodos = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

  /**
   * Faz: lê e converte de JSON um valor salvo no `localStorage`, devolvendo o valor padrão se estiver ausente ou inválido.
   * Recebe: `chave` (string) e `padrao` (valor de fallback).
   * Devolve: valor desserializado ou `padrao`.
   */
  function lerArmazenamento(chave, padrao) {
    try {
      const valor = JSON.parse(localStorage.getItem(chave));
      return valor == null ? padrao : valor;
    } catch {
      return padrao;
    }
  }

  /**
   * Faz: serializa em JSON e grava um valor no `localStorage`, ignorando falhas de acesso ao armazenamento.
   * Recebe: `chave` (string) e `valor` (valor serializável).
   * Devolve: nada.
   */
  function gravarArmazenamento(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      // Ignora falhas de armazenamento restrito
    }
  }

  /**
   * Faz: recupera uma lista salva no `localStorage`, garantindo o retorno de um array.
   * Recebe: `chave` (string).
   * Devolve: array recuperado ou array vazio.
   */
  function lerLista(chave) {
    const valor = lerArmazenamento(chave, []);
    return Array.isArray(valor) ? valor : [];
  }

  const SALAS = {
    entrada: { nome: 'Entrada', rota: '../entrada/entrada.html' },
    percepcao: { nome: 'Percepção', rota: '../percepcao/percepcao.html' },
    resolucao: { nome: 'Resolução de problemas', rota: '../resolucao_problemas/resolucao_problemas.html' },
    missao: { nome: 'Exemplos e missão', rota: '../missao/missao.html' }
  };

  let salasVisitadas = lerLista('pragnanz.salas');

  /**
   * Faz: registra a visita à sala atual no `localStorage` e sincroniza o estado visual, os textos de leitor de tela e os selos nas portas e no mapa superior.
   * Recebe: `salaAtual` (string com a chave da sala).
   * Devolve: nada.
   */
  function registrarSala(salaAtual) {
    if (SALAS[salaAtual] && !salasVisitadas.includes(salaAtual)) {
      salasVisitadas.push(salaAtual);
      gravarArmazenamento('pragnanz.salas', salasVisitadas);
    }

    selecionarTodos('.mapa .sala').forEach((link) => {
      const sala = link.dataset.sala;
      const visitada = salasVisitadas.includes(sala);
      link.classList.toggle('visitada', visitada);

      if (sala === salaAtual) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }

      const leitorTela = selecionar('.sr', link);
      if (leitorTela) {
        leitorTela.textContent = sala === salaAtual
          ? ' (sala atual)'
          : visitada ? ' (visitada)' : ' (ainda não visitada)';
      }
    });

    selecionarTodos('.porta-card').forEach((card) => {
      const visitada = salasVisitadas.includes(card.dataset.sala);
      card.classList.toggle('visitada', visitada);
      const selo = selecionar('.selo', card);
      if (selo) {
        selo.textContent = visitada ? '✓ visitada' : 'ainda não visitada';
      }
    });
  }

  const LAMPADAS = {
    todo: { nome: 'O todo organizado', onde: 'Entrada', link: '../entrada/entrada.html#lab-todo' },
    vaso: { nome: 'Figura e fundo', onde: 'Entrada', link: '../entrada/entrada.html#lab-vaso' },
    phi: { nome: 'Fenômeno phi', onde: 'Entrada', link: '../entrada/entrada.html#lab-phi' },
    leis: { nome: 'Jornada pelas leis', onde: 'Percepção', link: '../percepcao/percepcao.html#leis' }
  };

  let lampadasAcesas = lerLista('pragnanz.lampadas').filter((id) => LAMPADAS[id]);
  let temporizadorAviso = null;

  /**
   * Faz: atualiza os bulbos do cabeçalho, os contadores totais e a lista de resumo das lâmpadas na tela de missão.
   * Recebe: nada.
   * Devolve: nada.
   */
  function atualizarLampadas() {
    selecionarTodos('.bulbo[data-lamp]').forEach((bulbo) => {
      bulbo.classList.toggle('acesa', lampadasAcesas.includes(bulbo.dataset.lamp));
    });

    selecionarTodos('[data-lampadas-total]').forEach((elemento) => {
      elemento.textContent = String(lampadasAcesas.length);
    });

    const resumo = selecionar('#resumo-lampadas');
    if (!resumo) return;

    resumo.innerHTML = '';
    Object.keys(LAMPADAS).forEach((id) => {
      const lampada = LAMPADAS[id];
      const acesa = lampadasAcesas.includes(id);
      const item = document.createElement('li');
      if (acesa) item.className = 'acesa';

      item.innerHTML = `<svg width="22" height="30" viewBox="0 0 20 28" aria-hidden="true"><path d="M10 1.5C5.3 1.5 1.5 5.3 1.5 10c0 2.9 1.5 5.3 3.5 6.9 1 .8 1.6 2 1.6 3.3h6.8c0-1.3.6-2.5 1.6-3.3 2-1.6 3.5-4 3.5-6.9 0-4.7-3.8-8.5-8.5-8.5z"></path><rect x="6.6" y="21.4" width="6.8" height="4.6" rx="1.4" fill="#FFFFFF"></rect></svg>`
        + `<span class="resumo-lamp-texto"><strong>${lampada.nome}</strong> · ${acesa ? 'acesa' : 'ainda apagada'}</span>`
        + (acesa ? '' : `<a href="${lampada.link}">Ir para ${lampada.onde}</a>`);

      resumo.appendChild(item);
    });
  }

  /**
   * Faz: acende uma lâmpada de insight ainda inativa, salva o progresso no `localStorage`, atualiza a interface e exibe um aviso temporário.
   * Recebe: `id` (string correspondente à chave em `LAMPADAS`).
   * Devolve: nada.
   */
  function acenderLampada(id) {
    if (!LAMPADAS[id] || lampadasAcesas.includes(id)) return;
    lampadasAcesas.push(id);
    gravarArmazenamento('pragnanz.lampadas', lampadasAcesas);
    atualizarLampadas();

    const aviso = selecionar('#aviso-lampada');
    const texto = selecionar('#aviso-lampada-texto');
    if (!aviso || !texto) return;

    texto.textContent = LAMPADAS[id].nome;
    aviso.hidden = false;
    aviso.style.animation = 'none';
    void aviso.offsetWidth;
    aviso.style.animation = '';

    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => {
      aviso.hidden = true;
    }, 3800);
  }

  /**
   * Faz: monta e controla um leitor de quadrinhos interativo dentro do contêiner informado, com navegação por quadros, teclado, toque, visualização da página inteira e transcrição em `<details>`.
   * Recebe: `container` (Element alvo) e `configuracaoInicial` (objeto de configuração do quadrinho).
   * Devolve: objeto com o método `trocar(novaConfiguracao)`.
   */
  function criarQuadrinho(container, configuracaoInicial) {
    container.classList.add('hq');
    container.tabIndex = 0;
    container.setAttribute('role', 'group');
    container.setAttribute('aria-roledescription', 'quadrinho');

    container.innerHTML = `
      <div class="hq-top"><span class="hq-tit"></span><span class="hq-cont" aria-live="polite"></span></div>
      <div class="hq-jan"><img alt=""></div>
      <img class="hq-pag" alt="" hidden>
      <div class="hq-ctl">
        <button class="btn btn-sm btn-t hq-ant" type="button" aria-label="Quadro anterior">◀</button>
        <div class="pontos"></div>
        <button class="btn btn-sm btn-t hq-prox" type="button" aria-label="Próximo quadro">▶</button>
      </div>
      <div class="hq-tog-wrap"><button class="btn btn-sm btn-c hq-tog" type="button" aria-pressed="false">Ver página inteira</button></div>
      <details class="trans"><summary></summary><ol></ol></details>`;

    const janela = selecionar('.hq-jan', container);
    const imagemQuadro = selecionar('.hq-jan img', container);
    const paginaInteira = selecionar('.hq-pag', container);
    const controles = selecionar('.hq-ctl', container);
    const areaBotaoPagina = selecionar('.hq-tog-wrap', container);
    const botaoPagina = selecionar('.hq-tog', container);
    const pontos = selecionar('.pontos', container);

    let configuracao = null;
    let indiceQuadro = 0;
    let modoPaginaInteira = false;

    /**
     * Faz: recorta e posiciona o quadro ativo na janela ou exibe a página inteira, atualizando contadores, indicadores e textos alternativos.
     * Recebe: nada.
     * Devolve: nada.
     */
    function desenhar() {
      const total = configuracao.quadros.length;
      const [x, y, largura, altura] = configuracao.quadros[indiceQuadro];

      selecionar('.hq-tit', container).textContent = configuracao.rotulo;
      selecionar('.hq-cont', container).textContent = total > 1 ? `Quadro ${indiceQuadro + 1} de ${total}` : 'Quadro único';
      container.setAttribute(
        'aria-label',
        `Quadrinho: ${configuracao.titulo}.` + (total > 1 ? ' Use as setas do teclado para mudar de quadro.' : '')
      );

      janela.hidden = modoPaginaInteira;
      paginaInteira.hidden = !modoPaginaInteira;
      botaoPagina.setAttribute('aria-pressed', String(modoPaginaInteira));

      janela.style.aspectRatio = `${Math.round(largura * configuracao.larguraTotal)} / ${Math.round(altura * configuracao.alturaTotal)}`;
      imagemQuadro.style.width = `${100 / largura}%`;
      imagemQuadro.style.height = `${100 / altura}%`;
      imagemQuadro.style.left = `${(-x / largura) * 100}%`;
      imagemQuadro.style.top = `${(-y / altura) * 100}%`;
      imagemQuadro.alt = (total > 1 ? `Quadro ${indiceQuadro + 1} de ${total}: ` : '') + configuracao.alt[indiceQuadro];

      selecionarTodos('.pt', pontos).forEach((botao, indice) => {
        botao.setAttribute('aria-current', indice === indiceQuadro ? 'true' : 'false');
      });

      botaoPagina.textContent = modoPaginaInteira ? 'Voltar à leitura quadro a quadro' : 'Ver página inteira';
    }

    /**
     * Faz: carrega uma nova configuração de quadrinho no leitor, recriando os pontos de navegação e a lista de transcrição ou descrição.
     * Recebe: `novaConfiguracao` (objeto com `src`, `quadros`, `alt`, `trans`, etc.).
     * Devolve: nada.
     */
    function trocar(novaConfiguracao) {
      configuracao = novaConfiguracao;
      indiceQuadro = 0;
      modoPaginaInteira = false;

      imagemQuadro.src = configuracao.src;
      paginaInteira.src = configuracao.src;
      paginaInteira.alt = `Página inteira do quadrinho ${configuracao.titulo}.`;

      const temVarios = configuracao.quadros.length > 1;
      controles.hidden = !temVarios;
      areaBotaoPagina.hidden = !temVarios;
      pontos.innerHTML = '';

      configuracao.quadros.forEach((_, indice) => {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'pt';
        botao.setAttribute('aria-label', `Ir para o quadro ${indice + 1}`);
        botao.innerHTML = '<i></i>';
        botao.addEventListener('click', () => {
          indiceQuadro = indice;
          desenhar();
        });
        pontos.appendChild(botao);
      });

      selecionar('.trans summary', container).textContent = configuracao.semFala
        ? 'Ler descrição dos quadros'
        : 'Ler transcrição dos balões';

      const listaTranscricao = selecionar('.trans ol', container);
      listaTranscricao.innerHTML = '';
      configuracao.trans.forEach((fala) => {
        const item = document.createElement('li');
        item.textContent = fala;
        listaTranscricao.appendChild(item);
      });

      desenhar();
    }

    /**
     * Faz: avança ou recua circularmente para o quadro indicado e atualiza a exibição.
     * Recebe: `proximoIndice` (número inteiro do índice alvo).
     * Devolve: nada.
     */
    const irParaQuadro = (proximoIndice) => {
      const total = configuracao.quadros.length;
      indiceQuadro = (proximoIndice + total) % total;
      desenhar();
    };

    selecionar('.hq-ant', container).addEventListener('click', () => irParaQuadro(indiceQuadro - 1));
    selecionar('.hq-prox', container).addEventListener('click', () => irParaQuadro(indiceQuadro + 1));
    botaoPagina.addEventListener('click', () => {
      modoPaginaInteira = !modoPaginaInteira;
      desenhar();
    });

    container.addEventListener('keydown', (evento) => {
      if (configuracao.quadros.length < 2 || evento.target.closest('summary')) return;
      if (evento.key === 'ArrowRight') {
        evento.preventDefault();
        irParaQuadro(indiceQuadro + 1);
      } else if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        irParaQuadro(indiceQuadro - 1);
      }
    });

    let toqueInicialX = null;
    janela.addEventListener('touchstart', (evento) => {
      toqueInicialX = evento.touches[0].clientX;
    }, { passive: true });

    janela.addEventListener('touchend', (evento) => {
      if (toqueInicialX == null) return;
      const diferencaX = evento.changedTouches[0].clientX - toqueInicialX;
      toqueInicialX = null;
      if (Math.abs(diferencaX) > 40) {
        irParaQuadro(indiceQuadro + (diferencaX < 0 ? 1 : -1));
      }
    });

    trocar(configuracaoInicial);
    return { trocar };
  }

  /**
   * Faz: inicializa o estado partilhado de uma sala do reino, registando a visita e sincronizando os indicadores das lâmpadas.
   * Recebe: `nomeSala` (string com a chave da sala).
   * Devolve: nada.
   */
  function iniciarSala(nomeSala) {
    registrarSala(nomeSala);
    atualizarLampadas();
  }

  return {
    selecionar,
    selecionarTodos,
    lerArmazenamento,
    gravarArmazenamento,
    lerLista,
    acenderLampada,
    criarQuadrinho,
    iniciarSala
  };
})();