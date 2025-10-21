const meuCep = document.getElementById("cep");

const eventoCepEnviado = new Event("cepEnviado");

const cepAtual = localStorage.getItem("cep");

meuCep.addEventListener("cepEnviado", function () {
    console.log("cep enviado!");
    alert("cep enviado");
});

meuCep.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("enviando...");
    meuCep.dispatchEvent(eventoCepEnviado);
});

function meuCepy(cep) {
    document.getElementById('rua').value=(conteudo.logradouro);
    document.getElementById('bairro').value=(conteudo.bairro);
    document.getElementById('cidade').value=(conteudo.localidade);
    document.getElementById('estado').value=(conteudo.uf);
}