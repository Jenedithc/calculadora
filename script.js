let pantalla = document.getElementById('pantalla');
let valorActual = '0';
let valorAnterior = '';
let operacionActual = '';

function agregar(numero) {
    if (valorActual === '0') {
        valorActual = numero;
    } else {
        valorActual += numero;
    }
    pantalla.textContent = valorActual;
}

function operacion(op) {
    valorAnterior = valorActual;
    operacionActual = op;
    valorActual = '0';
}

function resultado() {
    let res;
    let num1 = parseFloat(valorAnterior);
    let num2 = parseFloat(valorActual);

    if (operacionActual === '+') {
        res = num1 + num2;
    } else if (operacionActual === '-') {
        res = num1 - num2;
    } else if (operacionActual === '*') {
        res = num1 * num2;
    } else if (operacionActual === '/') {
        res = num1 / num2;
    }

    valorActual = res.toString();
    pantalla.textContent = valorActual;
    valorAnterior = '';
    operacionActual = '';
}

function limpiar() {
    valorActual = '0';
    valorAnterior = '';
    operacionActual = '';
    pantalla.textContent = '0';
}