/**
 * Faz: inicia os eventos de clique das abas de categoria na seção "Na Prática".
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener("DOMContentLoaded", function () {
    const abas = document.querySelectorAll(".aba-cat");
    const paineis = document.querySelectorAll(".painel-categoria");

    /**
     * Faz: exibe o painel da categoria escolhida e atualiza o estado das abas.
     * Recebe: `categoria` (identificador da categoria).
     * Devolve: nada.
     */
    function mudarCategoria(categoria) {
        paineis.forEach(function (painel) {
            painel.classList.toggle("ativo", painel.id === "cat-" + categoria);
        });

        abas.forEach(function (aba) {
            const selecionada = aba.dataset.categoria === categoria;
            aba.classList.toggle("ativo", selecionada);
            aba.setAttribute("aria-selected", String(selecionada));
        });
    }

    abas.forEach(function (aba) {
        aba.addEventListener("click", function () {
            mudarCategoria(aba.dataset.categoria);
        });
    });
});