const CHAVE_RESERVAS = 'reservas-falesias-cumora';
const roteirosParaIniciantes = ['mirante-das-falesias', 'passeio-com-condutor'];

const formulario = document.querySelector('#formulario-reserva');
const campoRoteiro = document.querySelector('#roteiro');
const campoData = document.querySelector('#data');
const caixaConfirmacao = document.querySelector('#confirmacao');
const textoConfirmacao = document.querySelector('#confirmacao-texto');
const listaReservas = document.querySelector('#lista-reservas');
const botaoLimpar = document.querySelector('#limpar-reservas');

function definirDataMinima() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');

  campoData.min = `${ano}-${mes}-${dia}`;
}

function selecionarRoteiroDaUrl() {
  const parametros = new URLSearchParams(window.location.search);
  const roteiro = parametros.get('roteiro');
  const existe = Array.from(campoRoteiro.options).some((opcao) => opcao.value === roteiro);

  if (existe) {
    campoRoteiro.value = roteiro;
  }
}

function formatarData(texto) {
  const [ano, mes, dia] = texto.split('-');

  return `${dia}/${mes}/${ano}`;
}

function textoPessoas(quantidade) {
  return `${quantidade} ${quantidade === 1 ? 'pessoa' : 'pessoas'}`;
}

function lerReservas() {
  try {
    const salvas = JSON.parse(localStorage.getItem(CHAVE_RESERVAS));

    return Array.isArray(salvas) ? salvas : [];
  } catch {
    return [];
  }
}

function salvarReservas(reservas) {
  try {
    localStorage.setItem(CHAVE_RESERVAS, JSON.stringify(reservas));
    return true;
  } catch {
    return false;
  }
}

function exibirReservas() {
  const reservas = lerReservas();

  listaReservas.textContent = '';

  if (reservas.length === 0) {
    const vazio = document.createElement('li');

    vazio.textContent = 'Nenhuma pré-reserva registrada até agora.';
    listaReservas.appendChild(vazio);
    botaoLimpar.hidden = true;
    return;
  }

  reservas.forEach((reserva) => {
    const item = document.createElement('li');

    item.textContent = `${formatarData(reserva.data)} – ${reserva.nomeRoteiro} – ${reserva.nome}, ${textoPessoas(reserva.pessoas)}`;
    listaReservas.appendChild(item);
  });
  botaoLimpar.hidden = false;
}

function montarMensagem(reserva, experiencia, salvou) {
  const base = `Obrigado, ${reserva.nome}! Registramos sua pré-reserva do roteiro ${reserva.nomeRoteiro} para ${formatarData(reserva.data)}, para ${textoPessoas(reserva.pessoas)}.`;
  const iniciante = experiencia === 'nunca' && !roteirosParaIniciantes.includes(reserva.roteiro);
  const aviso = iniciante ? 'Como você nunca pilotou, a equipe pode sugerir um roteiro mais tranquilo ao confirmar.' : '';
  const erro = salvou ? '' : 'Não foi possível guardar a pré-reserva neste navegador.';

  return [base, aviso, erro].filter(Boolean).join(' ');
}

function tratarEnvio(evento) {
  evento.preventDefault();

  const dados = Object.fromEntries(new FormData(formulario));
  const reserva = {
    nome: dados.nome.trim(),
    roteiro: dados.roteiro,
    nomeRoteiro: campoRoteiro.selectedOptions[0].textContent,
    data: dados.data,
    pessoas: Number(dados.pessoas)
  };
  const reservas = lerReservas();

  reservas.push(reserva);
  const salvou = salvarReservas(reservas);

  textoConfirmacao.textContent = montarMensagem(reserva, dados.experiencia, salvou);
  caixaConfirmacao.hidden = false;
  caixaConfirmacao.focus();
  formulario.reset();
  exibirReservas();
}

function limparReservas() {
  localStorage.removeItem(CHAVE_RESERVAS);
  caixaConfirmacao.hidden = true;
  exibirReservas();
}

definirDataMinima();
selecionarRoteiroDaUrl();
exibirReservas();
formulario.addEventListener('submit', tratarEnvio);
botaoLimpar.addEventListener('click', limparReservas);
