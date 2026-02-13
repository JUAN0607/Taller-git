


let numeroSecreto = Math.floor(Math.random() * 100) + 1;

function adivinarNumero() {
    let numeroUsuario = document.getElementById("Caja").value;
    numeroUsuario = Number(numeroUsuario);

    if (numeroUsuario < 1 || numeroUsuario > 100 || isNaN(numeroUsuario)) {
        alert("Por favor ingresa un número entre 1 y 100");
        return;
    }

    if (numeroUsuario === numeroSecreto) {
        alert("¡Adivinaste el número!");
    } else if (numeroUsuario < numeroSecreto) {
        alert("El número es mayor");
    } else {
        alert("El número es menor");
    }

    document.getElementById("numero").value = "";
}