/**
 * Faz: encapsula os laboratórios interativos e a tradução da capa do Reino de Orsha sem redeclarar `Orsha` no escopo global.
 * Recebe: nada.
 * Devolve: nada.
 */
(() => {
  const nucleo = window.Orsha;
  if (!nucleo || nucleo.__laboratoriosInicializados) return;
  nucleo.__laboratoriosInicializados = true;

  document.addEventListener('DOMContentLoaded', () => {
    const { $, $$ } = window.Orsha;
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /**
     * Faz: atualiza o elemento de feedback de um laboratório com o estilo e a mensagem correspondentes.
     * Recebe: `el` (Element), `tipo` (string) e `texto` (string).
     * Devolve: nada.
     */
    const feedback = (el, tipo, texto) => {
      el.className = 'fb' + (tipo ? ' ' + tipo : '');
      el.textContent = texto;
    };

    // 1. Tradução interativa na capa (russo <-> português)
    (() => {
      const portal = $('#portal');
      const botao = $('#traduzir');
      if (!portal || !botao) return;

      const dica = $('#dica-traduzir');
      const licao = $('#licao');
      const palco = $('#lab-traducao');
      let idioma = window.Orsha.ler('orsha.idioma', 'ru') === 'pt' ? 'pt' : 'ru';

      /**
       * Faz: aplica os textos traduzidos ou originais nos elementos com `data-ru`, atualiza o botão e exibe ou oculta a dica e a primeira lição.
       * Recebe: `animar` (booleano).
       * Devolve: nada.
       */
      function desenhar(animar) {
        const emPortugues = idioma === 'pt';

        $$('[data-ru]', portal).forEach(el => {
          el.textContent = emPortugues ? el.dataset.pt : el.dataset.ru;
          el.lang = emPortugues ? 'pt-BR' : 'ru';
        });

        botao.textContent = emPortugues ? 'Voltar ao russo' : 'Traduzir para o português';
        botao.setAttribute('aria-pressed', String(emPortugues));
        if (dica) dica.hidden = emPortugues;
        if (licao) licao.hidden = !emPortugues;

        if (animar && !reduzirMovimento && palco) {
          palco.classList.remove('trocando');
          void palco.offsetWidth;
          palco.classList.add('trocando');
        }
      }

      botao.addEventListener('click', () => {
        idioma = idioma === 'pt' ? 'ru' : 'pt';
        window.Orsha.gravar('orsha.idioma', idioma);
        desenhar(true);
      });

      desenhar(false);
    })();

    // 2. Laboratório de síntese teórica (Luiza Soma)
    (() => {
      const lab = $('#lab-sintese');
      if (!lab) return;

      const ouvidas = { behaviorismo: false, gestalt: false };
      let feita = false;
      const btnSintese = $('#fazer-sintese');
      const fb = $('.fb', lab);
      const caixa = $('.sintese', lab);

      /**
       * Faz: atualiza os estados expandidos das visões teóricas e habilita a síntese quando behaviorismo e gestalt tiverem sido ouvidos.
       * Recebe: nada.
       * Devolve: nada.
       */
      function desenhar() {
        $$('[data-visao]', lab).forEach(btn => {
          const k = btn.dataset.visao;
          btn.setAttribute('aria-expanded', String(ouvidas[k]));
          $(`[data-fala="${k}"]`, lab).hidden = !ouvidas[k];
        });

        const pronto = ouvidas.behaviorismo && ouvidas.gestalt;
        btnSintese.setAttribute('aria-disabled', String(!pronto || feita));
        $('[data-fala="orsha"]', lab).hidden = !feita;
        caixa.classList.toggle('feita', feita);
      }

      $$('[data-visao]', lab).forEach(btn => {
        btn.addEventListener('click', () => {
          ouvidas[btn.dataset.visao] = true;
          desenhar();
        });
      });

      btnSintese.addEventListener('click', () => {
        if (feita) return;

        const faltam = [
          !ouvidas.behaviorismo && 'o Behaviorismo',
          !ouvidas.gestalt && 'a Gestalt'
        ].filter(Boolean);

        if (faltam.length) {
          feedback(fb, 'erro', `Ainda falta ouvir ${faltam.join(' e ')}. A síntese precisa das duas visões.`);
          return;
        }

        feita = true;
        desenhar();
        feedback(fb, 'ok', 'Por isso a Teoria Sociocultural é uma síntese: ela junta o ambiente, de fora, e a mente, de dentro, e coloca a cultura no meio.');
        window.Orsha.voz('luiza');
      });

      desenhar();
    })();

    // 3. Laboratório de andaime nas funções psicológicas (Bruno Marte)
    (() => {
      const lab = $('#lab-andaime');
      if (!lab) return;

      const ITENS = [
        { t: 'Linguagem como comunicação primitiva', tipo: 'elementar', chave: 'comunicação primitiva', exp: 'Comunicação primitiva, como o latido ou o choro, vem da biologia e não precisa de cultura: é elementar.' },
        { t: 'Percepção mediada por conteúdos culturais', tipo: 'superior', chave: 'mediada por conteúdos culturais', exp: 'Quando a cultura ajuda a dar sentido ao que se percebe, a percepção é mediada: é superior.' },
        { t: 'Atenção involuntária', tipo: 'elementar', chave: 'involuntária', exp: 'Involuntária é a atenção que o meio captura, como virar a cabeça para um barulho: é regulada pelo meio, então é elementar.' },
        { t: 'Memória mediada por signos', tipo: 'superior', chave: 'mediada por signos', exp: 'Uma lista, uma anotação ou um nó no dedo são signos que apoiam a memória: é superior.' },
        { t: 'Linguagem estruturante do pensamento', tipo: 'superior', chave: 'estruturante do pensamento', exp: 'Quando a linguagem organiza o pensamento, ela é típica da espécie humana: é superior.' },
        { t: 'Percepção puramente fisiológica', tipo: 'elementar', chave: 'puramente fisiológica', exp: 'Puramente fisiológica quer dizer só o corpo reagindo, sem conteúdo cultural, como a percepção do cachorro da tira: é elementar.' },
        { t: 'Atenção voluntária', tipo: 'superior', chave: 'voluntária', exp: 'Voluntária é a atenção que a própria pessoa dirige, por escolha: é autorregulada, então é superior.' },
        { t: 'Memória não mediada', tipo: 'elementar', chave: 'não mediada', exp: 'Sem nenhum signo para ajudar, a memória depende só do registro biológico: é elementar.' }
      ];

      const DICAS = [
        'Agora sem ajuda: você já consegue fazer isso por conta própria.',
        'Dica do Bruno: só a palavra destacada.',
        'Dica do Bruno: a palavra destacada já diz muito.',
        'Dica do Bruno: leia as duas definições e procure a palavra destacada.'
      ];

      let fila;
      let andaime;
      let feitos;
      const itemEl = $('#andaime-item');
      const defs = $('#andaime-defs');
      const dica = $('#andaime-dica');
      const cont = $('#andaime-cont');
      const fb = $('.fb', lab);
      const botoes = $('.opcoes', lab);

      /**
       * Faz: reinicia a fila de funções psicológicas, o nível de andaime e o contador de acertos.
       * Recebe: nada.
       * Devolve: nada.
       */
      function reiniciar() {
        fila = ITENS.slice();
        andaime = 3;
        feitos = 0;
        fb.textContent = '';
        fb.className = 'fb';
        desenhar();
      }

      /**
       * Faz: renderiza o item atual, o destaque de palavra-chave conforme o nível de andaime e as dicas de apoio.
       * Recebe: nada.
       * Devolve: nada.
       */
      function desenhar() {
        $$('#andaime-ajuda i', lab).forEach((ind, idx) => {
          ind.classList.toggle('on', idx < andaime);
        });
        $('#andaime-ajuda', lab).setAttribute('aria-label', `Ajuda do Bruno: nível ${andaime} de 3`);

        if (!fila.length) {
          cont.textContent = '8 de 8 funções';
          itemEl.textContent = 'Todas as funções classificadas!';
          defs.hidden = true;
          dica.textContent = '';
          botoes.innerHTML = '<button class="btn btn-sm" type="button" data-refazer>Recomeçar</button>';
          return;
        }

        const atual = fila[0];
        cont.textContent = `Função ${feitos + 1} de 8`;
        itemEl.replaceChildren();

        if (andaime >= 1) {
          const pos = atual.t.indexOf(atual.chave);
          const mark = document.createElement('mark');
          mark.textContent = atual.chave;
          itemEl.append(atual.t.slice(0, pos), mark, atual.t.slice(pos + atual.chave.length));
        } else {
          itemEl.textContent = atual.t;
        }

        defs.hidden = andaime < 3;
        dica.textContent = DICAS[andaime];
      }

      lab.addEventListener('click', e => {
        if (e.target.closest('[data-refazer]')) {
          botoes.innerHTML = '<button class="btn" type="button" data-resp="elementar">Elementar</button><button class="btn" type="button" data-resp="superior">Superior</button>';
          reiniciar();
          return;
        }

        const btn = e.target.closest('[data-resp]');
        if (!btn || !fila.length) return;

        const atual = fila[0];
        if (btn.dataset.resp === atual.tipo) {
          fila.shift();
          feitos++;
          andaime = Math.max(0, andaime - 1);
          feedback(fb, 'ok', `Isso! ${atual.exp}`);
        } else {
          fila.push(fila.shift());
          andaime = Math.min(3, andaime + 1);
          feedback(fb, 'erro', `Ainda não. ${atual.exp} A ajuda do Bruno volta um pouco.`);
        }

        if (!fila.length) {
          feedback(fb, 'ok', `Você terminou com a ajuda do Bruno no nível ${andaime}. O que no começo precisava de apoio agora você faz por conta própria: para Vygotsky, é assim que o aprendizado avança, na zona de desenvolvimento proximal.`);
          window.Orsha.voz('bruno');
        }

        desenhar();
      });

      reiniciar();
    })();

    // 4. Laboratório de interação social direta ou indireta (Sandra Bolacha)
    (() => {
      const lab = $('#lab-interacao');
      if (!lab) return;

      const SITUACOES = [
        {
          t: 'Você aprende uma receita com a sua avó, cozinhando ao lado dela.',
          r: 'direta',
          ok: 'Isso, direta: vocês estão lado a lado, e ela mostra, fala e corrige na hora. A língua e os gestos da cozinha passam de uma pessoa para a outra.',
          erro: 'Essa é direta: a sua avó está ali, ao seu lado, mostrando e falando na hora.'
        },
        {
          t: 'Anos depois, você segue a mesma receita, escrita à mão no caderno dela.',
          r: 'indireta',
          ok: 'Isso, indireta: a sua avó não está ali, mas continua presente pela escrita. O caderno guarda um sistema simbólico que ela compartilhou com você.',
          erro: 'Essa é indireta: a sua avó não está presente, mas fala com você pela receita escrita, que é um sistema simbólico.'
        },
        {
          t: 'Você tira uma dúvida com a Sandra no intervalo da aula.',
          r: 'direta',
          ok: 'Isso, direta: vocês conversam frente a frente, no mesmo momento.',
          erro: 'Essa é direta: a Sandra está ali, conversando com você no mesmo momento.'
        },
        {
          t: 'Você lê um texto que Vygotsky escreveu há quase cem anos.',
          r: 'indireta',
          ok: 'Isso, indireta: Vygotsky viveu de 1896 a 1934, mas chega até você pela língua escrita. O outro social pode estar longe no tempo.',
          erro: 'Essa é indireta: Vygotsky não está aqui, mas fala com você pelo texto. A escrita é o sistema simbólico que faz essa ponte.'
        }
      ];

      let atual = 0;
      let acertos = 0;
      const chat = $('#interacao-chat');
      const opcoes = $('#interacao-opcoes');
      const prox = $('#interacao-prox');

      /**
       * Faz: adiciona uma mensagem ao histórico de diálogo do laboratório de interação.
       * Recebe: `texto` (string) e `classe` (string opcional).
       * Devolve: nada.
       */
      function dizer(texto, classe) {
        const li = document.createElement('li');
        if (classe) li.className = classe;
        li.textContent = texto;
        chat.append(li);
      }

      /**
       * Faz: atualiza a visibilidade dos botões de resposta conforme o andamento das situações.
       * Recebe: nada.
       * Devolve: nada.
       */
      function desenhar() {
        opcoes.hidden = acertos === SITUACOES.length || !prox.hidden;
      }

      /**
       * Faz: exibe o enunciado da próxima situação de interação social no chat.
       * Recebe: nada.
       * Devolve: nada.
       */
      function proxima() {
        prox.hidden = true;
        dizer(`Situação ${atual + 1} de 4: ${SITUACOES[atual].t}`);
        desenhar();
      }

      opcoes.addEventListener('click', e => {
        const btn = e.target.closest('[data-resp]');
        if (!btn) return;

        const sit = SITUACOES[atual];
        const certo = btn.dataset.resp === sit.r;
        dizer(btn.dataset.resp === 'direta' ? 'Direta!' : 'Indireta!', 'eu');

        if (certo) {
          dizer(sit.ok, 'fb-ok');
          acertos++;
          atual++;
          if (acertos === SITUACOES.length) {
            dizer('Direta ou indireta, toda interação é com o outro social, e é nela que a gente compartilha e internaliza os sistemas simbólicos.');
            window.Orsha.voz('sandra');
          } else {
            prox.hidden = false;
          }
        } else {
          dizer(sit.erro + ' Tente de novo.', 'fb-erro');
        }

        desenhar();
        if (!prox.hidden) $('button', prox).focus();
      });

      $('button', prox).addEventListener('click', () => {
        proxima();
        $('button', opcoes).focus();
      });

      proxima();
    })();

    // 5. Laboratório de mediação por instrumento ou signo (Elis Menina)
    (() => {
      const lab = $('#lab-mediacao');
      if (!lab) return;

      const OBJ = {
        quadro: {
          objeto: 'o quadro na parede', med: 'martelo', icone: '🔨', tipo: 'instrumento', comMed: 'Com um martelo',
          pergunta: 'O martelo é um instrumento físico ou um signo?',
          direto: 'Sem nada no meio, só com as mãos, o prego não entra na parede. A relação direta tem limites.',
          mediado: 'Com o martelo no meio, a relação deixou de ser direta. Agora diga: que tipo de elemento é ele?',
          ok: 'Isso: o martelo é um instrumento físico. Ele fica entre você e a natureza, tem orientação externa e amplia o que você consegue transformar.',
          erro: 'Quase. O martelo não muda o seu pensamento, ele muda a parede: tem orientação externa. Por isso é um instrumento físico.'
        },
        feira: {
          objeto: 'as compras da feira', med: 'lista escrita', icone: '📝', tipo: 'signo', comMed: 'Com uma lista escrita',
          pergunta: 'A lista escrita é um instrumento físico ou um signo?',
          direto: 'Só de cabeça, alguma coisa sempre fica para trás: é a memória não mediada.',
          mediado: 'Com a lista no meio, a memória passou a ser mediada. Agora diga: que tipo de elemento é ela?',
          ok: 'Isso: a lista é um signo. Ela é orientada para o próprio sujeito e apoia uma ação psicológica, a memória. É a memória mediada por signos do quadro do Bruno.',
          erro: 'Quase. A lista não transforma nada lá fora: ela ajuda a memória de quem escreveu, ou seja, é orientada para o próprio sujeito. Por isso é um signo.'
        },
        rua: {
          objeto: 'a travessia da rua', med: 'semáforo', icone: '🚦', tipo: 'signo', comMed: 'Com um semáforo',
          pergunta: 'O semáforo é um instrumento físico ou um signo?',
          direto: 'Só olhando os carros, cada pessoa decide do seu jeito, sem um código em comum.',
          mediado: 'Com o semáforo no meio, todo mundo passa a seguir o mesmo código. Agora diga: que tipo de elemento é ele?',
          ok: 'Isso: o semáforo é um signo. As cores não empurram ninguém; elas orientam a ação de quem vê, como as placas de trânsito que a Elis mostrou.',
          erro: 'Quase. O semáforo não move nada com força: ele dirige a ação das pessoas com cores que todos aprenderam. Isso é um signo.'
        }
      };

      let atual = 'quadro';
      const caminho = {};
      const tipo = {};
      const diag = $('#diagrama');
      const passo = $('#mediacao-passo');
      const fb = $('.fb', lab);

      passo.innerHTML = `
        <p><strong>Como você vai fazer?</strong></p>
        <div class="opcoes"><button class="btn btn-sm" type="button" data-cam="direto">Direto, sem nada no meio</button><button class="btn btn-sm" type="button" data-cam="mediado"></button></div>
        <div class="passo" data-etapa="tipo"><p><strong data-pergunta></strong></p>
        <div class="opcoes"><button class="btn btn-sm" type="button" data-tipo="instrumento">Instrumento físico</button><button class="btn btn-sm" type="button" data-tipo="signo">Signo</button></div></div>`;

      /**
       * Faz: atualiza o diagrama de mediação, os botões de caminho e a etapa de classificação de instrumento ou signo.
       * Recebe: nada.
       * Devolve: nada.
       */
      function desenhar() {
        const o = OBJ[atual];
        const mediado = caminho[atual] === 'mediado';

        $$('[data-obj]', lab).forEach(btn => {
          btn.setAttribute('aria-pressed', String(btn.dataset.obj === atual));
          btn.classList.toggle('feito', !!tipo[btn.dataset.obj]);
        });

        diag.classList.toggle('mediado', mediado);
        $('#med-icone').textContent = mediado ? o.icone : '?';
        $('#med-rotulo').textContent = mediado ? o.med : 'Mediador';
        $('#obj-rotulo').textContent = o.objeto;
        $('#diagrama-desc').textContent = mediado
          ? `Relação mediada: Sujeito, depois ${o.med}, depois Objeto (${o.objeto}).`
          : `Relação direta entre Sujeito e Objeto (${o.objeto}).`;

        $('[data-cam="mediado"]', passo).textContent = o.comMed;
        $$('[data-cam]', passo).forEach(btn => {
          btn.setAttribute('aria-pressed', String(caminho[atual] === btn.dataset.cam));
        });

        $('[data-etapa="tipo"]', passo).hidden = !mediado;
        $('[data-pergunta]', passo).textContent = o.pergunta;
        $$('[data-tipo]', passo).forEach(btn => {
          btn.setAttribute('aria-pressed', String(tipo[atual] === btn.dataset.tipo));
        });
      }

      $$('[data-obj]', lab).forEach(btn => {
        btn.addEventListener('click', () => {
          atual = btn.dataset.obj;
          fb.textContent = '';
          fb.className = 'fb';
          desenhar();
        });
      });

      passo.addEventListener('click', e => {
        const o = OBJ[atual];
        const cam = e.target.closest('[data-cam]');
        if (cam) {
          caminho[atual] = cam.dataset.cam;
          feedback(fb, '', cam.dataset.cam === 'direto' ? o.direto : o.mediado);
          desenhar();
          return;
        }

        const tp = e.target.closest('[data-tipo]');
        if (!tp) return;

        if (tp.dataset.tipo === o.tipo) {
          tipo[atual] = o.tipo;
          feedback(fb, 'ok', o.ok);
          if (Object.keys(OBJ).every(k => tipo[k])) {
            feedback(fb, 'ok', o.ok + ' Martelo, lista e semáforo: os instrumentos agem sobre o mundo e os signos agem sobre a mente. Os dois são mediadores.');
            window.Orsha.voz('elis');
          }
        } else {
          feedback(fb, 'erro', o.erro);
        }

        desenhar();
      });

      desenhar();
    })();

    // 6. Abas comparativas Animais × Humanos (Elis Menina)
    (() => {
      const lab = $('#animais-humanos');
      if (!lab) return;

      const abas = $$('[role=tab]', lab);
      const fb = $('.fb', lab);
      const vistas = new Set(['desenvolvimento']);

      /**
       * Faz: ativa a aba comparativa selecionada, exibe o painel correspondente e registra a visualização.
       * Recebe: `aba` (Element da aba) e `focar` (booleano para mover o foco para a aba).
       * Devolve: nada.
       */
      function ativar(aba, focar) {
        abas.forEach(item => {
          const ativa = item === aba;
          item.setAttribute('aria-selected', String(ativa));
          item.tabIndex = ativa ? 0 : -1;
          $('#' + item.getAttribute('aria-controls')).hidden = !ativa;
        });

        if (focar) aba.focus();
        vistas.add(aba.id.replace('aba-', ''));

        if (vistas.size === 3) {
          feedback(fb, 'ok', 'Nas três tiras, o pássaro faz tudo do mesmo jeito, na hora, e vai embora. Os humanos planejam, constroem juntos e deixam o que fizeram para quem vem depois: o instrumento ganha uma história.');
        }
      }

      abas.forEach((aba, i) => {
        aba.addEventListener('click', () => ativar(aba, false));
        aba.addEventListener('keydown', e => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const passo = e.key === 'ArrowRight' ? 1 : -1;
            ativar(abas[(i + passo + abas.length) % abas.length], true);
          } else if (e.key === 'Home') {
            e.preventDefault();
            ativar(abas[0], true);
          } else if (e.key === 'End') {
            e.preventDefault();
            ativar(abas[abas.length - 1], true);
          }
        });
      });
    })();

    // 7. Controle de leituras recomendadas (Diana Liz)
    (() => {
      const caixa = $('#leituras');
      if (!caixa) return;

      const totalTextos = $$('[data-leitura]', caixa).length;
      let lidos = window.Orsha.lista('orsha.lidos');

      /**
       * Faz: atualiza os botões de leitura, o estado visual de cada item e o contador total de textos lidos.
       * Recebe: nada.
       * Devolve: nada.
       */
      function desenhar() {
        $$('[data-leitura]', caixa).forEach(li => {
          const lido = lidos.includes(li.dataset.leitura);
          const btn = $('button', li);
          li.classList.toggle('lida', lido);
          btn.setAttribute('aria-pressed', String(lido));
          btn.textContent = lido ? 'Lido ✓' : 'Marcar como lido';
        });

        $$('[data-lidos-total]', caixa).forEach(el => {
          el.textContent = lidos.length;
        });
      }

      caixa.addEventListener('click', e => {
        const btn = e.target.closest('button');
        if (!btn) return;

        const id = btn.closest('[data-leitura]').dataset.leitura;
        lidos = lidos.includes(id) ? lidos.filter(x => x !== id) : lidos.concat(id);
        window.Orsha.gravar('orsha.lidos', lidos);
        desenhar();

        if (lidos.length === totalTextos) {
          window.Orsha.voz('diana');
        }
      });

      desenhar();
    })();
  });
})();