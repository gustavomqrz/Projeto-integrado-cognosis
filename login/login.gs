var NOME_ABA_AUTORIZADOS = 'Alunos';
var NOME_ABA_LOGINS = 'Acessos';

/**
 * Faz: direciona a requisição GET para login de aluno ou acesso de visitante.
 * Recebe: `e` (evento da requisição GET com `e.parameter`).
 * Devolve: resposta JSON (`ContentService.TextOutput`).
 */
function doGet(e) {
  var parametros = (e && e.parameter) || {};
  var acao = parametros.acao;

  if (acao === 'login') {
    return processarLogin(parametros.matricula);
  }

  if (acao === 'visitante') {
    return processarVisitante();
  }

  return respostaJson({
    sucesso: false,
    mensagem: 'Ação inválida ou não informada.'
  });
}

/**
 * Faz: confere se a matrícula está na aba "Alunos" e, se estiver, registra o acesso em "Acessos".
 * Recebe: `matriculaBruta` (matrícula enviada na requisição).
 * Devolve: resposta JSON com `{ sucesso, mensagem }`.
 */
function processarLogin(matriculaBruta) {
  var matricula = (matriculaBruta || '').toString().trim();

  if (!matricula) {
    return respostaJson({ sucesso: false, mensagem: 'Matrícula não informada.' });
  }

  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var abaAutorizados = planilha.getSheetByName(NOME_ABA_AUTORIZADOS);
  var abaLogins = planilha.getSheetByName(NOME_ABA_LOGINS);

  if (!abaAutorizados || !abaLogins) {
    return respostaJson({
      sucesso: false,
      mensagem: 'Configuração da planilha incorreta (abas "Alunos"/"Acessos" não encontradas).'
    });
  }

  var alunos = obterAlunosAutorizados(abaAutorizados);
  var alunoEncontrado = alunos.filter(function (aluno) {
    return aluno.matricula === matricula;
  })[0];

  if (alunoEncontrado) {
    registrarAcesso(abaLogins, alunoEncontrado.nome, alunoEncontrado.matricula, 'Aluno');
  }

  return respostaJson({
    sucesso: !!alunoEncontrado,
    mensagem: alunoEncontrado
      ? 'Login autorizado.'
      : 'Matrícula não encontrada. Verifique com o professor.'
  });
}

/**
 * Faz: registra um acesso de visitante na aba "Acessos".
 * Recebe: nada.
 * Devolve: resposta JSON com `{ sucesso, mensagem }`.
 */
function processarVisitante() {
  var planilha = SpreadsheetApp.getActiveSpreadsheet();
  var abaLogins = planilha.getSheetByName(NOME_ABA_LOGINS);

  if (!abaLogins) {
    return respostaJson({
      sucesso: false,
      mensagem: 'Configuração da planilha incorreta (aba "Acessos" não encontrada).'
    });
  }

  registrarAcesso(abaLogins, '-', '-', 'Visitante');

  return respostaJson({ sucesso: true, mensagem: 'Acesso de visitante registrado.' });
}

/**
 * Faz: lê e limpa as matrículas e nomes cadastrados na aba de alunos autorizados.
 * Recebe: `abaAutorizados` (aba "Alunos" da planilha).
 * Devolve: array de objetos `{ matricula, nome }`.
 */
function obterAlunosAutorizados(abaAutorizados) {
  var ultimaLinha = abaAutorizados.getLastRow();
  if (ultimaLinha < 2) {
    return [];
  }

  return abaAutorizados
    .getRange(2, 1, ultimaLinha - 1, 2) // colunas A (matrícula) e B (nome)
    .getValues()
    .map(function (linha) {
      return {
        matricula: linha[0].toString().trim(),
        nome: linha[1].toString().trim()
      };
    })
    .filter(function (aluno) {
      return aluno.matricula !== '';
    });
}

/**
 * Faz: adiciona uma linha com nome, matrícula, tipo, data e hora na aba de acessos.
 * Recebe: `abaLogins`, `nome`, `matricula` e `tipo`.
 * Devolve: nada.
 */
function registrarAcesso(abaLogins, nome, matricula, tipo) {
  var agora = new Date();
  var fusoHorario = Session.getScriptTimeZone();
  var data = Utilities.formatDate(agora, fusoHorario, 'dd/MM/yyyy');
  var horario = Utilities.formatDate(agora, fusoHorario, 'HH:mm:ss');

  abaLogins.appendRow([nome, matricula, tipo, data, horario]);
}

/**
 * Faz: converte um objeto em saída JSON para o Web App.
 * Recebe: `objeto`.
 * Devolve: `ContentService.TextOutput` em JSON.
 */
function respostaJson(objeto) {
  return ContentService
    .createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}