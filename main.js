import { buscarPrecos } from "./api.js";
import { formatarPreco } from "./calculos.js";  

let moedas = [];
let listaMoedas = document.getElementById('listarMoedas');
let btnAtualizar = document.getElementById('btnAtualizar');
let filtroMoeda = document.getElementById('filtroMoeda');
function filtroMoedaHandler() {
    const filtro = filtroMoeda.value.toLowerCase();
    const moedasFiltradas = moedas.filter(moeda => moeda.nome.toLowerCase().includes(filtro));
    renderizarMoedas(moedasFiltradas);
}



function renderizarMoedas(dados) {
    listaMoedas.innerHTML = dados.map(({nome, preco}) => `
    <div class="moeda">
    <h2>${nome}</h2>
    <p class="preco">Preço: ${formatarPreco(preco)}</p>
    </div>
    `).join('');
    
}

async function atualizar () {
    try {
        
        const dados = await buscarPrecos();
        
        moedas = [
            { nome: 'Bitcoin', simbolo: 'BTC', preco: dados.bitcoin.brl },
            { nome: 'Ethereum', simbolo: 'ETH', preco: dados.ethereum.brl },
            { nome: 'Cardano', simbolo: 'ADA', preco: dados.cardano.brl },
            { nome: 'Dogecoin', simbolo: 'DOGE', preco: dados.dogecoin.brl },
            { nome: 'Litecoin', simbolo: 'LTC', preco: dados.litecoin.brl }
        ]
        
        renderizarMoedas(moedas);
    } catch (err) {
        console.error('Erro ao buscar preços:', err);
    }
}   
atualizar();
filtroMoeda.addEventListener('input', filtroMoedaHandler);
btnAtualizar.addEventListener('click', atualizar);  