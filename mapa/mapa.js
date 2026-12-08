const CHAVE_VISITADOS = "cognosis.reinosVisitados";

const NOMES_DESTINOS = {
    "walden2": "Walden",
    "pragnanz": "Prägnanz",
    "linha-do-tempo": "Linha do Tempo",
    "orsha": "Orsha"
};

const TEMAS_DESTINOS = {
    "walden2": "Behaviorismo",
    "pragnanz": "Gestalt",
    "orsha": "Teoria Sociocultural"
};

/**
 * Faz: lê a lista de destinos já visitados salva no `localStorage`.
 * Recebe: nada.
 * Devolve: array com os identificadores dos destinos visitados.
 */
function lerVisitados() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_VISITADOS) || "[]");
        return Array.isArray(dados) ? dados : [];
    } catch (_) {
        return [];
    }
}

/**
 * Faz: salva a lista atualizada de destinos visitados no `localStorage`.
 * Recebe: `lista` (array de identificadores de destinos).
 * Devolve: nada.
 */
function salvarVisitados(lista) {
    try {
        localStorage.setItem(CHAVE_VISITADOS, JSON.stringify(lista));
    } catch (_) {}
}

/**
 * Faz: atualiza selos, rótulos de tema, acessibilidade e contador geral de visitas no mapa.
 * Recebe: `pontos` (coleção de elementos das ilhas) e `visitados` (array de ids visitados).
 * Devolve: nada.
 */
function atualizarTela(pontos, visitados) {
    let total = 0;

    pontos.forEach(function (ponto) {
        const id = ponto.dataset.destino;
        const visitado = Boolean(id && visitados.includes(id));
        const nome = (id && NOMES_DESTINOS[id]) || ponto.querySelector("img")?.alt || "Destino";
        const tema = (id && TEMAS_DESTINOS[id]) || "";
        const elementoTema = ponto.querySelector("[data-tema-reino]");
        const selo = ponto.querySelector("[data-selo-visita]");

        if (visitado) total += 1;

        if (elementoTema && tema) {
            elementoTema.textContent = tema;
        }

        ponto.classList.toggle("visitado", visitado);
        const rotuloTema = tema ? " - Tema: " + tema : "";
        ponto.setAttribute("aria-label", nome + rotuloTema + (visitado ? " (visitado)" : " (ainda não visitado)"));

        if (selo) {
            selo.hidden = false;
            selo.textContent = visitado ? "Visitado" : "Não visitado";
        }
    });

    const contador = document.getElementById("contador-reinos-visitados");
    const indicador = document.getElementById("indicador-visitas");

    if (contador) {
        contador.textContent = total + " de " + pontos.length + " visitados";
    }
    if (indicador) {
        indicador.classList.toggle("concluido", pontos.length > 0 && total === pontos.length);
    }
}

/**
 * Faz: inicializa o estado das ilhas do mapa e registra os eventos de clique e retorno à página.
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener("DOMContentLoaded", function () {
    const pontos = document.querySelectorAll(".ponto-interativo");
    let visitados = lerVisitados();

    pontos.forEach(function (ponto) {
        const img = ponto.querySelector("img");
        if (img) {
            img.addEventListener("error", function () {
                img.style.display = "none";
            }, { once: true });
        }

        ponto.addEventListener("click", function () {
            const id = ponto.dataset.destino;
            if (!id || visitados.includes(id)) return;

            visitados.push(id);
            salvarVisitados(visitados);
            atualizarTela(pontos, visitados);
        });
    });

    window.addEventListener("pageshow", function () {
        visitados = lerVisitados();
        atualizarTela(pontos, visitados);
    });

    atualizarTela(pontos, visitados);
});