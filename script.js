const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

let contador = 0;

botao.addEventListener("click", function () {
    contador++;

    if (contador === 1) {
        mensagem.textContent = "Você clicou 1 vez 👆";
    } 
    else if (contador <= 5) {
        mensagem.textContent = "Você clicou " + contador + " vezes 🔥";
    } 
    else {
        mensagem.textContent = "Você é viciado em clique 😂";
    }
});