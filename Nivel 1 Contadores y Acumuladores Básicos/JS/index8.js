//​Calcular el promedio de una lista de números que termina con el número -1. con while

var numero = Number(prompt("Ingrese un numero (ingrese -1 para terminar): "))
var suma =0
var contador =0

while(numero != -1){
    suma = suma +numero
    contador++
    numero= Number(prompt("Ingrese otro numero (ingrese -1 para terminar): "))
}
var promedio = suma / contador
alert("El promedio de los números ingresados es: " + promedio)
