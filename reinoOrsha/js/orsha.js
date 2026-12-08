/**
 * Faz: cria ou reutiliza o módulo central `Orsha` com helpers de DOM e armazenamento local, metadados dos personagens, vozes no balão de pensamento e leitor de quadrinhos.
 * Recebe: nada.
 * Devolve: objeto público `Orsha`.
 */
const Orsha = window.Orsha || (() => {
  document.documentElement.lang = 'pt-BR';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /**
   * Faz: lê e converte de JSON um valor salvo no `localStorage`, devolvendo o valor padrão se estiver ausente ou inválido.
   * Recebe: `k` (chave string) e `p` (valor padrão).
   * Devolve: valor desserializado ou `p`.
   */
  const ler = (k, p) => {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v == null ? p : v;
    } catch {
      return p;
    }
  };

  /**
   * Faz: serializa em JSON e grava um valor no `localStorage`, ignorando falhas de acesso ao armazenamento.
   * Recebe: `k` (chave string) e `v` (valor serializável).
   * Devolve: nada.
   */
  const gravar = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  };

  /**
   * Faz: recupera uma lista salva no `localStorage`, garantindo o retorno de um array.
   * Recebe: `k` (chave string).
   * Devolve: array recuperado ou array vazio.
   */
  const lista = k => {
    const v = ler(k, []);
    return Array.isArray(v) ? v : [];
  };

  // Metadados dos personagens, ordem da jornada e avatares recortados
  const PESSOAS = {
    luiza: { nome: 'Luiza Soma', tema: 'Surgimento e teóricos', cor: 'laranja', lab: '#lab-sintese' },
    bruno: { nome: 'Bruno Marte', tema: 'Pressupostos teóricos', cor: 'rosa', lab: '#lab-andaime' },
    sandra: { nome: 'Sandra Bolacha', tema: 'Relações e interações', cor: 'roxo', lab: '#lab-interacao' },
    elis: { nome: 'Elis Menina', tema: 'Sistemas simbólicos e instrumentos', cor: 'verde', lab: '#lab-mediacao' },
    diana: { nome: 'Diana Liz', tema: 'Teoria nas mídias', cor: 'azul', lab: '#leituras' }
  };

  const ORDEM = ['luiza', 'bruno', 'sandra', 'elis', 'diana'];

  const AVATARES = {
    prot: { src: '../imagensOrsha/prot-3.png', ax: '-40%', ay: '-1%' },
    luiza: { src: '../imagensOrsha/luiza-2.png', ax: '-58%', ay: '1%' },
    bruno: { src: '../imagensOrsha/bruno-1.png', ax: '-42%', ay: '-2%' },
    sandra: { src: '../imagensOrsha/sandra-1.png', ax: '-44%', ay: '-16%' },
    elis: { src: '../imagensOrsha/elis-6.png', ax: '-36%', ay: '-10%' },
    diana: { src: '../imagensOrsha/diana-1.png', ax: '-33%', ay: '-14%' }
  };

  const TITULOS = {
    conversas: 'Conversas · Reino de Orsha',
    luiza: 'Luiza Soma · Surgimento e teóricos · Reino de Orsha',
    bruno: 'Bruno Marte · Pressupostos teóricos · Reino de Orsha',
    sandra: 'Sandra Bolacha · Relações e interações · Reino de Orsha',
    elis: 'Elis Menina · Sistemas simbólicos e instrumentos · Reino de Orsha',
    diana: 'Diana Liz · Teoria nas mídias · Reino de Orsha',
    missao: 'Missão · Reino de Orsha'
  };

  const NUVEM = 'M24 74C10 75 3 62 10 53C2 44 9 30 22 32C22 17 38 9 50 16C56 4 76 3 82 15C94 8 110 15 108 29C120 31 124 46 115 54C121 65 110 76 98 72C92 81 76 82 70 74C63 81 47 81 42 74C36 79 27 78 24 74Z';

  const ehConversas = Boolean($('#app'));
  let vistas = lista('orsha.conversas');
  let vozes = lista('orsha.vozes').filter(id => PESSOAS[id]);
  let telaAtual = 'conversas';
  let seqNuvem = 0;
  let timerToast = null;

  /**
   * Faz: preenche os contêineres de avatar com a imagem e o recorte CSS correspondentes ao personagem indicado em `data-av`.
   * Recebe: `raiz` (Element ou Document, padrão `document`).
   * Devolve: nada.
   */
  function montarAvatares(raiz = document) {
    $$('[data-av]', raiz).forEach(el => {
      const av = AVATARES[el.dataset.av];
      if (!av || el.firstChild) return;
      el.setAttribute('data-p', el.dataset.av);
      el.style.setProperty('--ax', av.ax);
      el.style.setProperty('--ay', av.ay);
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `<img src="${av.src}" alt="">`;
    });
  }

  /**
   * Faz: gera o SVG do balão de pensamento com faixas coloridas para cada voz desbloqueada no Reino de Orsha.
   * Recebe: nada.
   * Devolve: string HTML com o elemento `<svg>`.
   */
  function svgNuvem() {
    const id = 'nuvem-' + (++seqNuvem);
    const faixas = ORDEM.map((v, i) => (
      `<rect class="faixa" data-voz="${v}" x="${4 + i * 23.2}" y="0" width="23.6" height="84"/>`
    )).join('');

    return `<svg class="nuvem" viewBox="0 0 124 100" aria-hidden="true" focusable="false"><defs><clipPath id="${id}"><path d="${NUVEM}"/></clipPath></defs><g clip-path="url(#${id})">${faixas}</g><path class="contorno" d="${NUVEM}"/><circle class="bolha" cx="27" cy="88" r="5.5"/><circle class="bolha" cx="16" cy="96" r="3.2"/></svg>`;
  }

  /**
   * Faz: atualiza o estado visual e textual das listas de contatos, próximos passos e do botão principal da tela de conversas.
   * Recebe: `atual` (chave da tela ativa, opcional).
   * Devolve: nada.
   */
  function atualizarContatos(atual) {
    if (!ehConversas) return;
    if (atual) telaAtual = atual;

    $$('.contato').forEach(link => {
      const id = link.dataset.contato;
      const estado = $('.ct-estado', link);

      if (id === telaAtual) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');

      if (id === 'missao') {
        estado.textContent = `${vozes.length} de 5 vozes no balão`;
        return;
      }

      const vista = vistas.includes(id);
      const temVoz = vozes.includes(id);
      link.classList.toggle('vista', vista);
      link.classList.toggle('voz', temVoz);
      estado.textContent = temVoz ? 'Voz no seu balão ✓' : vista ? 'Histórico de Conversa' : 'Conversar com';
    });

    $$('.prox[data-contato]').forEach(link => {
      const id = link.dataset.contato;
      $('.prox-rot', link).textContent = vistas.includes(id)
        ? 'Histórico de Conversa'
        : (link.dataset.rotNovo || 'Conversar com');
    });

    const prox = $('#hub-proximo');
    if (prox) {
      const seta = $('.seta', prox);
      const falta = ORDEM.find(id => !vozes.includes(id));

      if (falta) {
        prox.href = '#' + falta;
        prox.dataset.p = falta;
        prox.textContent = (vozes.length ? 'Continuar: ' : '') + 'Conversar com ' + PESSOAS[falta].nome + ' ';
      } else {
        prox.href = '#missao';
        prox.dataset.p = 'prot';
        prox.textContent = 'Ir para a missão ';
      }

      if (seta) prox.append(seta);
    }
  }

  /**
   * Faz: exibe a tela ou seção correspondente ao hash da URL e registra o acesso à conversa quando aplicável.
   * Recebe: `hash` (string com o fragmento da URL).
   * Devolve: nada.
   */
  function irPara(hash) {
    if (!ehConversas) return;
    const alvoId = decodeURIComponent((hash || '').replace('#', '')) || 'conversas';
    let tela = $(`[data-tela="${alvoId}"]`);
    let alvo = null;

    if (!tela) {
      alvo = document.getElementById(alvoId);
      tela = alvo ? alvo.closest('[data-tela]') : $('[data-tela="conversas"]');
    }

    const nome = tela.dataset.tela;
    const mudou = tela.hidden;

    $$('[data-tela]').forEach(t => {
      t.hidden = t !== tela;
    });

    $('#app').dataset.p = nome;
    document.title = TITULOS[nome] || TITULOS.conversas;

    const pessoa = PESSOAS[nome];
    $('#topo-onde').textContent = pessoa
      ? `${pessoa.nome} · ${pessoa.tema}`
      : nome === 'missao' ? 'Missão' : 'Conversas';

    if (pessoa && !vistas.includes(nome)) {
      vistas.push(nome);
      gravar('orsha.conversas', vistas);
    }

    atualizarContatos(nome);

    if (alvo) requestAnimationFrame(() => alvo.scrollIntoView({ block: 'start' }));
    else if (mudou) window.scrollTo(0, 0);
  }

  /**
   * Faz: sincroniza as cores preenchidas nos balões de pensamento, o contador de vozes e o resumo exibido na tela de missão.
   * Recebe: nada.
   * Devolve: nada.
   */
  function atualizarVozes() {
    $$('.nuvem .faixa').forEach(r => {
      r.classList.toggle('on', vozes.includes(r.dataset.voz));
    });

    $$('[data-vozes-total]').forEach(el => {
      el.textContent = vozes.length;
    });

    const prog = $('#progresso');
    if (prog) {
      prog.setAttribute('aria-label', `Seu balão de pensamento: ${vozes.length} de 5 vozes. Ver a missão.`);
    }

    const resumo = $('#resumo-vozes');
    if (resumo) {
      resumo.replaceChildren();
      ORDEM.forEach(id => {
        const p = PESSOAS[id];
        const tem = vozes.includes(id);
        const li = document.createElement('li');
        li.dataset.p = id;
        li.className = tem ? 'tem' : '';
        li.innerHTML = `<span class="tinta-voz" aria-hidden="true"></span><span><strong>${p.nome}</strong> · ${p.cor} · ${tem ? 'no seu balão' : 'ainda não'}</span>`
          + (tem ? `<a href="#${id}">Histórico de Conversa</a>` : `<a href="${p.lab}">Concluir a conversa</a>`);
        resumo.append(li);
      });

      const frase = $('#resumo-frase');
      if (frase) {
        frase.textContent = vozes.length === 5
          ? 'O seu balão tem as cinco vozes do reino.'
          : `Você tem ${vozes.length} de 5 vozes. As que faltam estão abaixo.`;
      }
    }

    atualizarContatos();
  }

  /**
   * Faz: adiciona a cor de um personagem ao balão de pensamento e dispara o aviso visual temporário na tela.
   * Recebe: `id` (string correspondente à chave em `PESSOAS`).
   * Devolve: nada.
   */
  function ganharVoz(id) {
    if (!PESSOAS[id] || vozes.includes(id)) return;
    vozes.push(id);
    gravar('orsha.vozes', vozes);
    atualizarVozes();

    const toast = $('#toast');
    if (!toast) return;

    $('#toast-nome').textContent = PESSOAS[id].nome;
    $('#toast-texto').textContent = `A cor ${PESSOAS[id].cor} entrou no seu balão de pensamento (${vozes.length} de 5).`;
    toast.hidden = false;
    toast.style.animation = 'none';
    void toast.offsetWidth;
    toast.style.animation = '';

    clearTimeout(timerToast);
    timerToast = setTimeout(() => {
      toast.hidden = true;
    }, 4200);
  }

  // Definições das tiras em quadrinhos e recortes quadro a quadro
  const QUADRINHOS = {
    funcoes: {
      src: '../imagensOrsha/tira-funcoes.jpg', W: 1600, H: 1585,
      titulo: 'Funções psicológicas', rotulo: 'Tira · Funções psicológicas',
      quadros: [[0.0138, 0.0132, 0.485, 0.481], [0.5106, 0.0132, 0.4756, 0.481], [0.0138, 0.5073, 0.485, 0.481], [0.5106, 0.5073, 0.4756, 0.481]],
      alt: [
        'Ariel, de chapéu e óculos, senta no chão e faz um “toca aqui” com um cachorro caramelo.',
        'O cachorro encosta no ombro de Ariel, de olho na bolsa; Ariel se vira, com cara de desconfiança.',
        'Ariel mostra um ossinho ao cachorro, que fica de pé, de língua de fora.',
        'O cachorro sorri, satisfeito, e Ariel ri com a mão no rosto.'
      ],
      trans: [
        'Ariel: Sabe amigão, as vezes eu sinto que você possui funções psicológicas superiores para me entender...',
        'Ariel: ...Espera, o que você está olhando aí?',
        'Ariel: Você quer isso aqui, não é, espertinho?',
        'Ariel: Ai ai, sempre esqueço que você só tem uma percepção puramente fisiológica.'
      ]
    },
    interacoes: {
      src: '../imagensOrsha/tira-interacoes.jpg', W: 2400, H: 784, semFala: true,
      titulo: 'Interações sociais', rotulo: 'Tira · Interações sociais',
      quadros: [[0.0083, 0.0855, 0.243, 0.8865], [0.2588, 0.0855, 0.2367, 0.8865], [0.504, 0.0855, 0.243, 0.8865], [0.755, 0.0855, 0.237, 0.8865]],
      alt: [
        'Ariel conversa com Elis Menina, que responde com um balão de fala verde.',
        'Ariel escuta Diana Liz, que fala com um balão de fala azul.',
        'Ariel cumprimenta Bruno Marte, que acena e fala com um balão de fala rosa.',
        'Ariel lê um livro; o balão de pensamento sobre a cabeça junta as três cores: verde, azul e rosa.'
      ],
      trans: [
        'Ariel conversa com Elis Menina, que responde com um balão verde.',
        'Ariel escuta Diana Liz, que fala com um balão azul.',
        'Ariel cumprimenta Bruno Marte, que fala com um balão rosa.',
        'Ariel, lendo, pensa: o balão de pensamento tem as três cores juntas. Título da tira: “Nós nos tornamos nós mesmos através dos outros”, Lev Vygotsky.'
      ]
    },
    desenvolvimento: {
      src: '../imagensOrsha/tira-desenvolvimento.jpg', W: 2000, H: 922, inicio: 'inteira',
      titulo: 'Desenvolvimento', rotulo: 'Desenvolvimento', rotulos: ['Animais', 'Humanos'],
      quadros: [[0.017, 0.1323, 0.4775, 0.8395], [0.5045, 0.1323, 0.4775, 0.8395]],
      alt: [
        'Animais: um pássaro voa até uma árvore grande, animado para construir o ninho.',
        'Seres humanos: Ariel aponta para a mesma árvore e planeja construir ali um centro de pesquisas.'
      ],
      trans: [
        'Animais: não desenvolvem instrumentos específicos e não aperfeiçoam (uso imediato). Pássaro: Oba! Essa árvore é perfeita para eu poder construir o meu ninho! Vou fazer uma casa de barro assim como todos da minha espécie!',
        'Seres humanos: desenvolvidos para um determinado fim com aperfeiçoamentos (guardados para uso posterior). Ariel: Esse lugar é perfeito para a construção do Centro de Pesquisas Cognosis! Utilizarei instrumentos para modificar a natureza ao meu favor, e deixarei esse lugar para os próximos exploradores da Jornada da Cognição.'
      ]
    },
    construcao: {
      src: '../imagensOrsha/tira-construcao.jpg', W: 2000, H: 925, inicio: 'inteira',
      titulo: 'Construção desses instrumentos', rotulo: 'Construção desses instrumentos', rotulos: ['Animais', 'Humanos'],
      quadros: [[0.018, 0.1697, 0.479, 0.7957], [0.5065, 0.1697, 0.479, 0.7957]],
      alt: [
        'Animais: o pássaro, num galho, segura um pouco de barro ao lado da casinha que está fazendo.',
        'Seres humanos: Ariel, de martelo na mão, constrói uma casa na árvore; Elis Menina sobe a escada.'
      ],
      trans: [
        'Animais: não preservam sua função como uma conquista social. Pássaro: Minha casinha de barro vai ser uma ótima moradia!',
        'Seres humanos: caráter social, pois é fruto do trabalho humano. Ariel: Oi Elis! O que você achou da construção? Elis Menina: É uma bela casa na árvore! Ela será um ótimo lugar para os visitantes do Reino de Orsha estudarem!'
      ]
    },
    historia: {
      src: '../imagensOrsha/tira-historia.jpg', W: 2000, H: 920, inicio: 'inteira',
      titulo: 'História', rotulo: 'História', rotulos: ['Animais', 'Humanos'],
      quadros: [[0.0175, 0.187, 0.4765, 0.7804], [0.5035, 0.187, 0.4765, 0.7804]],
      alt: [
        'Animais: o pássaro voa para longe e deixa a casa de barro para trás.',
        'Seres humanos: a casa na árvore está pronta, com a placa Centro de Pesquisas Cognosis, e Ariel olha para ela, feliz.'
      ],
      trans: [
        'Animais: não guardam os instrumentos para uso futuro. Pássaro: Hora de ir para outro lugar.',
        'Seres humanos: significado construído ao longo da história. Ariel: Com certeza esse centro será um marco para os estudos da cognição.'
      ]
    }
  };

  /**
   * Faz: monta o leitor interativo de quadrinhos com navegação por quadro, visualização da página inteira, toque, teclado e transcrição.
   * Recebe: `fig` (Element `<figure>`) e `cfg` (objeto de configuração da tira).
   * Devolve: nada.
   */
  function quadrinho(fig, cfg) {
    fig.classList.add('hq-' + fig.dataset.hq);
    fig.tabIndex = 0;
    fig.setAttribute('role', 'group');
    fig.setAttribute('aria-roledescription', 'quadrinho');

    const antes = fig.querySelector('.citacao-tira');
    const legenda = fig.querySelector('figcaption');

    fig.innerHTML = `
      <div class="hq-top"><span class="hq-tit"></span><span class="hq-cont" aria-live="polite"></span></div>
      <div class="hq-jan"><img alt=""></div>
      <img class="hq-pag" alt="" hidden>
      <div class="hq-ctl">
        <button class="btn btn-sm hq-ant" type="button" aria-label="Quadro anterior">◀</button>
        <div class="pontos"></div>
        <button class="btn btn-sm hq-prox" type="button" aria-label="Próximo quadro">▶</button>
      </div>
      <div class="hq-tog-wrap"><button class="btn btn-sm hq-tog" type="button">Ver página inteira</button></div>
      <details class="trans"><summary></summary><ol></ol></details>`;

    if (antes) fig.prepend(antes);
    if (legenda) fig.append(legenda);

    const jan = $('.hq-jan', fig);
    const img = $('.hq-jan img', fig);
    const pag = $('.hq-pag', fig);
    const tog = $('.hq-tog', fig);
    const pontos = $('.pontos', fig);
    const ctl = $('.hq-ctl', fig);
    const total = cfg.quadros.length;

    let q = 0;
    let inteira = cfg.inicio === 'inteira' && window.matchMedia('(min-width: 901px)').matches;

    img.src = cfg.src;
    pag.src = cfg.src;
    pag.alt = `Página inteira da tira ${cfg.titulo}: ` + cfg.alt.join(' ');

    cfg.quadros.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pt';
      b.setAttribute('aria-label', `Ir para o quadro ${i + 1}` + (cfg.rotulos ? ` (${cfg.rotulos[i]})` : ''));
      b.innerHTML = '<i></i>';
      b.addEventListener('click', () => {
        q = i;
        inteira = false;
        desenhar();
      });
      pontos.append(b);
    });

    $('.trans summary', fig).textContent = cfg.semFala ? 'Ler a descrição dos quadros' : 'Ler a transcrição dos balões';
    const ol = $('.trans ol', fig);
    cfg.trans.forEach(t => {
      const li = document.createElement('li');
      li.textContent = t;
      ol.append(li);
    });

    /**
     * Faz: recorta e exibe o quadro selecionado ou a página inteira, atualizando rótulos e indicadores.
     * Recebe: nada.
     * Devolve: nada.
     */
    function desenhar() {
      const [x, y, w, h] = cfg.quadros[q];
      $('.hq-tit', fig).textContent = cfg.rotulo;
      $('.hq-cont', fig).textContent = inteira
        ? 'Página inteira'
        : `Quadro ${q + 1} de ${total}` + (cfg.rotulos ? ` · ${cfg.rotulos[q]}` : '');

      fig.setAttribute('aria-label', `Quadrinho: ${cfg.titulo}. Use as setas do teclado para mudar de quadro.`);
      jan.hidden = inteira;
      pag.hidden = !inteira;
      ctl.style.visibility = inteira ? 'hidden' : '';
      jan.style.aspectRatio = `${Math.round(w * cfg.W)} / ${Math.round(h * cfg.H)}`;
      jan.style.width = `min(100%, ${(70 * (w * cfg.W) / (h * cfg.H)).toFixed(1)}vh)`;
      img.style.width = (100 / w) + '%';
      img.style.height = (100 / h) + '%';
      img.style.left = (-x / w * 100) + '%';
      img.style.top = (-y / h * 100) + '%';
      img.alt = `Quadro ${q + 1} de ${total}: ` + cfg.alt[q];

      $$('.pt', pontos).forEach((b, i) => {
        b.setAttribute('aria-current', i === q && !inteira ? 'true' : 'false');
      });

      tog.textContent = inteira ? 'Ver quadro a quadro' : 'Ver página inteira';
    }

    /**
     * Faz: navega de forma circular para o quadro indicado e redesenha a tira.
     * Recebe: `i` (número inteiro do índice do quadro).
     * Devolve: nada.
     */
    const ir = i => {
      q = (i + total) % total;
      inteira = false;
      desenhar();
    };

    $('.hq-ant', fig).addEventListener('click', () => ir(q - 1));
    $('.hq-prox', fig).addEventListener('click', () => ir(q + 1));
    tog.addEventListener('click', () => {
      inteira = !inteira;
      desenhar();
    });

    fig.addEventListener('keydown', e => {
      if (e.target.closest('summary')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        ir(q + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        ir(q - 1);
      }
    });

    let toqueX = null;
    jan.addEventListener('touchstart', e => {
      toqueX = e.touches[0].clientX;
    }, { passive: true });

    jan.addEventListener('touchend', e => {
      if (toqueX == null) return;
      const dx = e.changedTouches[0].clientX - toqueX;
      toqueX = null;
      if (Math.abs(dx) > 40) ir(q + (dx < 0 ? 1 : -1));
    });

    desenhar();
  }

  document.addEventListener('DOMContentLoaded', () => {
    montarAvatares();
    $$('[data-nuvem]').forEach(el => {
      el.innerHTML = svgNuvem();
    });
    $$('[data-hq]').forEach(fig => {
      if (QUADRINHOS[fig.dataset.hq]) quadrinho(fig, QUADRINHOS[fig.dataset.hq]);
    });

    if (ehConversas) {
      window.addEventListener('hashchange', () => irPara(location.hash));
      irPara(location.hash);
      atualizarVozes();
    }
  });

  window.addEventListener('load', () => {
    if (!ehConversas) return;
    const id = location.hash.slice(1);
    if (!id || document.querySelector(`[data-tela="${id}"]`)) window.scrollTo(0, 0);
  });

  const api = { $, $$, ler, gravar, lista, voz: ganharVoz };
  window.Orsha = api;
  return api;
})();