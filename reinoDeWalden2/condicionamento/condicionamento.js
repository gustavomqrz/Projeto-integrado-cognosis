/**
 * Faz: inicia os eventos dos cartões de conceitos e dos carrosséis de quadrinhos.
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener("DOMContentLoaded", function () {
    const cartoesConceito = document.querySelectorAll(".cartao-conceito");
    const paineisConceito = document.querySelectorAll(".painel-conceito");
    const indicesQuadros = {};

    /**
     * Faz: alterna o cartão ativo e exibe o painel correspondente ao conceito escolhido.
     * Recebe: `chave` (identificador do conceito).
     * Devolve: nada.
     */
    function mudarConceito(chave) {
        cartoesConceito.forEach(function (cartao) {
            const ativo = cartao.dataset.conceito === chave;
            cartao.classList.toggle("ativo", ativo);
            cartao.setAttribute("aria-pressed", String(ativo));
        });

        paineisConceito.forEach(function (painel) {
            painel.classList.toggle("ativo", painel.id === "painel-" + chave);
        });
    }

    /**
     * Faz: exibe o quadro selecionado e atualiza os indicadores e contador do grupo.
     * Recebe: `box` (elemento do bloco de quadrinhos) e `indice` (índice do quadro).
     * Devolve: nada.
     */
    function atualizarQuadroVisual(box, indice) {
        const imgs = box.querySelectorAll(".img-quadrinho");
        const pontos = box.querySelectorAll(".mini-ponto");
        const contador = box.querySelector(".contador-q");
        if (!imgs.length) return;

        let indiceValido = indice;
        if (indiceValido >= imgs.length) indiceValido = 0;
        if (indiceValido < 0) indiceValido = imgs.length - 1;

        const grupo = box.dataset.grupo;
        if (grupo) {
            indicesQuadros[grupo] = indiceValido;
        }

        imgs.forEach(function (img, idx) {
            img.classList.toggle("escondido", idx !== indiceValido);
        });

        pontos.forEach(function (ponto, idx) {
            const ativo = idx === indiceValido;
            ponto.classList.toggle("ativo", ativo);
            ponto.setAttribute("aria-pressed", String(ativo));
        });

        if (contador) {
            contador.textContent = `Quadro ${indiceValido + 1} de ${imgs.length}`;
        }
    }

    /**
     * Faz: avança ou volta um quadro no bloco de quadrinhos informado.
     * Recebe: `box` (elemento do bloco de quadrinhos) e `direcao` (`1` ou `-1`).
     * Devolve: nada.
     */
    function mudarQuadro(box, direcao) {
        const grupo = box.dataset.grupo;
        const atual = indicesQuadros[grupo] || 0;
        atualizarQuadroVisual(box, atual + direcao);
    }

    cartoesConceito.forEach(function (cartao) {
        cartao.addEventListener("click", function () {
            mudarConceito(cartao.dataset.conceito);
        });
    });

    document.querySelectorAll(".quadrinhos-box").forEach(function (box) {
        const grupo = box.dataset.grupo;
        if (grupo) {
            indicesQuadros[grupo] = 0;
        }

        box.querySelector('[data-acao-quadrinho="anterior"]')?.addEventListener("click", function () {
            mudarQuadro(box, -1);
        });

        box.querySelector('[data-acao-quadrinho="proximo"]')?.addEventListener("click", function () {
            mudarQuadro(box, 1);
        });

        box.querySelectorAll("[data-ir-quadrinho]").forEach(function (ponto) {
            ponto.addEventListener("click", function () {
                atualizarQuadroVisual(box, Number(ponto.dataset.irQuadrinho));
            });
        });
    });
});