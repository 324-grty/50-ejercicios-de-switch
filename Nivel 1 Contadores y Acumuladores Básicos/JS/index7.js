//​Contar cuántos números ingresó el usuario antes de escribir un número negativo. con while

var numero = Number(prompt("Ingrese un numero : "))
var contador = 0

while (numero >= 0) {
    contador++
    numero = Number(prompt("Ingrese otro número (negativo para terminar): "))
}

alert("Cantidad de números ingresados: " + contador)