let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let titulo = document.querySelector("h1");
titulo.innerHTML = "Jogo do Número Secreto";

let paragrafo = document.querySelector("p");
paragrafo.innerHTML = "Escolha um número entre 1 e 10";

let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial() {
    exibirTextoNaTela("h1", "Jogo do Número Secreto");
    exibirTextoNaTela("p", "Escolha um número entre 1 e 10");
}

exibirMensagemInicial();


function verificarChute() {
    let chute = document.querySelector("input").value;
    if (chute == numeroSecreto) {
        exibirTextoNaTela("h1", "Acertou!");
        let palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela("p", mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela("p", "O número secreto é menor");
        } else {
            exibirTextoNaTela("p", "O número secreto é maior");
        }
        tentativas++;
        limparCampo();
    }

    // console.log(chute == numeroSecreto);
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector("input");
    chute.value = '';
}


function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true);
}






//DESAFIO

//1
// function exibirOla() {
//     console.log("Olá, mundo!");
// }

// exibirOla();

// //2
// function olaNome(nome) {
//     console.log(`Olá, ${nome}!`);
// }

// olaNome("Luan");


// //3
// function calcularDobro(numero) {
//     return numero * 2;
// }

// let resultadDobro = calcularDobro(4);
// console.log(resultadDobro);


// //4
// function calcularMedia(a, b, c) {
//     return (a + b + c) / 3;
// }

// let resultadoMedia = calcularMedia(3, 3, 3);
// console.log(resultadoMedia);


// //5
// // function maiorNumero(num1, num2) {
// //     if (num1 > num2) {
// //         return num1;
// //     } else {
// //         return num2;
// //     }
// // }

// // let resultadoMaior = maiorNumero(7, 5);
// // console.log(resultadoMaior);

// //Desta forma é melhor:

// function maiorNumero(num1, num2) {
//     return num1 > num2 ? num1 : num2;
// }

// let resultadoMaior = maiorNumero(3, 1);
// console.log(resultadoMaior);


// //6
// function multDoMesmoNum(numero1) {
//     return numero1 * numero1;
// }

// let resultadoMultNum = multDoMesmoNum(10);
// console.log(resultadoMultNum);