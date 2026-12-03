const CHAVE_FILTROS = 'filtros-roteiros-cumora';

const nomesNiveis = {
  facil: 'Fácil',
  moderado: 'Moderado',
  avancado: 'Avançado'
};

const ordensValidas = ['padrao', 'preco', 'duracao'];

const roteiros = [
  {
    id: 'mirante-das-falesias',
    nome: 'Mirante das Falésias',
    nivel: 'facil',
    duracao: 90,
    preco: 150,
    descricao: 'Percurso curto pela faixa de areia até o mirante, com parada para fotos e vista aberta para o mar.',
    imagem: 'casal-no-mirante.webp',
    alt: 'Casal abraçado no alto de uma falésia, com o mar azul ao fundo'
  },
  {
    id: 'trilha-do-por-do-sol',
    nome: 'Trilha do Pôr do Sol',
    nivel: 'moderado',
    duracao: 150,
    preco: 220,
    descricao: 'Saída no fim da tarde, com parada nos paredões iluminados e retorno ao entardecer.',
    imagem: 'falesias-aerea.webp',
    alt: 'Vista aérea das falésias vermelhas ao lado da faixa de areia e do mar turquesa'
  },
  {
    id: 'expedicao-costa-vermelha',
    nome: 'Expedição Costa Vermelha',
    nivel: 'avancado',
    duracao: 240,
    preco: 340,
    descricao: 'Percurso completo entre as falésias, com trechos de areia fofa, subidas e três paradas para fotos.',
    imagem: 'area-de-saida-buggies.webp',
    alt: 'Pessoa de costas diante de uma grande falésia vermelha, com buggies estacionados na areia'
  },
  {
    id: 'passeio-com-condutor',
    nome: 'Passeio com Condutor',
    nivel: 'facil',
    duracao: 60,
    preco: 120,
    descricao: 'Para quem nunca pilotou: um condutor da equipe leva o quadriciclo e você aproveita como passageiro.',
    imagem: 'quadriciclo-capacetes.webp',
    alt: 'Três pessoas de capacete amarelo sobre um quadriciclo, com falésias ao fundo'
  }
];

const formularioFiltros = document.querySelector('#filtros');
const listaRoteiros = document.querySelector('#lista-roteiros');
const contagem = document.querySelector('#contagem');

function formatarDuracao(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;

  if (horas === 0) {
    return `${resto} min`;
  }
  if (resto === 0) {
    return `${horas} h`;
  }
  return `${horas} h ${resto} min`;
}

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  });
}

function criarCartao(roteiro) {
  return `
    <li class="cartao">
      <img src="imagens/${roteiro.imagem}" alt="${roteiro.alt}" width="540" height="960" loading="lazy" decoding="async">
      <div class="cartao-corpo">
        <h3>${roteiro.nome}</h3>
        <ul class="dados">
          <li>Nível: ${nomesNiveis[roteiro.nivel]}</li>
          <li>Duração: ${formatarDuracao(roteiro.duracao)}</li>
          <li>${formatarPreco(roteiro.preco)} por pessoa</li>
        </ul>
        <p>${roteiro.descricao}</p>
        <a class="botao" href="reservar.html?roteiro=${roteiro.id}" aria-label="Reservar ${roteiro.nome}">Reservar</a>
      </div>
    </li>`;
}

function filtrarRoteiros(nivel) {
  if (nivel === 'todos') {
    return roteiros;
  }
  return roteiros.filter((roteiro) => roteiro.nivel === nivel);
}

function ordenarRoteiros(lista, ordem) {
  const copia = [...lista];

  if (ordem === 'preco') {
    copia.sort((a, b) => a.preco - b.preco);
  } else if (ordem === 'duracao') {
    copia.sort((a, b) => a.duracao - b.duracao);
  }
  return copia;
}

function exibirRoteiros(filtros) {
  const filtrados = ordenarRoteiros(filtrarRoteiros(filtros.nivel), filtros.ordem);

  listaRoteiros.innerHTML = filtrados.map(criarCartao).join('');
  contagem.textContent = `Mostrando ${filtrados.length} de ${roteiros.length} roteiros.`;
}

function lerFiltros() {
  const padrao = { nivel: 'todos', ordem: 'padrao' };

  try {
    const salvos = JSON.parse(localStorage.getItem(CHAVE_FILTROS));
    const nivelValido = salvos && (salvos.nivel === 'todos' || salvos.nivel in nomesNiveis);
    const ordemValida = salvos && ordensValidas.includes(salvos.ordem);

    return nivelValido && ordemValida ? salvos : padrao;
  } catch {
    return padrao;
  }
}

function tratarMudanca() {
  const filtros = {
    nivel: formularioFiltros.elements.nivel.value,
    ordem: formularioFiltros.elements.ordem.value
  };

  localStorage.setItem(CHAVE_FILTROS, JSON.stringify(filtros));
  exibirRoteiros(filtros);
}

function iniciar() {
  const filtros = lerFiltros();

  formularioFiltros.elements.nivel.value = filtros.nivel;
  formularioFiltros.elements.ordem.value = filtros.ordem;
  exibirRoteiros(filtros);
  formularioFiltros.addEventListener('change', tratarMudanca);
}

iniciar();
