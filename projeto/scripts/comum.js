const botaoMenu = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu-principal');
const anoRodape = document.querySelector('#ano');

function alternarMenu() {
  const aberto = menu.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', aberto);
  botaoMenu.textContent = aberto ? '✕ Fechar' : '☰ Menu';
}

function mostrarAnoAtual() {
  anoRodape.textContent = `${new Date().getFullYear()}`;
}

botaoMenu.addEventListener('click', alternarMenu);
mostrarAnoAtual();
