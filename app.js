let numeroSecreto = 0;
let intentos = 1;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //ya sorteamos todos los numeros posibles?
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles.');
    } else {    
    //si el numero se genero anteriormente, no lo aceptamos
    if (listaNumerosSorteados.includes(numeroGenerado)){
        //llamamos a la funcion de nuevo
        return generarNumeroSecreto();
    } else {
        //si el numero no se genero anteriormente, lo agregamos a la lista
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}

}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'} `);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }   else {
        //el usuario no ha acertado
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'El número es menor');
        } else {
            asignarTextoElemento('p', 'El número es mayor');
        }
            limpiarCaja();
            intentos++;
}
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario').value= '';
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar la caja de texto
    limpiarCaja();
    //reiniciar mensaje de inicio
    //generar un nuevo número secreto
    //reiniciar el contador de intentos
    condicionesIniciales();
    //desactivar el botón de reinicio
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();
