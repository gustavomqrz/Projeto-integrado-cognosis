/**
 * Faz: inicia os eventos e comportamentos da tela de login quando o DOM carrega.
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener('DOMContentLoaded', () => {
    const URL_SCRIPT_LOGIN = 'https://script.google.com/macros/s/AKfycby8dmnobtgexqQ7HfUTKbdGvne5H09SQrstEm_Rq8oxUk-Q6tzIYBNHGiXFvo1QWDh1/exec';

    const botaoSobre = document.getElementById('botaoSobre');
    const modalSobre = document.getElementById('modalSobre');
    const botaoFecharModal = document.getElementById('botaoFecharModal');
    const botaoEntendido = document.getElementById('botaoEntendido');
    const botaoVisitante = document.getElementById('botaoVisitante');
    const formularioLogin = document.getElementById('formularioLogin');
    const campoMatricula = document.getElementById('campoMatricula');
    const botaoEntrar = formularioLogin ? formularioLogin.querySelector('.botao-entrar') : null;
    const mensagemErro = document.getElementById('mensagemErroLogin');

    let emRequisicao = false;

    /**
     * Faz: esconde a mensagem de erro e limpa o estado inválido do campo de matrícula.
     * Recebe: nada.
     * Devolve: nada.
     */
    function esconderErroLogin() {
        if (!mensagemErro) return;
        mensagemErro.textContent = '';
        mensagemErro.classList.add('escondido');
        campoMatricula?.removeAttribute('aria-invalid');
    }

    /**
     * Faz: exibe uma mensagem de erro, marca o campo de matrícula como inválido e foca nele.
     * Recebe: `texto` (mensagem de erro).
     * Devolve: nada.
     */
    function mostrarErroLogin(texto) {
        if (!mensagemErro) return;
        mensagemErro.textContent = texto;
        mensagemErro.classList.remove('escondido');
        if (campoMatricula) {
            campoMatricula.setAttribute('aria-invalid', 'true');
            campoMatricula.focus();
        }
    }

    /**
     * Faz: abre o modal "Sobre" e foca no botão interno.
     * Recebe: nada.
     * Devolve: nada.
     */
    function abrirModal() {
        if (!modalSobre) return;
        modalSobre.classList.remove('escondido');
        (botaoEntendido || botaoFecharModal)?.focus();
    }

    /**
     * Faz: fecha o modal "Sobre" e devolve o foco ao botão "Sobre".
     * Recebe: nada.
     * Devolve: nada.
     */
    function fecharModal() {
        if (!modalSobre || modalSobre.classList.contains('escondido')) return;
        modalSobre.classList.add('escondido');
        botaoSobre?.focus();
    }

    /**
     * Faz: ativa ou desativa o estado de carregamento nos botões e no campo de matrícula.
     * Recebe: `carregando` (booleano) e `modo` (`'matricula'` ou `'visitante'`).
     * Devolve: nada.
     */
    function alternarEstadoCarregando(carregando, modo = 'matricula') {
        emRequisicao = carregando;
        if (botaoEntrar) {
            botaoEntrar.disabled = carregando;
            botaoEntrar.setAttribute('aria-busy', String(carregando));
            botaoEntrar.textContent = carregando && modo === 'matricula' ? 'Verificando...' : 'Entrar';
        }
        if (botaoVisitante) {
            botaoVisitante.disabled = carregando;
            botaoVisitante.setAttribute('aria-busy', String(carregando));
            botaoVisitante.textContent = carregando && modo === 'visitante' ? 'Entrando...' : 'Entrar como visitante';
        }
        if (campoMatricula) {
            campoMatricula.disabled = carregando;
        }
    }

    /**
     * Faz: consulta o Apps Script para validar a matrícula na planilha.
     * Recebe: `matricula` (string).
     * Devolve: `Promise` com o objeto `{ sucesso, mensagem }`.
     */
    async function verificarMatriculaNaPlanilha(matricula) {
        const urlRequisicao = `${URL_SCRIPT_LOGIN}?acao=login&matricula=${encodeURIComponent(matricula)}`;
        const resposta = await fetch(urlRequisicao);

        if (!resposta.ok) {
            throw new Error('Falha na comunicação com o servidor.');
        }

        return resposta.json();
    }

    /**
     * Faz: valida o envio do formulário de login, consulta a planilha e redireciona para o livro se aprovado.
     * Recebe: `evento` (evento de submit).
     * Devolve: `Promise<void>`.
     */
    async function tratarEnvioLogin(evento) {
        evento.preventDefault();
        if (emRequisicao || !campoMatricula) return;

        esconderErroLogin();
        const matriculaDigitada = campoMatricula.value.trim();

        if (!matriculaDigitada) {
            mostrarErroLogin('Digite sua matrícula antes de continuar.');
            return;
        }

        alternarEstadoCarregando(true, 'matricula');

        try {
            const resultadoValidacao = await verificarMatriculaNaPlanilha(matriculaDigitada);

            if (resultadoValidacao.sucesso) {
                window.location.href = '../livro/livro.html';
            } else {
                mostrarErroLogin(resultadoValidacao.mensagem || 'Matrícula não encontrada ou não autorizada.');
                alternarEstadoCarregando(false);
            }
        } catch {
            mostrarErroLogin('Não foi possível verificar a matrícula agora. Verifique sua conexão e tente novamente.');
            alternarEstadoCarregando(false);
        }
    }

    /**
     * Faz: registra a entrada como visitante e redireciona para o livro.
     * Recebe: nada.
     * Devolve: `Promise<void>`.
     */
    async function entrarComoVisitante() {
        if (emRequisicao) return;
        esconderErroLogin();
        alternarEstadoCarregando(true, 'visitante');

        try {
            await fetch(`${URL_SCRIPT_LOGIN}?acao=visitante`);
        } catch {
            // Prossegue para o livro mesmo se o registro remoto de visitante falhar
        } finally {
            window.location.href = '../livro/livro.html';
        }
    }

    botaoSobre?.addEventListener('click', abrirModal);
    botaoFecharModal?.addEventListener('click', fecharModal);
    botaoEntendido?.addEventListener('click', fecharModal);

    modalSobre?.addEventListener('click', (evento) => {
        if (evento.target === modalSobre) {
            fecharModal();
        }
    });

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && modalSobre && !modalSobre.classList.contains('escondido')) {
            fecharModal();
        }
    });

    campoMatricula?.addEventListener('input', () => {
        if (campoMatricula.value.trim().length > 0) {
            esconderErroLogin();
        }
    });

    formularioLogin?.addEventListener('submit', tratarEnvioLogin);
    botaoVisitante?.addEventListener('click', entrarComoVisitante);
});