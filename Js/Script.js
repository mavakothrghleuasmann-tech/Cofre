

let numeroSecreto;
let tentativas;
const limiteTentativas = 7;


const inputNumero = document.getElementById("numero");
const btnTentar = document.getElementById("btnTentar");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnJogarNovamente = document.getElementById("btnJogarNovamente");

const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const tentativasTexto = document.getElementById("tentativas");

const imagemCofre = document.getElementById("imagemCofre");
const overview = document.getElementById("overview");
const mensagemSucesso = document.getElementById("mensagemSucesso");



function gerarSenha() {
    numeroSecreto = Math.floor(Math.random() * 50) + 1;
}



function iniciarJogo() {

    gerarSenha();

    tentativas = 0;

    inputNumero.value = "";
    inputNumero.disabled = false;

    btnTentar.disabled = false;

    mensagem.textContent = "Boa sorte! Descubra a senha.";
    mensagem.style.color = "#333";

    contador.textContent = "Tentativas utilizadas: 0";

    tentativasTexto.textContent = "Tentativas restantes: 7";
    tentativasTexto.classList.remove("alerta");

    imagemCofre.src = "imagens/cofre-fechado.png";
    imagemCofre.classList.remove("cofre-aberto");

    overview.style.display = "none";

}

// VERIFICAR A SENHA

function verificarSenha() {

    const numeroDigitado = Number(inputNumero.value);

    

    if (
        inputNumero.value.trim() === "" ||
        !Number.isInteger(numeroDigitado) ||
        numeroDigitado < 1 ||
        numeroDigitado > 50
    ) {

        mensagem.textContent = "Digite um número inteiro entre 1 e 50!";
        mensagem.style.color = "red";

        return;
    }

    

    tentativas++;

    const restantes = limiteTentativas - tentativas;

    contador.textContent = "Tentativas utilizadas: " + tentativas;

    tentativasTexto.textContent =
        "Tentativas restantes: " + restantes;

    

    if (numeroDigitado === numeroSecreto) {

        mensagem.textContent = "Senha correta!";
        mensagem.style.color = "green";

        

        imagemCofre.src = "imagens/Cofre-Aberto.png";

        imagemCofre.classList.add("cofre-aberto");

        

        inputNumero.disabled = true;
        btnTentar.disabled = true;

        

        mensagemSucesso.textContent =
            "Você descobriu a senha em " +
            tentativas +
            " tentativa(s)!";

        overview.style.display = "flex";

        return;
    }

    

    if (numeroDigitado < numeroSecreto) {

        mensagem.textContent = "A senha é maior!";
        mensagem.style.color = "#2563eb";

    } else {

        mensagem.textContent = "A senha é menor!";
        mensagem.style.color = "#dc2626";

    }

    

    if (restantes === 2) {

        tentativasTexto.textContent =
            "⚠️ ATENÇÃO! Restam apenas 2 tentativas!";

        tentativasTexto.classList.add("alerta");

    }

    

    if (tentativas >= limiteTentativas) {

        mensagem.textContent =
            "Você perdeu! A senha era " + numeroSecreto + ".";

        mensagem.style.color = "red";

        inputNumero.disabled = true;
        btnTentar.disabled = true;

        return;
    }

    

    inputNumero.value = "";
    inputNumero.focus();

}



btnTentar.addEventListener("click", verificarSenha);

btnReiniciar.addEventListener("click", iniciarJogo);

btnJogarNovamente.addEventListener("click", iniciarJogo);



inputNumero.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        verificarSenha();
    }

});



iniciarJogo();



