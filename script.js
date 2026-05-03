const URL = 'https://economia.awesomeapi.com.br/json/last/USD-BRL';


// Função
function buscarCotacao() {

    // Pegar os valores.
    const valor = document.getElementById("moeda").value;
    const resultado = document.getElementById("resultado");

    resultado.innerHTML = "Buscando..."

    // Envia o pedido para a o endereço da api
    fetch(URL)

        // Resposta bruta e transformação para JSON.
        .then(resposta => resposta.json())
        // Todas as informações da api.
        .then(data => {
            console.log("O que recebi da API:", data);

    // Pegando a contação do dolar.
    const cotacao = parseFloat(data.USDBRL.bid);

    // Verificação se está vazio e não é numero
    if (!valor || isNaN(valor)) {
        resultado.innerHTML = "Digite um valor válido"
        return;
    }

    //converte valores real para dolar
    const convertido = valor / cotacao;

    // Mostrar os resultados
    resultado.innerHTML = `
                <strong>Valor em reais:</strong> R$ ${valor} <br>
                <strong>Cotação do dólar:</strong> R$ ${cotacao.toFixed(2)} <br>
                <strong>Em dólar:</strong> $ ${convertido.toFixed(2)}
            `;
})
        .catch (() => {
    tela.innerHTML = "Erro ao buscar cotação";
});
}

// buscarCotacao();

// async function buscarCotacao() {

//     const valor = document.getElementById("moeda").value;
//     const resultado = document.getElementById("resultado");

//     // Verificação de campo
//     if (!valor || isNaN(valor)) {
//         resultado.innerHTML = "Digite um valor válido";
//         return;
//     }

//     resultado.innerHTML = "Carregando...";

//     try {
//         const resp = await fetch(URL);
//         console.log(resp);

//         if (!resp.ok) {
//             throw new Error("Erro na API");
//         }

//         const data = await resp.json();
//         console.log(data);

//         const cotacao = parseFloat(data.USDBRL.bid);

//         // Conversão
//         const convertido = valor / cotacao;

//         resultado.innerHTML = `
//             <h2>Conversão</h2>
//             <p><strong>Valor em reais:</strong> R$ ${valor}</p>
//             <p><strong>Cotação do dólar:</strong> R$ ${cotacao.toFixed(2)}</p>
//             <p><strong>Em dólar:</strong> $ ${convertido.toFixed(2)}</p>
//         `;

//     } catch (erro) {
//         resultado.innerHTML = "Erro ao buscar cotação";
//         console.error(erro);
//     }
// }