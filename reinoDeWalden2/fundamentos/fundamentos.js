/**
 * Faz: inicia os eventos de slides, quadrinhos e abas da tela Fundamentos.
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(".teorico-slide");
    const pontos = document.querySelectorAll(".indicador-ponto");
    const statusTeorico = document.querySelector("#status-teorico");
    const botaoSlideAnterior = document.querySelector("#btn-slide-anterior");
    const botaoSlideProximo = document.querySelector("#btn-slide-proximo");
    const botoesAba = document.querySelectorAll(".btn-aba");

    let slideAtual = 0;
    const estadosQuadrinhos = {};

    /**
     * Faz: atualiza o texto de status indicando o pioneiro exibido no momento.
     * Recebe: `indice` (índice do slide atual).
     * Devolve: nada.
     */
    function atualizarStatusTeorico(indice) {
        if (!statusTeorico || !slides[indice]) return;
        const nomeTeorico = slides[indice].dataset.nome || "Teórico";
        statusTeorico.textContent = `Pioneiro ${indice + 1} de ${slides.length} · ${nomeTeorico}`;
    }

    /**
     * Faz: exibe o slide teórico informado de forma circular e atualiza os pontos indicadores.
     * Recebe: `indice` (índice desejado).
     * Devolve: nada.
     */
    function mostrarSlide(indice) {
        if (!slides.length) return;

        slides.forEach(function (slide) {
            slide.classList.remove("ativo");
        });

        pontos.forEach(function (ponto) {
            ponto.classList.remove("ativo");
            ponto.setAttribute("aria-pressed", "false");
        });

        if (indice >= slides.length) {
            slideAtual = 0;
        } else if (indice < 0) {
            slideAtual = slides.length - 1;
        } else {
            slideAtual = indice;
        }

        slides[slideAtual].classList.add("ativo");

        if (pontos[slideAtual]) {
            pontos[slideAtual].classList.add("ativo");
            pontos[slideAtual].setAttribute("aria-pressed", "true");
        }

        atualizarStatusTeorico(slideAtual);
    }

    /**
     * Faz: avança ou volta um slide no carrossel de teóricos.
     * Recebe: `direcao` (`1` para próximo ou `-1` para anterior).
     * Devolve: nada.
     */
    function mudarSlide(direcao) {
        mostrarSlide(slideAtual + direcao);
    }

    /**
     * Faz: exibe o quadro escolhido no bloco de quadrinhos e atualiza pontos e contador.
     * Recebe: `grupo` (identificador do grupo) e `indice` (índice do quadro).
     * Devolve: nada.
     */
    function atualizarVisualQuadro(grupo, indice) {
        const box = document.querySelector(`.quadrinhos-box[data-grupo="${grupo}"]`);
        if (!box) return;

        const imgs = box.querySelectorAll(".img-quadrinho");
        const pontosMini = box.querySelectorAll(".mini-ponto");
        const contador = box.querySelector(`[id^="contador-quadrinho"]`);
        if (!imgs.length) return;

        let indiceValido = indice;
        if (indiceValido >= imgs.length) indiceValido = 0;
        if (indiceValido < 0) indiceValido = imgs.length - 1;

        estadosQuadrinhos[grupo] = indiceValido;

        imgs.forEach(function (img, idx) {
            img.classList.toggle("escondido", idx !== indiceValido);
        });

        pontosMini.forEach(function (ponto, idx) {
            const ativo = idx === indiceValido;
            ponto.classList.toggle("ativo", ativo);
            ponto.setAttribute("aria-pressed", String(ativo));
        });

        if (contador) {
            contador.textContent = `Quadro ${indiceValido + 1} de ${imgs.length}`;
        }
    }

    /**
     * Faz: avança ou volta um quadro em um grupo de quadrinhos.
     * Recebe: `grupo` (identificador do grupo) e `direcao` (`1` ou `-1`).
     * Devolve: nada.
     */
    function mudarQuadro(grupo, direcao) {
        const atual = estadosQuadrinhos[grupo] || 0;
        atualizarVisualQuadro(grupo, atual + direcao);
    }

    botaoSlideAnterior?.addEventListener("click", function () {
        mudarSlide(-1);
    });

    botaoSlideProximo?.addEventListener("click", function () {
        mudarSlide(1);
    });

    pontos.forEach(function (ponto) {
        ponto.addEventListener("click", function () {
            mostrarSlide(Number(ponto.dataset.irSlide));
        });
    });

    document.querySelectorAll(".quadrinhos-box").forEach(function (box) {
        const grupo = box.dataset.grupo;
        estadosQuadrinhos[grupo] = 0;

        box.querySelector('[data-acao-quadrinho="anterior"]')?.addEventListener("click", function () {
            mudarQuadro(grupo, -1);
        });

        box.querySelector('[data-acao-quadrinho="proximo"]')?.addEventListener("click", function () {
            mudarQuadro(grupo, 1);
        });

        box.querySelectorAll("[data-ir-quadrinho]").forEach(function (pontoMini) {
            pontoMini.addEventListener("click", function () {
                atualizarVisualQuadro(grupo, Number(pontoMini.dataset.irQuadrinho));
            });
        });
    });

    botoesAba.forEach(function (aba) {
        aba.addEventListener("click", function () {
            botoesAba.forEach(function (item) {
                item.classList.remove("ativo");
            });
            aba.classList.add("ativo");

            const alvo = document.querySelector(aba.dataset.alvo);
            alvo?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

    atualizarStatusTeorico(slideAtual);
});