//Pedir números al usuario y sumarlos hasta que ingrese un 0. con while

var numero = Number(prompt("Ingrese un número (0 para terminar): "))
var suma = 0

while (numero !== 0) {
    suma = suma + numero
    numero = Number(prompt("Ingrese otro número (0 para terminar): "))
}

alert("La suma total es: " + suma)