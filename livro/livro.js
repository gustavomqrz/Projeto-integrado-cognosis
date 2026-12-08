/**
 * Faz: inicia os eventos, o vídeo de abertura e o livro interativo quando o DOM carrega.
 * Recebe: nada.
 * Devolve: nada.
 */
$(document).ready(function() {
  var caminhoLogin = "../login/login.html";
  var caminhoMapa = "../mapa/mapa.html";
  var livroInicializado = false;
  var aberturaFechada = false;
  var entrandoNoPortal = false;

  var livro = $("#livro-interativo");
  var videoAbertura = document.getElementById("video-abertura");
  var sobreposicaoAbertura = $("#sobreposicao-abertura");
  var botaoPularVideo = $("#botao-pular-video");
  var botaoPularLivro = $("#botao-pular-livro");
  var botaoSair = $("#botao-sair");
  var botaoAnterior = $("#botao-anterior");
  var botaoProximo = $("#botao-proximo");
  var indicadorPagina = $("#indicador-pagina");

  /**
   * Faz: pausa o vídeo de abertura caso ele exista na página.
   * Recebe: nada.
   * Devolve: nada.
   */
  function pausarVideoAbertura() {
    if (videoAbertura) {
      videoAbertura.pause();
    }
  }

  /**
   * Faz: atualiza o texto do indicador de página e o estado dos botões anterior/próximo.
   * Recebe: `paginaAtual` (número da página ativa no livro).
   * Devolve: nada.
   */
  function atualizarControlesLeitura(paginaAtual) {
    var paginaEsquerda = paginaAtual % 2 === 0 ? paginaAtual : paginaAtual - 1;
    var paginaDireita = Math.min(paginaEsquerda + 1, 7);

    botaoAnterior.prop("disabled", paginaEsquerda <= 2);
    botaoProximo.prop("disabled", paginaDireita >= 7);

    indicadorPagina.text(
      "Páginas " + paginaEsquerda + "–" + paginaDireita + " de 7 · Use as setas laterais ou folheie o livro para mudar de página"
    );
  }

  /**
   * Faz: configura e inicia o livro com turn.js, bloqueando as capas/guardas externas.
   * Recebe: nada.
   * Devolve: nada.
   */
  function iniciarLivro() {
    if (livroInicializado || !livro.length) return;

    livro.turn({
      width: livro.width(),
      height: livro.height(),
      autoCenter: true,
      gradients: true,
      display: "double",
      elevation: 50,
      page: 2,
      when: {
        turning: function(evento, paginaDestino) {
          if (paginaDestino === 1 || paginaDestino >= 8) {
            evento.preventDefault();
            return;
          }
          atualizarControlesLeitura(paginaDestino);
        }
      }
    });

    livroInicializado = true;
    atualizarControlesLeitura(2);
  }

  /**
   * Faz: fecha a tela do vídeo de abertura, exibe o livro e inicia a leitura.
   * Recebe: nada.
   * Devolve: nada.
   */
  function fecharAbertura() {
    if (aberturaFechada) return;
    aberturaFechada = true;

    pausarVideoAbertura();

    sobreposicaoAbertura.fadeOut(400, function() {
      $(this).remove();
      botaoProximo.trigger("focus");
    });

    $("#secao-livro").css("opacity", "1");
    iniciarLivro();
  }

  /**
   * Faz: interrompe o vídeo e leva direto para o mapa da jornada.
   * Recebe: nada.
   * Devolve: nada.
   */
  function pularParaMapa() {
    pausarVideoAbertura();
    window.location.href = caminhoMapa;
  }

  /**
   * Faz: interrompe o vídeo e retorna para a tela de login.
   * Recebe: nada.
   * Devolve: nada.
   */
  function sairParaLogin() {
    pausarVideoAbertura();
    window.location.href = caminhoLogin;
  }

  /**
   * Faz: anima o zoom no portal e redireciona para o mapa da jornada.
   * Recebe: `evento` (evento de clique no portal ou botão).
   * Devolve: nada.
   */
  function entrarNoPortal(evento) {
    evento.stopPropagation();
    if (entrandoNoPortal) return;

    var portalOriginal = $(".imagem-portal");
    if (!portalOriginal.length) return;

    entrandoNoPortal = true;
    $("#botao-entrar-portal, .imagem-portal").css("pointer-events", "none");
    $("#botao-entrar-portal, .conteudo h2, #indicador-pagina").fadeOut(300);

    var posicaoPortal = portalOriginal.offset();
    var portalClone = portalOriginal.clone();

    portalClone.css({
      position: "fixed",
      top: posicaoPortal.top - $(window).scrollTop() + "px",
      left: posicaoPortal.left - $(window).scrollLeft() + "px",
      width: portalOriginal.width() + "px",
      height: portalOriginal.height() + "px",
      zIndex: 99999,
      margin: "0"
    });

    $("body").append(portalClone);
    portalOriginal.css("visibility", "hidden");

    setTimeout(function() {
      portalClone.addClass("portal-zoom-entrada");
      livro.css({
        transition: "opacity 1.2s ease",
        opacity: "0"
      });
      $("body").css({
        transition: "background-color 1.5s ease",
        backgroundColor: "#000000"
      });
    }, 50);

    setTimeout(function() {
      window.location.href = caminhoMapa;
    }, 1500);
  }

  botaoPularVideo.on("click", fecharAbertura);
  botaoPularVideo.trigger("focus");
  botaoPularLivro.on("click", pularParaMapa);
  botaoSair.on("click", sairParaLogin);

  if (videoAbertura) {
    videoAbertura.addEventListener("ended", fecharAbertura);

    var promessaPlay = videoAbertura.play();
    if (promessaPlay && typeof promessaPlay.catch === "function") {
      promessaPlay.catch(function() {
        // Autoplay pode ser bloqueado pelo navegador; o usuário pode iniciar ou pular
      });
    }
  } else {
    fecharAbertura();
  }

  botaoAnterior.on("click", function() {
    if (livroInicializado) {
      livro.turn("previous");
    }
  });

  botaoProximo.on("click", function() {
    if (livroInicializado) {
      livro.turn("next");
    }
  });

  $(document).on("keydown", function(eventoDeTecla) {
    if (!aberturaFechada && eventoDeTecla.key === "Escape") {
      fecharAbertura();
      return;
    }

    if (!livroInicializado || entrandoNoPortal) return;

    if (eventoDeTecla.key === "ArrowLeft") {
      livro.turn("previous");
    } else if (eventoDeTecla.key === "ArrowRight") {
      livro.turn("next");
    }
  });

  $(document).on("click", "#botao-entrar-portal, .imagem-portal", entrarNoPortal);
});