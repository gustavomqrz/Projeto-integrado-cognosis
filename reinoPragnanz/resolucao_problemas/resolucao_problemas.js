/**
 * Faz: inicializa a sala Resolução de problemas do Reino de Prägnanz após o carregamento do DOM, registrando a visita à sala e montando o leitor de quadrinhos da tira extra sem fala "A ideia que ilumina".
 * Recebe: nada.
 * Devolve: nada.
 */
document.addEventListener('DOMContentLoaded', () => {
  NucleoPragnanz.iniciarSala('resolucao');

  const figuraTira = NucleoPragnanz.selecionar('#hq-tira2');
  if (!figuraTira) return;

  NucleoPragnanz.criarQuadrinho(figuraTira, {
    rotulo: 'Tira extra · A ideia que ilumina',
    titulo: 'A ideia que ilumina',
    src: '../imagensPragnanz/tira-ctd-2.jpg',
    larguraTotal: 2480,
    alturaTotal: 1673,
    semFala: true,
    quadros: [
      [0.022, 0.026, 0.316, 0.46],
      [0.347, 0.026, 0.311, 0.46],
      [0.667, 0.026, 0.313, 0.46],
      [0.022, 0.508, 0.238, 0.459],
      [0.265, 0.508, 0.2325, 0.459],
      [0.5025, 0.508, 0.2375, 0.459],
      [0.75, 0.508, 0.235, 0.459]
    ],
    alt: [
      'Ariel caminha sorrindo num dia de céu azul.',
      'Ariel olha para cima, assustado, quando começa a chover.',
      'A paisagem com chuva se enrola como uma cortina de papel, e Ariel se abriga embaixo da ponta levantada, sorrindo.',
      'Ariel lê sentado numa poltrona, sob a luz do teto.',
      'A luz se apaga e Ariel fica no escuro.',
      'Surge um balão de pensamento com uma lâmpada acesa sobre a cabeça de Ariel.',
      'Ariel pega a lâmpada do pensamento e a usa para iluminar a leitura.'
    ],
    trans: [
      'Ariel caminha num dia bonito (sem fala).',
      'Começa a chover (sem fala).',
      'Ariel se abriga dobrando a própria paisagem (sem fala).',
      'Ariel lê na poltrona (sem fala).',
      'A luz se apaga (sem fala).',
      'Uma ideia surge: a lâmpada no balão de pensamento (sem fala).',
      'Ariel usa a ideia para iluminar a leitura (sem fala).'
    ]
  });
});