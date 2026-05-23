document.getElementById("form-contato").addEventListener("submit", function(event){

    event.preventDefault();

    let nome = document.getElementById("nome").value;

    let email = document.getElementById("email").value;

    let telefone = document.getElementById("telefone").value;

    if(email == "" || telefone == ""){

        alert("Preencha o e-mail e telefone!");

    }

    else{

        document.getElementById("texto-mensagem").innerHTML =
        "Obrigada pelo contato, <strong>" + nome + "</strong>! Sua mensagem foi enviada com sucesso 💕";

        document.getElementById("mensagem-retorno").style.display = "block";

        document.getElementById("form-contato").reset();

    }

});

function fecharMensagem(){

    document.getElementById("mensagem-retorno").style.display = "none";

}