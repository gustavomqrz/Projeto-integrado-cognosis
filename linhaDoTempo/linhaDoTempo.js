/**
 * Faz: inicializa o carrossel dos cinco períodos históricos, a navegação por marcos/setas/teclado,
 *      a sincronização de âncoras na URL e a persistência das tarefas da missão no localStorage.
 * Recebe: nenhum parâmetro.
 * Devolve: nada (undefined).
 */
document.addEventListener('DOMContentLoaded', () => {
  const CHAVE_TAREFAS = 'linhadotempo.tarefas';

  const TAREFAS = {
    ler: 'Leitura do texto de Regis e Messias',
    assistir: 'Os três vídeos sobre cognição e tecnologia',
    pesquisar: 'Pesquisa da linha do tempo'
  };

  const palco = document.querySelector('#palco');
  if (!palco) return;

  const slides = [...palco.querySelectorAll('.slide')];
  const marcos = [...document.querySelectorAll('.marcos button')];
  const botaoAnterior = document.querySelector('#anterior');
  const botaoProximo = document.querySelector('#proximo');
  const anuncio = document.querySelector('#anuncio');
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let slideAtual = 0;
  let timerRolagem = null;
  let timerAviso = null;

  /**
   * Faz: atualiza o hash (#id) da URL sem recarregar a página para refletir o período ativo,
   *      exceto quando o usuário estiver ancorado diretamente na seção de tarefas (#missao).
   * Recebe: `idSlide` (string) — identificador HTML do slide ativo.
   * Devolve: nada (undefined).
   */
  function atualizarHashSlide(idSlide) {
    if (!idSlide) return;
    const novoHash = `#${idSlide}`;
    if (location.hash === novoHash || location.hash === '#missao') return;

    try {
      history.replaceState(null, '', novoHash);
    } catch {
      // Ignora restrições de histórico em contextos locais (file://)
    }
  }

  /**
   * Faz: sincroniza o estado visual e acessível do carrossel para o slide informado, atualizando
   *      marcos inferiores, setas de navegação, tabIndex dos links internos, região aria-live e hash.
   * Recebe: `indice` (number) — índice do slide desejado; `atualizarHash` (boolean, padrão true) —
   *          define se o fragmento da URL deve ser atualizado.
   * Devolve: nada (undefined).
   */
  function marcarSlide(indice, atualizarHash = true) {
    if (!slides.length) return;

    slideAtual = Math.max(0, Math.min(slides.length - 1, indice));

    marcos.forEach((marco, idx) => {
      marco.setAttribute('aria-current', String(idx === slideAtual));
    });

    slides.forEach((slide, idx) => {
      const ativo = idx === slideAtual;
      slide.setAttribute('aria-hidden', String(!ativo));
      slide.querySelectorAll('a').forEach((link) => {
        link.tabIndex = ativo ? 0 : -1;
      });
    });

    if (botaoAnterior) botaoAnterior.disabled = slideAtual === 0;
    if (botaoProximo) botaoProximo.disabled = slideAtual === slides.length - 1;
    if (anuncio) anuncio.textContent = slides[slideAtual].getAttribute('aria-label') || '';

    if (atualizarHash && slides[slideAtual].id) {
      atualizarHashSlide(slides[slideAtual].id);
    }
  }

  /**
   * Faz: rola o contêiner horizontal do carrossel até o slide indicado, atualiza os controles
   *      e, opcionalmente, devolve o foco ao palco sem disparar rolagem vertical da janela.
   * Recebe: `indice` (number) — índice do período; `opcoes` (object) — `{ suave, foco, atualizarHash }`.
   * Devolve: nada (undefined).
   */
  function irParaSlide(indice, { suave = true, foco = false, atualizarHash = true } = {}) {
    if (!slides.length) return;

    const destino = Math.max(0, Math.min(slides.length - 1, indice));
    const alvoSlide = slides[destino];
    const deslocamentoEsquerda = alvoSlide.offsetLeft - palco.offsetLeft - palco.clientLeft;

    palco.scrollTo({
      left: Math.max(0, deslocamentoEsquerda),
      behavior: suave && !reduzirMovimento ? 'smooth' : 'auto'
    });

    marcarSlide(destino, atualizarHash);

    if (foco) {
      palco.focus({ preventScroll: true });
    }
  }

  /**
   * Faz: verifica se o hash atual da URL corresponde a um dos períodos históricos e posiciona
   *      o carrossel imediatamente nesse slide ao carregar a página ou mudar o hash.
   * Recebe: nenhum parâmetro.
   * Devolve: nada (undefined).
   */
  function abrirAncoraInicial() {
    if (!location.hash) return;
    const indice = slides.findIndex((slide) => `#${slide.id}` === location.hash);
    if (indice >= 0) {
      irParaSlide(indice, { suave: false, atualizarHash: false });
    }
  }

  /**
   * Faz: lê e valida do localStorage os identificadores de tarefas previamente concluídas.
   * Recebe: nenhum parâmetro.
   * Devolve: `Set<string>` — conjunto de chaves válidas presentes em `TAREFAS`.
   */
  function lerTarefas() {
    try {
      const dados = JSON.parse(localStorage.getItem(CHAVE_TAREFAS));
      if (!Array.isArray(dados)) return new Set();
      return new Set(dados.filter((id) => Object.prototype.hasOwnProperty.call(TAREFAS, id)));
    } catch {
      return new Set();
    }
  }

  /**
   * Faz: persiste no localStorage o conjunto de tarefas concluídas da missão.
   * Recebe: `conjunto` (Set<string>) — identificadores das tarefas marcadas.
   * Devolve: nada (undefined).
   */
  function gravarTarefas(conjunto) {
    try {
      localStorage.setItem(CHAVE_TAREFAS, JSON.stringify([...conjunto]));
    } catch {
      // Ignora falhas de gravação quando o armazenamento local está indisponível
    }
  }

  const tarefasFeitas = lerTarefas();
  const totalTarefas = Object.keys(TAREFAS).length;
  const contador = document.querySelector('.contador');
  const aviso = document.querySelector('#toast');
  const avisoTexto = document.querySelector('#toast-texto');
  const mensagemFinal = document.querySelector('#fim-msg');
  const checkboxes = [...document.querySelectorAll('[data-feito]')];

  /**
   * Faz: atualiza o contador superior, o losango de progresso, o destaque visual de cada cartão
   *      de tarefa e a mensagem de encerramento quando todas as tarefas estiverem concluídas.
   * Recebe: nenhum parâmetro.
   * Devolve: nada (undefined).
   */
  function atualizarTarefas() {
    const quantidade = tarefasFeitas.size;

    document.querySelectorAll('[data-tarefas-total]').forEach((elemento) => {
      elemento.textContent = String(quantidade);
    });

    if (contador) {
      contador.dataset.feitas = String(quantidade);
      contador.setAttribute(
        'aria-label',
        `Tarefas da missão: ${quantidade} de ${totalTarefas} concluídas. Ir para as tarefas.`
      );
    }

    checkboxes.forEach((caixa) => {
      const concluida = tarefasFeitas.has(caixa.dataset.feito);
      caixa.checked = concluida;
      caixa.closest('.tarefa')?.classList.toggle('ok', concluida);
    });

    if (mensagemFinal) {
      mensagemFinal.textContent = quantidade === totalTarefas
        ? 'Missão cumprida! Vocês atravessaram a história da cognição da Pré-história até hoje e estão prontos para os Reinos da Jornada.'
        : '';
    }
  }

  /**
   * Faz: exibe uma notificação temporária na base da tela ao concluir uma tarefa e a oculta
   *      automaticamente após 3,6 segundos.
   * Recebe: `texto` (string) — mensagem informativa exibida no aviso.
   * Devolve: nada (undefined).
   */
  function mostrarAviso(texto) {
    if (!aviso || !avisoTexto) return;

    avisoTexto.textContent = texto;
    aviso.dataset.feitas = String(tarefasFeitas.size);
    aviso.hidden = false;

    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => {
      aviso.hidden = true;
    }, 3600);
  }

  palco.addEventListener('scroll', () => {
    clearTimeout(timerRolagem);
    timerRolagem = setTimeout(() => {
      if (!palco.clientWidth) return;
      const visivel = Math.round(palco.scrollLeft / palco.clientWidth);
      if (visivel !== slideAtual && visivel >= 0 && visivel < slides.length) {
        marcarSlide(visivel);
      }
    }, 80);
  }, { passive: true });

  botaoAnterior?.addEventListener('click', () => irParaSlide(slideAtual - 1));
  botaoProximo?.addEventListener('click', () => irParaSlide(slideAtual + 1));

  marcos.forEach((marco) => {
    marco.addEventListener('click', () => {
      irParaSlide(Number(marco.dataset.ir));
    });
  });

  palco.addEventListener('keydown', (evento) => {
    if (evento.key === 'ArrowRight') {
      evento.preventDefault();
      irParaSlide(slideAtual + 1);
    } else if (evento.key === 'ArrowLeft') {
      evento.preventDefault();
      irParaSlide(slideAtual - 1);
    }
  });

  document.querySelectorAll('.periodos a').forEach((link) => {
    link.addEventListener('click', (evento) => {
      evento.preventDefault();
      document.querySelector('.linha')?.scrollIntoView({
        behavior: reduzirMovimento ? 'auto' : 'smooth'
      });
      irParaSlide(Number(link.dataset.ir), { foco: true });
    });
  });

  window.addEventListener('hashchange', abrirAncoraInicial);

  window.addEventListener('resize', () => {
    const alvoSlide = slides[slideAtual];
    if (!alvoSlide) return;
    palco.scrollTo({
      left: Math.max(0, alvoSlide.offsetLeft - palco.offsetLeft - palco.clientLeft),
      behavior: 'auto'
    });
    marcarSlide(slideAtual, false);
  });

  checkboxes.forEach((caixa) => {
    caixa.addEventListener('change', () => {
      const id = caixa.dataset.feito;
      if (!Object.prototype.hasOwnProperty.call(TAREFAS, id)) return;

      if (caixa.checked) {
        tarefasFeitas.add(id);
      } else {
        tarefasFeitas.delete(id);
      }

      gravarTarefas(tarefasFeitas);
      atualizarTarefas();

      if (caixa.checked) {
        mostrarAviso(
          tarefasFeitas.size === totalTarefas
            ? 'As três tarefas estão feitas. Hora de voltar à Jornada!'
            : `${TAREFAS[id]} · ${tarefasFeitas.size} de ${totalTarefas}`
        );
      }
    });
  });

  marcarSlide(0, false);
  abrirAncoraInicial();
  atualizarTarefas();
});