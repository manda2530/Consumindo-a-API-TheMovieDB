const campoBusca = document.getElementById("campo-busca");
const listaFilmes = document.getElementById("lista-filmes");

const API_KEY = "00e0ba54b4a6d135f9a84058d2334aed";

const URL_BASE = "https://api.themoviedb.org/3";
const URL_IMAGEM = "https://image.tmdb.org/t/p/w500";

function mostrarResultados(lista) {
    listaFilmes.innerHTML = "";

    lista.forEach(item => {
        // se caso o item nao esiver imagem / poster , ele será ignorado
        if (!item.poster_path) {
            return
        }
        const titulo = item.title || item.name;

        const nota = item.vote_average || "N/A";

        const div = document.createElement("div");
        div.classList.add("filme");

        div.innerHTML = `   
               <img src="${URL_IMAGEM + item.poster_path}" alt="${titulo}">
               <div class="info">
               <h3>${titulo}</h3>
               <span>⭐ ${nota}</span>
               </div>`;

        listaFilmes.appendChild(div);
    })

}

async function buscarTitulos(termoDigitado) {
    try {
        const resposta = await fetch(`${URL_BASE}/search/multi?api_key=${API_KEY}&query=${termoDigitado}&language=pt-BR`)

        const dados = await resposta.json();

        console.log(dados)
        console.log(dados.results)
        mostrarResultados(dados.results)
    }
    catch (erro) {
        console.error("Erro na busca:", erro);
    }

}

async function buscarPopulares() {
    try {
        const resposta = await fetch(`${URL_BASE}/movie/popular?api_key=${API_KEY}&language=pt-BR`)

        const dados = await resposta.json();
        mostrarResultados(dados.results);

    }

    catch (erro) {
        console.error("Erro ao carregar populares", erro);
    }
}

window.addEventListener("load", buscarPopulares);

campoBusca.addEventListener("input", () => {
    const termoDigitado = campoBusca.value.trim();

    if(termoDigitado.length > 2 ){
        buscarTitulos(termoDigitado);

    } else{
        buscarPopulares();
    }

})