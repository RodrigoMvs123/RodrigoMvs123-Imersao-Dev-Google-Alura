let cardContainer = document.querySelector(".card-container");
let searchInput = document.querySelector("input[type='text']");
let dados = [];

window.onload = async () => {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
};

function iniciarBusca() {
    let termoBusca = searchInput.value.toLowerCase();
    let dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) ||
               dado.descricao.toLowerCase().includes(termoBusca);
    });
    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = "";
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>`
        
        cardContainer.appendChild(article);
    }
}

searchInput.addEventListener("input", iniciarBusca);
