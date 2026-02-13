
console.log("JS conectado");

let numeroSecreto = Math.floor(Math.random() * 100) + 1;

console.log("Número secreto actual:", numeroSecreto);

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    adivinarNumero();
});

function adivinarNumero() {

    let numeroUsuario = document.getElementById("numero").value;
    numeroUsuario = Number(numeroUsuario);

    if (numeroUsuario < 1 || numeroUsuario > 100 || isNaN(numeroUsuario)) {
        alert("Ingresa un número válido");
        return;
    }

    if (numeroUsuario === numeroSecreto) {
        alert("Ganaste");
    } else if (numeroUsuario < numeroSecreto) {
        alert("El número es mayor");
    } else {
        alert("El número es menor");
    }

    document.getElementById("numero").value = "";
    document.getElementById("numero").focus();
}