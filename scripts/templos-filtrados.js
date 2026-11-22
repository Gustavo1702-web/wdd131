// ===== Rodapé: ano atual e última modificação =====
document.querySelector("#anoatual").textContent = new Date().getFullYear();
document.querySelector("#ultimaModificacao").textContent =
    new Date(document.lastModified).toLocaleString("pt-BR");

// ===== Menu hamburguer =====
const botaoMenu = document.querySelector("#menu");
const menuNav = document.querySelector("#menu-nav");

function alternarMenu(forcarFechado = false) {
    const aberto = forcarFechado
        ? (menuNav.classList.remove("open"), false)
        : menuNav.classList.toggle("open");

    botaoMenu.textContent = aberto ? "✕" : "☰";
    botaoMenu.setAttribute("aria-expanded", aberto);
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}

botaoMenu.addEventListener("click", () => alternarMenu());

// ===== Cartões de templos =====
const galeria = document.querySelector("#galeria");
const titulo = document.querySelector("#titulo-pagina");
const imagemReserva = "imagens/templo-lago-salgado.jpg";

// Extrai o ano do texto "2005, 7 de agosto"
function obterAno(templo) {
    return parseInt(templo.consagracao, 10);
}

// Cada filtro: título da página + função que decide se o templo entra
const filtros = {
    inicio:  { titulo: "Todos os Templos",       testar: () => true },
    antigos: { titulo: "Templos Antigos",        testar: (t) => obterAno(t) < 1900 },
    novos:   { titulo: "Templos Novos",          testar: (t) => obterAno(t) > 2000 },
    grandes: { titulo: "Templos Grandes",        testar: (t) => t.area > 90000 },
    pequenos:{ titulo: "Templos Pequenos",       testar: (t) => t.area < 10000 }
};

// Cria uma linha "Rótulo: valor" do cartão
function criarInfo(rotulo, valor) {
    const p = document.createElement("p");
    p.className = "info";
    const span = document.createElement("span");
    span.className = "rotulo";
    span.textContent = `${rotulo}: `;
    p.append(span, valor);
    return p;
}

function criarCartao(templo) {
    const cartao = document.createElement("figure");
    cartao.className = "cartao";

    const nome = document.createElement("h2");
    nome.textContent = templo.nomeDoTemplo;

    const imagem = document.createElement("img");
    imagem.src = templo.urlDaImagem;
    imagem.alt = templo.nomeDoTemplo;
    imagem.loading = "lazy"; // carregamento lento nativo
    imagem.width = 400;
    imagem.height = 250;
    // Se a URL externa falhar, usa a imagem local
    imagem.addEventListener("error", () => {
        imagem.src = imagemReserva;
    }, { once: true });

    cartao.append(
        nome,
        criarInfo("Localização", templo.localizacao),
        criarInfo("Consagração", templo.consagracao),
        criarInfo("Área", `${templo.area.toLocaleString("pt-BR")} pés quadrados`),
        imagem
    );
    return cartao;
}

function exibirTemplos(listaDeTemplos) {
    galeria.replaceChildren(...listaDeTemplos.map(criarCartao));
}

function aplicarFiltro(chave) {
    const filtro = filtros[chave];
    titulo.textContent = filtro.titulo;
    exibirTemplos(templos.filter(filtro.testar));

    // Marca o link ativo no menu
    document.querySelectorAll("#menu-nav a").forEach((link) => {
        if (link.dataset.filtro === chave) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

document.querySelectorAll("#menu-nav a").forEach((link) => {
    link.addEventListener("click", (evento) => {
        evento.preventDefault();
        aplicarFiltro(link.dataset.filtro);
        alternarMenu(true); // fecha o menu no mobile
    });
});

// Exibe todos ao carregar a página
aplicarFiltro("inicio");
